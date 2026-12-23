"""Method 08 offline numbers. python3 analyze.py"""
import sys,collections,statistics as st,math,random
sys.path.insert(0,'/private/tmp/claude-501/s/019009806038/scratchpad/lab')
from ledger import *;from phases import role,phase_map
from effort import meta,S
C=[s for s in S if s['run'] in('pool2-claude-sonnet-baseline','pool2-claude-sonnet-flowai')]
# 1 effort x role
B=collections.defaultdict(float);mx=0;N=0;big=0
for s in C:
    for f,cs in s['files']:
        r=role(f);mt=meta(f);pm=phase_map(f) if r=='main' else {}
        for c in cs:
            k=(s['arm'],r if r!='main' else 'main:'+pm.get(c['id'],'?'),mt[c['id']][0]);B[k]+=cost(c)
            if r=='main':mx=max(mx,c['think']);N+=1;big+=c['think']>10000
tot=sum(B.values());print('campaign $%.2f'%tot)
for k,v in sorted(B.items(),key=lambda x:-x[1]):print(k,'$%.2f'%v)
print('effort totals',{e:round(sum(v for k,v in B.items() if k[2]==e),2) for e in('low','medium','high')})
print('main calls',N,'max thinking tokens in one call',mx,'calls over 10000:',big)
# 2 is thinking carried into the next call's context? regress new prefix on think and visible output
X=[]
for s in C:
    for f,cs in s['files']:
        if role(f)!='main':continue
        for a,b in zip(cs,cs[1:]):
            grow=(b['r']+b['w1']+b['w5']+b['inp'])-(a['r']+a['w1']+a['w5']+a['inp'])
            X.append((a['think'],a['out']-a['think'],grow))
X=[x for x in X if 0<x[2]<20000]
def ols(rows):
    A=[[0]*3 for _ in range(3)];b=[0]*3
    for t,v,g in rows:
        x=(1,t,v)
        for i in range(3):
            b[i]+=x[i]*g
            for j in range(3):A[i][j]+=x[i]*x[j]
    for i in range(3):
        p=A[i][i]
        for j in range(i,3):A[i][j]/=p
        b[i]/=p
        for k in range(3):
            if k!=i:
                q=A[k][i]
                for j in range(i,3):A[k][j]-=q*A[i][j]
                b[k]-=q*b[i]
    return b
print('context growth = %.0f + %.2f*think + %.2f*visible (n=%d)'%(*ols(X),len(X)))
# 3 counterfactual: scale thinking by t, visible output by v, drop share k of non-first calls
def sim(cs,t,v,k,rnd):
    """keep call 0; every later call survives with prob 1-k; context is rebuilt from surviving growth"""
    if not cs:return 0.
    base=cs[0];ctx=0;tot=0;prev=None;cut=0
    for i,c in enumerate(cs):
        size=c['r']+c['w1']+c['w5']+c['inp'];grow=size-prev if prev is not None else 0;prev=size
        out=c['out'];th=c['think'];nout=th*t+(out-th)*v
        if i and rnd.random()<k:cut+=max(0,min(grow,20000));continue
        saved=0
        # output of the previous surviving call shrank -> smaller write now, smaller reads later
        d=dict(c);d['out']=nout
        rem=cut
        d['r']=max(0,c['r']-rem)
        w=c['w1']+c['w5'];sh=min(w,sim.last)
        if w:
            q=(w-sh)/w;d['w1']=c['w1']*q;d['w5']=c['w5']*q
        cut+=sh;sim.last=out-nout
        tot+=cost(d)
    return tot
rnd=random.Random(8)
def scen(name,t,v,k,mov):
    n=0;o=0;arm=collections.Counter();ao=collections.Counter()
    for s in C:
        for f,cs in s['files']:
            r=role(f);mt=meta(f);pm=phase_map(f) if r=='main' else {}
            c0=sum(map(cost,cs));o+=c0;ao[s['arm']]+=c0
            sim.last=0
            if r=='main' and mov=='env':x=sim(cs,t,v,k,rnd)
            elif r=='subagent' and mov=='env':
                x=sim(cs,t,v,k,rnd) if mt[cs[0]['id']][0]=='high' else c0
            elif r=='main' and mov=='session':
                a=[c for c in cs if pm.get(c['id'])=='plan'];b=[c for c in cs if pm.get(c['id'])!='plan']
                x=sum(map(cost,a))+sim(b,t,v,k,rnd)
            else:x=c0
            n+=x;arm[s['arm']]+=x
    print('%-34s %-8s saved $%.2f (%.0f%%) baseline %.0f%% flowai %.0f%%'%(name,mov,o-n,100*(o-n)/o,*(100*(1-arm[a]/ao[a]) for a in('baseline','flowai'))))
for mov in('env','session'):
    scen('thinking -50%, nothing else',.5,1,0,mov)
    scen('thinking -85%, nothing else',.15,1,0,mov)
    scen('think -85 vis -10 calls -10',.15,.9,.10,mov)
    scen('think -85 vis -20 calls -25',.15,.8,.25,mov)
    scen('think -95 vis -25 calls -40',.05,.75,.40,mov)
# 4 published ratios applied
pub={'TB4':(.76,.83,1.94,20.0,28.8,43.0),'FrontierCode':(.19,.24,.42,29.3,36.5,49.4),'CursorBench':(.50,.70,1.67,35.8,39.2,47.8),'Briefcase':(.87,1.64,3.95,None,None,None)}
for b,p in pub.items():print(b,'cost low/high %.2f med/high %.2f'%(p[0]/p[2],p[1]/p[2]),'score low/high %.2f med/high %.2f'%(p[3]/p[5],p[4]/p[5]) if p[3] else '')
# 5 noise of the record pair and per-session cost spread
g=collections.defaultdict(lambda:collections.defaultdict(list))
for s in S:
    if s['run'].startswith('pool2-claude-sonnet-flowai'):g[s['run']][s['inst']].append(s['cost'])
a,b=g['pool2-claude-sonnet-flowai-record'],g['pool2-claude-sonnet-flowai-record2']
print('record pair totals %.2f %.2f'%(sum(sum(x) for x in a.values()),sum(sum(x) for x in b.values())))
for i in a:print(i,[round(x,2) for x in a[i]],[round(x,2) for x in b[i]])
for arm in('baseline','flowai'):
    I=collections.defaultdict(list)
    for s in C:
        if s['arm']==arm:I[s['inst']].append(math.log(s['cost']))
    print(arm,'within-instance SD of log cost %.2f'%math.sqrt(st.mean(st.variance(x) for x in I.values())))
# 6 timeouts
T=[s for s in C if s['wall']>=39.5*6e4];print('at budget',collections.Counter((s['arm'],bool(s['solved'])) for s in T), 'mean wall min',{a:round(st.mean(s['wall']/6e4 for s in C if s['arm']==a),1) for a in('baseline','flowai')})
# 7 power: per-instance p from 6 attempts, logit shift for low effort
P_=collections.defaultdict(list)
for s in C:P_[s['inst']].append(int(bool(s['solved'])))
p0=[(sum(x)+.25)/(len(x)+.5) for x in P_.values()]
lg=lambda p:math.log(p/(1-p));ex=lambda z:1/(1+math.exp(-z))
def shift(ratio):
    lo,hi=-8,0;target=ratio*sum(p0)
    for _ in range(60):
        m=(lo+hi)/2
        if sum(ex(lg(p)+m) for p in p0)<target:lo=m
        else:hi=m
    return lo
for name,ratio in(('high (recorded)',1),('low, CursorBench ratio',.749),('low, FrontierCode ratio',.593),('low, TB4 ratio',.465)):
    d=shift(ratio) if ratio<1 else 0
    pb=[ex(lg(p)+d) for p in p0];pf=[ex(lg(p)+d+1) for p in p0]
    eff=sum(pf)/15-sum(pb)/15;se=math.sqrt(sum(p*(1-p)/3 for p in pb)+sum(p*(1-p)/3 for p in pf))/15
    pw=1-.5*(1+math.erf((1.96-eff/se)/math.sqrt(2)))
    print('%-26s baseline resolves %.1f/45; +1 logit flowai effect = %+.1f pp, SE %.1f pp, power %.0f%%'%(name,3*sum(pb),100*eff,100*se,100*pw))
