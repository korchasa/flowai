import sys,json,os,collections,random,statistics as st,io,contextlib,re,glob
L='/private/tmp/claude-501/s/019009806038/scratchpad/'
sys.path[:0]=[L+'lab',L+'m09']
from ledger import load,cost;from phases import role
with contextlib.redirect_stdout(io.StringIO()):
    from reprice import hk,prompt
    from transfer import C,I,M,sp,res
S=load();F=[s for s in S if s['run']=='pool2-claude-sonnet-flowai']
t=collections.defaultdict(lambda:[0,0,0,0])
for s in F:
    for f,cs in s['files']:
        if role(f)=='subagent':
            mp=f[:-6]+'.meta.json';ty=json.load(open(mp)).get('agentType') if os.path.exists(mp) else '?'
            a=t[ty];a[0]+=1;a[1]+=len(cs);a[2]+=sum(map(cost,cs));a[3]+=sum(map(hk,cs))
print('subagents by type [n,calls,$sonnet,$haiku]',{k:[v[0],v[1],round(v[2],2),round(v[3],2)] for k,v in t.items()})
lo=[]
for s in F:
    for f,cs in s['files']:
        if role(f)=='main':
            p=[prompt(c) for c in cs];lo+=[b for a,b in zip(p,p[1:]) if b<a*.7]
lo.sort();print('prompt right after compaction: n %d min %d median %d max %d'%(len(lo),lo[0],lo[len(lo)//2],lo[-1]))
fp=[next(prompt(c) for c in cs) for s in F for f,cs in s['files'] if role(f)=='main' and cs];print('first main prompt median',st.median(fp))
x=[sum(hk(c) for f,cs in s['files'] for c in cs if role(f)!='emulator')+sum(cost(c) for f,cs in s['files'] for c in cs if role(f)=='emulator') for s in F]
print('haiku $/flowai session mean %.2f min %.2f max %.2f'%(st.mean(x),min(x),max(x)));wl=[s['wall']/6e4 for s in F];print('wall min/session mean %.1f'%st.mean(wl))
for r in(1,2,3):print('rep',r,'sonnet $%.2f haiku $%.2f'%(sum(s['cost'] for s in F if s['rep']==r),sum(y for y,s in zip(x,F) if s['rep']==r)))
print('luna rep1 on 15:',sum(res(C['lb'][(1,i)]) for i in I),'rho with claude baseline %.2f, with terra baseline %.2f'%(sp([res(C['lb'][(1,i)]) for i in I],[M['cb'][i] for i in I]),sp([res(C['lb'][(1,i)]) for i in I],[M['tb'][i] for i in I])))
inn=[i for i in I if 0<M['cb'][i]<1 or 0<M['tb'][i]<1];print('instances off floor/ceiling in either baseline',len(inn),'; in both',sum(0<M['cb'][i]<1 and 0<M['tb'][i]<1 for i in I))
room=[i for i in I if M['cb'][i]<1 and M['tb'][i]<1];print('rho restricted to %d instances below ceiling in both baselines:'%len(room),{v:round(sp([M['cf'][i]-M['cb'][i] for i in room],[M[v][i]-M['tb'][i] for i in room]),2) for v in('a6','f8')})
for r in glob.glob('/Users/korchasa/www/flowai/flowai/scripts/benchmark/runs/pool2-claude-sonnet-flowai*/campaign.json'):print(r.split('/')[-2],json.load(open(r)))
f='/Users/korchasa/www/flowai/flowai/.acp-bridges/agentclientprotocol__claude-agent-acp@0.81.0/node_modules/@anthropic-ai/claude-agent-sdk-darwin-arm64/claude'
b=open(f,'rb').read()
for p in(b'CLAUDE_CODE_SUBAGENT_MODEL_FORCE',b'L0e=',b'function xde\\('):
    ms=list(re.finditer(p,b));print(p,len(ms),[b[max(0,m.start()-120):m.end()+160].decode('latin1').replace('\n',' ') for m in ms[1:3] or ms[:1]])
# economics: expected saving per candidate and false-reject; Bernoulli noise calibrated on recorded cells
V=(3.66/45)**2/2*45      # per-session variance contribution, from gate.py null sd of 3.66 solves
HK,SON=sum(x),sum(s['cost'] for s in F);print('\nper candidate: haiku screen $%.2f, sonnet cell $%.2f, break-even P(promote) %.2f'%(HK,SON,1-HK/SON))
rng=random.Random(3)
def sim(tau,rho,n,T,price,n0=45,k=40000):
    se=(V/n+V/n0)**.5;pro=g=fr=0
    for _ in range(k):
        a=rng.gauss(0,1);b=rho*a+(1-rho*rho)**.5*rng.gauss(0,1);p=b*tau+rng.gauss(0,se)>=T/45
        pro+=p
        if a*tau>=.05:g+=1;fr+=not p
    return SON*(1-pro/k)-price,fr/g,pro/k
for tau in(.05,.10):
    for nm,n,price in(('haiku 3 reps',45,HK),('haiku 1 rep',15,HK/3)):
        for T in(-4,-2,0):
            print('tau %.2f %s promote if delta>=%+d/45: '%(tau,nm,T)+'; '.join('rho %.1f save $%+.0f FR %.2f pass %.2f'%((rho,)+sim(tau,rho,n,T,price)) for rho in(0,.3,.6,.9)))
    n=HK/(SON/45);h=tau/(tau*tau+2*V/45)**.5;so=tau/(tau*tau+V/n+V/45)**.5
    print('tau %.2f: same dollars buy %.1f Sonnet sessions; screen validity haiku %.2f*rho vs sonnet %.2f -> Haiku wins only if rho > %.2f'%(tau,n,h,so,so/h))
