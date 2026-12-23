"""Re-price every recorded 1h-writing thread with a 5m TTL.
hit  : r,w unchanged, w priced at 5m.
miss (gap >= TTL): read only the global prefix G (measured first-call read), rewrite the rest at 5m.
"""
from common import *
import random,statistics as st
P5=P;G=24625
def sim(T,ttl=300,base=G,gapkey='start'):
    """-> list of (actual$, sim$, miss?, extra tokens rewritten, gap)"""
    out=[]
    for i,c in enumerate(T):
        w=c['w1']+c['w5'];r=c['r'];miss=False;ext=0;g=None
        if i:
            g=c['start']-T[i-1]['start'] if gapkey=='start' else c['end']-T[i-1]['end']
            if g>=ttl and r>base: miss=True;ext=r-base;r=base;w+=ext
        out.append((cost(c),cost(dict(c,r=r,w1=0,w5=w)),miss,ext,g))
    return out
S=load();C=[s for s in S if s['run'] in('pool2-claude-sonnet-baseline','pool2-claude-sonnet-flowai')]
for s in S:s['T']=[(role(f),f,timed(f,cs)) for f,cs in s['files'] if cs]
def total(SS,arms=('baseline','flowai'),roles=('main','emulator'),phases=None,**kw):
    a=b=0;m=0;ext=0
    for s in SS:
        if s['arm'] not in arms:continue
        for r,f,T in s['T']:
            if r not in roles or not T[0]['w1']:continue
            pm=phase_map(f) if phases else None
            for c,x in zip(T,sim(T,**{'base':G if r=='main' else 0,**kw})):
                if phases and pm.get(c['id'],'?').split(':')[-1] not in phases:continue
                a+=x[0];b+=x[1];m+=x[2];ext+=x[3]
    return a,b,m,ext
def show(n,t):print(f'{n:58s} actual ${t[0]:7.2f}  5m ${t[1]:7.2f}  saved ${t[0]-t[1]:6.2f} ({100*(t[0]-t[1])/118.61:5.2f}% of campaign) misses {t[2]} rewritten {t[3]/1e6:.2f}M')
if __name__=='__main__':
    print('campaign $%.2f'%sum(s['cost'] for s in C))
    show('main+emulator both arms',total(C))
    for arm in('baseline','flowai'):
        for r in('main','emulator'):show(f'{arm} {r}',total(C,(arm,),(r,)))
    print('-- sensitivity (main+emulator)')
    show('global prefix lost on miss (base 0)',total(C,base=0))
    show('gap by response time',total(C,gapkey='end'))
    show('TTL 240 s (retries, clock)',total(C,ttl=240))
    show('TTL 270 s',total(C,ttl=270))
    show('TTL 360 s',total(C,ttl=360))
    show('never expires (upper bound)',total(C,ttl=1e9))
    print('-- record pair');
    for r in('pool2-claude-sonnet-flowai-record','pool2-claude-sonnet-flowai-record2'):show(r[-12:],total([s for s in S if s['run']==r]))
    print('-- flowai main by phase (rewrite charged to the phase of the late call)')
    for p in('plan','implement','review'):show(p,total(C,('flowai',),('main',),(p,)))
    print('-- misses');
    for s in C:
        for r,f,T in s['T']:
            if r!='main':continue
            pm=phase_map(f)
            for i,x in enumerate(sim(T)):
                if x[4] and x[4]>=240:print(s['arm'],s['rep'],s['inst'][:20],pm.get(T[i]['id']),'gap',round(x[4]),T[i]['kind'],'ctx',T[i]['r'],'miss' if x[2] else 'hit','net $%.3f'%(x[1]-x[0]),[t[0] for t in T[i-1]['tools']],str([t[1] for t in T[i-1]['tools']])[:110])
    print('-- per session saving')
    for arm in('baseline','flowai'):
        d=[];pc=[]
        for s in C:
            if s['arm']!=arm:continue
            t=total([s]);d.append(t[0]-t[1]);pc.append(100*(t[0]-t[1])/s['cost'])
        d2=sorted(d);print(arm,'mean $%.3f sd %.3f min %.3f median %.3f max %.3f'%(st.mean(d),st.pstdev(d),d2[0],st.median(d),d2[-1]),'sessions worse off',sum(x<0 for x in d),'pct mean %.1f min %.1f max %.1f'%(st.mean(pc),min(pc),max(pc)))
        random.seed(1);b=sorted(sum(random.choices(d,k=len(d))) for _ in range(5000));print('  bootstrap 95%% of arm total: $%.2f..$%.2f'%(b[125],b[4874]))
