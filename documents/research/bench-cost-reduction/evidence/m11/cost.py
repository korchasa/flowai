from base import *
import random
P1=P
SUB={}
def subcost_by_phase(s):
    """assign subagent and emulator calls to main phase by timestamp"""
    b=[(p,T(c[0]['ts'])) for p,c in s['order']]
    out=collections.Counter()
    for f,cs in s['files']:
        ro=role(f)
        if ro=='main' or not cs:continue
        t=T(cs[0]['ts']);p=b[0][0]
        for q,t0 in b:
            if t>=t0:p=q
        for c in cs:out[(ro,p)]+=cost(c)
    return out
tot=collections.Counter();rows=[]
C=[s for s in S if s['run']=='pool2-claude-sonnet-flowai']
for s in C:
    sc=subcost_by_phase(s)
    ph=collections.OrderedDict((p,c) for p,c in s['order'][:3])
    o=s['order']
    # cut A = last call before the first implement call; cut B = last call before first review
    r=dict(inst=s['inst'],rep=s['rep'],cost=s['cost'],solved=s['solved'],n=len(o))
    iplan=[i for i,(p,_) in enumerate(o) if p=='implement'];irev=[i for i,(p,_) in enumerate(o) if p=='review']
    def upto(i):
        cs=[c for _,x in o[:i] for c in x];nxt=o[i][1][0]
        t0=T(nxt['ts'])
        side=sum(cost(c) for f,x in s['files'] if role(f)!='main' for c in x if T(c['ts'])<t0)
        pv=cs[-1];ctx=max(nxt['r'],pv['r']+pv['w1']) if nxt['r']<60000 else nxt['r'] # prefix the first call of the next phase read from cache
        base=min(o[0][1][0]['r'],ctx)
        start=T(cs[0]['ts'])
        return dict(main=sum(map(cost,cs)),side=side,ctx=ctx,base=base,w=nxt['w1'],wall=t0-start,left=cs[-1]['ts'])
    if iplan:r['A']=upto(iplan[0])
    if irev:r['B']=upto(irev[0])
    rows.append(r)
def show(k):
    q=[r for r in rows if k in r];n=len(q)
    m=sum(r[k]['main'] for r in q);sd=sum(r[k]['side'] for r in q)
    cold=sum((r[k]['ctx']-r[k]['base'])*(4-.1)/1e6 for r in q)
    cold5=sum((r[k]['ctx']-r[k]['base'])*(2.5-.1)/1e6 for r in q)
    # total miss, even the shared 24.6k head
    worst=sum(r[k]['ctx']*(4-.1)/1e6 for r in q)
    print(k,'n',n,'skipped main $%.2f side $%.2f'%(m,sd),'ctx median %d min %d max %d'%(st.median(r[k]['ctx'] for r in q),min(r[k]['ctx'] for r in q),max(r[k]['ctx'] for r in q)),'extra write 1h cold $%.2f (5m $%.2f, head also cold $%.2f)'%(cold,cold5,worst),'net cold $%.2f warm $%.2f'%(m+sd-cold,m+sd),'per session $%.3f'%((m+sd-cold)/n))
    print('  wall skipped min: median %.1f total %.0f'%(st.median(r[k]['wall'] for r in q)/60,sum(r[k]['wall'] for r in q)/60))
    neg=[r for r in q if r[k]['main']+r[k]['side']<(r[k]['ctx']-r[k]['base'])*3.9/1e6];print('  sessions where fork costs more than redo',len(neg))
    return m+sd-cold
if __name__=='__main__':
    print('flowai arm $%.2f'%sum(r['cost'] for r in rows),'sessions with implement',sum('A' in r for r in rows),'review',sum('B' in r for r in rows))
    for k in 'AB':show(k)
    # share one plan across the 3 reps of the same version: keep rep mean cost 1/3
    print('emul/sub by phase',{k:round(v,2) for k,v in sum((subcost_by_phase(s) for s in C),collections.Counter()).items()})
    q=[r for r in rows if 'B' in r];nb=[r for r in rows if 'B' not in r]
    print('sessions that never reached review: cost carried over $%.2f'%sum(r['cost'] for r in nb),len(nb))
    # one plan shared by 3 reps, within one campaign, cold forks for reps 2 and 3
    A=[r for r in rows if 'A' in r]
    by=collections.defaultdict(list)
    for r in A:by[r['inst']].append(r)
    full=warm=0
    for i,x in by.items():
        for r in x[1:]:
            v=r['A'];warm+=v['main']+v['side'];full+=v['main']+v['side']-(v['ctx']-v['base'])*3.9/1e6
    print('one plan for 3 reps (forks 2 and 3): cold $%.2f warm $%.2f'%(full,warm))
    rnd=random.Random(1);b=[]
    ins=sorted(by)
    for _ in range(4000):
        t=0
        for i in rnd.choices(ins,k=15):
            for r in by[i]:
                v=r['A'];t+=v['main']+v['side']-(v['ctx']-v['base'])*3.9/1e6
        b.append(t)
    b.sort();print('fork at A, cold, bootstrap over instances 90%% range $%.2f..$%.2f'%(b[200],b[3800]))
