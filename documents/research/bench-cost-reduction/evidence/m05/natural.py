"""Natural experiment: framework before (campaign) vs two 'one baseline record' variants on the same 4 instances x 3 reps."""
import sys,random,statistics as st
sys.path.insert(0,'/private/tmp/claude-501/s/019009806038/scratchpad/lab')
from ledger import *
from tests import tests
S=[s for s in load() if s['run'].startswith('pool2-claude-sonnet')]
R=tests();tw=collections.Counter();n=collections.Counter()
for r in R:tw[(r['run'],r['rep'],r['inst'])]+=r['dur']or 0
I={'zarr-developers__virtualizarr-979','meltano__meltano-9929','zauberzeug__nicegui-5914','geopython__pygeoapi-2338'}
G=collections.defaultdict(dict)
for s in S:
    if s['inst'] in I:G[s['run'][20:]][(s['inst'],s['rep'])]=s
for g,m in G.items():
    v=list(m.values());c=[s['cost'] for s in v]
    print(g,len(v),'$%.2f mean %.2f'%(sum(c),st.mean(c)),'wall %.1f min'%st.mean(s['wall']/6e4 for s in v),'test+wait %.1f min'%st.mean(tw[(g,s['rep'],s['inst'])]/60 for s in v),'calls %.0f'%st.mean(sum(len(cs) for _,cs in s['files']) for s in v),'solved',sum(bool(s['solved']) for s in v),'hits',sum(s['wall']>2.39e6 for s in v))
    for i in sorted(I):print('   ',i[-20:],[(round(m[(i,k)]['cost'],2),round(m[(i,k)]['wall']/6e4),round(tw[(g,k,i)]/60),int(bool(m[(i,k)]['solved']))) for k in(1,2,3)])
random.seed(0)
def boot(a,b):
    d=[]
    for _ in range(10000):
        t=0
        for i in I:
            A=[a[(i,k)]['cost'] for k in(1,2,3)];B=[b[(i,k)]['cost'] for k in(1,2,3)]
            t+=st.mean(random.choices(B,k=3))-st.mean(random.choices(A,k=3))
        d.append(t/4)
    d.sort();return round(d[250],2),round(st.mean(d),2),round(d[9750],2)
for v in('flowai-record','flowai-record2'):print(v,'minus before, $/session 95% within-instance bootstrap',boot(G['flowai'],G[v]))
