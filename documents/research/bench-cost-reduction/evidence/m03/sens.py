import sys,results
if len(sys.argv)>1:results.RUNS=tuple(sys.argv[1].split(','));results.sessions.__defaults__=(results.RUNS,)
import caps
from caps import *
bash=lambda e:e['tool']=='Bash'
allf=collections.defaultdict(set);solved={}
for s,f,r,ev,i,e in R:allf[s['arm']].add(s['dir']);solved[s['dir']]=bool(s['solved'])
print('sessions',{k:len(v) for k,v in allf.items()},'total $%.2f'%sum({s['dir']:s['cost'] for s,*_ in R}.values()))
hasc={f:sum(1 for a,b in zip(c,c[1:]) if Pr(b)<.75*Pr(a)) for f,c in {f:[x[1] for x in ev if x[0]=='call'] for s,f,r,ev,i,e in R}.items()}
def sweep(name,trim,filt):
    gross=0;tc=0;ex=collections.defaultdict(lambda:[0,0]);touch=collections.defaultdict(set);need_s=set()
    call=0;fix=0;var=0;nn=0;n=0
    for row in R:
        s,f,r,ev,i,e=row
        if not filt(e) or e['w']==0:continue
        z=trim(e)
        if not z:continue
        kept,cut,no=z;n+=1;p=(e['w']+e['rr'])/1e6
        gross+=(e['chars']-len(kept)-no)*TPC*p
        if hasc[f]:tc+=(e['chars']-len(kept)-no)*TPC
        touch[s['arm']].add(s['dir'])
        fix+=e['ctx']*.1/1e6+200*(10+e['w']+e['rr'])/1e6;var+=len(cut)*TPC*p
        if any(analyse(row,kept,cut)):nn+=1;need_s.add(s['dir'])
    comp=tc/92000*.295
    # break-even share q of cut results that trigger a follow-up fetching a fraction h of the cut text
    be={h:round((gross+comp)/(fix+h*var),2) for h in(1,.5,.25)}
    print(name,'n',n,'gross %.2f + compaction delay %.2f'%(gross,comp),'mean fixed cost of a follow-up $%.4f'%(fix/max(n,1)),'break-even refetch share by fetched fraction',be,'evidence share %.2f'%(nn/max(1,n)),'sessions touched',{a:'%d/%d'%(len(v),len(allf[a])) for a,v in touch.items()},'solved sessions with needed cut',sum(solved[d] for d in need_s),'/',sum(solved.values()))
    ns=nn/max(1,n)
    print('    net at evidence share, fetching 1/.5/.25 of the cut:',[round(gross+comp-ns*(fix+h*var),2) for h in(1,.5,.25)])
for c in(4000,8000,16000):sweep('native %d'%c,native(c),bash)
for c in(4000,8000):sweep('head+tail %d'%c,headtail(c),bash)
sweep('Read 4000 tok',rcap(4000),lambda e:e['tool']=='Read')
sweep('test head+tail 4000',headtail(4000),lambda e:e['tool']=='Bash' and kind(e['input'].get('command',''))=='test')
# error lines lost in failing or test output
for c in(4000,8000):
    n=b=0
    for s,f,r,ev,i,e in R:
        if e['tool']=='Bash' and e['chars']>c and ERR.search(e['text']) and kind(e['input'].get('command',''))=='test':
            n+=1;k=e['text'][:2000];b+=bool(ERR.search(e['text'][2000:])) and not ERR.search(k)
    print('test outputs >%d with error lines'%c,n,'all error lines lost in a 2000-char head preview',b)
