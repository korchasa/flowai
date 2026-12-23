"""Budget hits: where the time went, and whether the verdict differs from the other reps of the instance."""
import sys
sys.path.insert(0,'/private/tmp/claude-501/s/019009806038/scratchpad/lab')
import cells
from tests import *
R=tests();C=cells.rows();ck=[k for k in C if k.startswith('claude-flowai-568')][0];cb=[k for k in C if k.startswith('claude-baseline')][0]
S={}
for x in X:
    if x['run'].endswith('-flowai'):
        s=S.setdefault((x['inst'],x['rep']),dict(wall=x['wall']/6e4,solved=x['solved'],cost=x['cost'],last='?',mainend=0,n=0))
        if x['role']=='main':
            ph=[u['phase'] for u in x['uses'] if u['phase'] not in('?',)];s['last']=ph[-1] if ph else '?';s['ntot']=len(x['calls']);s['pend']=[u['input'].get('command',u['name'])[:110] for u in x['uses'] if 't1' not in u];s['bg']=sum(1 for u in x['uses'] if u.get('bg'))
for r in R:
    if r['run']=='flowai' and r['role']=='main':
        s=S[(r['inst'],r['rep'])];s['tw']=s.get('tw',0)+(r['dur']or 0)/60
print('hits:')
for (i,k),s in sorted(S.items()):
    if s['wall']>39.8:
        v=C[ck].get((k,i),{})
        print(i,k,'cost %.2f'%s['cost'],'last phase',s['last'],'test+wait min %.0f'%s.get('tw',0),'solved',s['solved'],'f2p',v.get('f2pPass'),v.get('f2pFail'),'klass',v.get('klass'),'| others',[(round(S[(i,q)]['wall']),int(bool(S[(i,q)]['solved']))) for q in(1,2,3) if q!=k and (i,q) in S],'| baseline',[int(bool(C[cb].get((q,i),{}).get('resolved'))) for q in(1,2,3)],'| unfinished',s['pend'][:2])
h=[s for s in S.values() if s['wall']>39.8];n=[s for s in S.values() if s['wall']<=39.8]
print(len(h),'hits solved',sum(bool(s['solved']) for s in h),'mean cost %.2f'%(sum(s['cost'] for s in h)/len(h)),'test min',round(sum(s.get('tw',0) for s in h)),'of',round(sum(s['wall'] for s in h)))
print(len(n),'non-hits solved',sum(bool(s['solved']) for s in n),'mean cost %.2f'%(sum(s['cost'] for s in n)/len(n)),'test min',round(sum(s.get('tw',0) for s in n)),'of',round(sum(s['wall'] for s in n)))
c=[]
for s in S.values():c.append((s['cost'],s['wall'],s.get('tw',0)))
import statistics as st
print('corr cost~wall %.2f cost~testmin %.2f cost~(wall-test) %.2f'%(st.correlation([a for a,_,_ in c],[b for _,b,_ in c]),st.correlation([a for a,_,_ in c],[t for _,_,t in c]),st.correlation([a for a,_,_ in c],[b-t for _,b,t in c])))
print('would leave the budget if test time were 0:',sum(s['wall']>39.8 and s.get('tw',0)>0 for s in S.values()),' $/active minute non-hit %.3f'%(sum(s['cost'] for s in n)/sum(s['wall']-s.get('tw',0) for s in n)))
