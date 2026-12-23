"""Upper bound of what a pre-computed baseline report + result reuse can remove (no double counting), and stability checks."""
import sys,itertools,random
sys.path.insert(0,'/private/tmp/claude-501/s/019009806038/scratchpad/lab')
from ledger import cost,P
from tests import *
R=tests();CPT=2.49
nt=collections.Counter((xi,u['mid']) for xi,x in enumerate(X) for u in x['uses'])
def dollars(rs):
    t=0;by=collections.defaultdict(list)
    for r in rs:by[(r['xi'],r['mid'])].append(r)
    for (xi,mid),l in by.items():
        cs=X[xi]['calls'];i=next((i for i,c in enumerate(cs) if c['id']==mid),None)
        if i is None:continue
        c=cs[i];a=max(0,len(cs)-i-2);w=P['w1'] if X[xi]['role']=='main' else P['w5']
        for r in l:t+=r['out']/CPT*(w+P['r']*a)/1e6+len(r['cmd'])/3*(P['out']+w+P['r']*a)/1e6
        if len(l)==nt[(xi,mid)] and not any(r['mut'] for r in l):t+=max(0,c['r']*P['r']+c['out']*P['out']-sum(len(r['cmd'])/3 for r in l)*P['out'])/1e6
    return t
for run in('flowai','flowai-record','flowai-record2'):
    rs=[r for r in R if r['run']==run]
    A=[r for r in rs if r['segs'] and r['parent']];B=[r for r in rs if not r['segs'] and re.search('base|parent',r['cmd'])]
    tot=sum({(x['inst'],x['rep']):x['cost'] for x in X if x['run'][20:]==run}.values())
    print(run,'parent runs',len(A),'waits on baseline',len(B),'$%.2f of $%.2f = %.1f%%'%(dollars(A+B),tot,100*dollars(A+B)/tot),'min %.0f'%(sum(r['dur']or 0 for r in A+B)/60),'by phase',collections.Counter(r['phase'] for r in A+B))
import datetime as D
T=lambda s:D.datetime.fromisoformat(s.replace('Z','+00:00')).timestamp()
g=[(x['role'],T(b['ts'])-T(a['ts'])) for x in X if x['run'].endswith('sonnet-flowai') for a,b in zip(x['calls'],x['calls'][1:])]
print('gaps >5min',collections.Counter(r for r,d in g if d>300))
# is the solve difference of the natural experiment distinguishable? permutation within instance
before={'pyg':[0,1,0],'mel':[0,0,0],'vz':[1,1,1],'nic':[0,0,0]};after={'pyg':[1,1,1,1,1,0],'mel':[0]*6,'vz':[1]*6,'nic':[0,0,0,1,0,0]}
random.seed(0);obs=sum(sum(after[k])/6-sum(before[k])/3 for k in before);n=0
for _ in range(20000):
    d=0
    for k in before:
        z=before[k]+after[k];random.shuffle(z);d+=sum(z[3:])/6-sum(z[:3])/3
    n+=d>=obs-1e-9
print('solve-rate gain/instance %.2f one-sided p=%.2f'%(obs/4,n/20000))
