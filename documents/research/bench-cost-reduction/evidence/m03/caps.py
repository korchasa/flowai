"""Simulate caps: gross saving, evidence that the trimmed part was needed, net saving with re-fetch calls."""
from sim import *
R=priced()
# authored text after a result (tool inputs + assistant text), per file
auth={}
for s,f,r,ev,i,e in R:
    if f in auth:continue
    a=[];
    order={};
    for l in open(f):
        try:o=json.loads(l)
        except:continue
        if o.get('type')=='assistant':
            for b in o['message'].get('content') or []:
                if b.get('type')=='text':a.append((o['message']['id'],b['text']))
                elif b.get('type')=='tool_use':a.append((o['message']['id'],json.dumps(b.get('input'),ensure_ascii=False)))
    auth[f]=a
IDENT=re.compile(r'[A-Za-z_][A-Za-z0-9_]{7,}')
def later_auth(f,ev,i):
    ids=[e[1]['id'] for e in ev[i+1:] if e[0]=='call'];S=set(ids);return '\n'.join(t for m,t in auth[f] if m in S)
def before(ev,i):return '\n'.join((e[1]['text'] if e[0]=='res' else e[1] if e[0]=='txt' else '') for e in ev[:i])
ERR=re.compile(r'(Error|Exception|FAILED|Traceback|assert)',)
memo={}
def analyse(row,kept,cut):
    s,f,r,ev,i,e=row;k=(f,i)
    if k not in memo:memo[k]=(later_auth(f,ev,i),set(IDENT.findall(before(ev,i))),''.join(x[1]['text'] for x in ev[i+1:] if x[0]=='res'))
    la,seen,lr=memo[k]
    new=set(IDENT.findall(cut))-set(IDENT.findall(kept))-seen
    used=new&set(IDENT.findall(la))
    lines=[x.strip() for x in cut.splitlines() if len(x.strip())>=25]
    lines=[re.sub(r'^\d+[\t:→-]\s*','',x) for x in lines]
    quoted=any(json.dumps(x,ensure_ascii=False)[1:-1] in la for x in lines)
    reread=bool(lines) and sum(x in lr for x in lines)/len(lines)>=.3
    return bool(used),quoted,reread
def run(name,trim,filt,verbose=True):
    gross=0;hit=[0]*4;n=0;tok=0;net_ev=0;net_all=0;usd=collections.Counter()
    for row in R:
        s,f,r,ev,i,e=row
        if not filt(e) or e['n']==0 and e['w']==0:continue
        z=trim(e)
        if not z:continue
        kept,cut,notice=z;n+=1
        t=(e['chars']-len(kept)-notice)*TPC;tok+=t
        g=t*(e['w']+e['rr'])/1e6;gross+=g
        u,q,rr=analyse(row,kept,cut);hit[0]+=u;hit[1]+=q;hit[2]+=rr;need=u or q or rr;hit[3]+=need
        # one extra call: reads whole context, ~200 output tokens, writes back the fetched part and re-reads it later
        extra=e['ctx']*.1/1e6+200*(10+e['w']+e['rr'])/1e6+len(cut)*TPC*(e['w']+e['rr'])/1e6
        net_all-=extra;net_ev-=extra if need else 0;usd[s['arm']]+=g
    print('%-26s n=%4d Mtok %.2f gross $%.2f (base %.2f/fl %.2f) used-ident %.0f%% quoted %.0f%% reread %.0f%% any %.0f%% | net if evidence $%.2f, if all $%.2f'%(name,n,tok/1e6,gross,usd['baseline'],usd['flowai'],*(100*h/max(1,n) for h in hit),gross+net_ev,gross+net_all))
def native(cap):
    def t(e):
        if e['chars']<=cap or e['err'] or 'persisted-output' in e['text']:return
        return e['text'][:2000],e['text'][2000:],300
    return t
def headtail(cap):
    def t(e):
        if e['chars']<=cap:return
        h=cap//2;return e['text'][:h]+e['text'][-h:],e['text'][h:-h],80
    return t
def rcap(tok):
    c=int(tok/TPC)
    def t(e):
        if e['chars']<=c:return
        return e['text'][:c],e['text'][c:],150
    return t
if __name__=='__main__':
    bash=lambda e:e['tool']=='Bash';test=lambda e:e['tool']=='Bash' and kind(e['input'].get('command',''))=='test'
    view=lambda e:e['tool']=='Bash' and kind(e['input'].get('command',''))!='test'
    for c in(4000,6000,8000,10000,16000,20000):run('native bash %d'%c,native(c),bash)
    for c in(2000,4000,8000,12000,16000):run('head+tail bash %d'%c,headtail(c),bash)
    for c in(1000,2000,4000):run('head+tail TEST %d'%c,headtail(c),test)
    for c in(4000,8000):run('head+tail non-test %d'%c,headtail(c),view)
    for c in(2000,4000,6000,8000):run('Read cap %d tok'%c,rcap(c),lambda e:e['tool']=='Read')
    x=[row for row in R if test(row[-1])];print('all test-runner output: n',len(x),'$%.2f'%sum(e['chars']*TPC*(e['w']+e['rr'])/1e6 for *_,e in x))
    # noise filter for test runners: drop PASSED lines, progress dots, warnings summary, blank/separator lines
    N=re.compile(r'(PASSED|SKIPPED|XFAIL|^\s*$|^[.sxEF]+\s*(\[\s*\d+%\])?$|\.{5,}.*\[\s*\d+%\]|^=+$|^-+$|^(platform|rootdir|plugins|cachedir|configfile|asyncio|collecting)|Warning)')
    def noise(e):
        L=e['text'].splitlines(True);k=[l for l in L if not N.search(l.rstrip())];c=[l for l in L if N.search(l.rstrip())]
        return (''.join(k),''.join(c),0) if c else None
    run('test noise filter',noise,test)
    # exact duplicates of an earlier result still in context
    d=0;nd=0;seen=collections.defaultdict(dict)
    for s,f,r,ev,i,e in R:
        if e['chars']>500:
            if e['text'] in seen[f]:nd+=1;d+=e['chars']*TPC*(e['w']+e['rr'])/1e6
            seen[f][e['text']]=1
    print('exact duplicate results',nd,'$%.2f'%d)
