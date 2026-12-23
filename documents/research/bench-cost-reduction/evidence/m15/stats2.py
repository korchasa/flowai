import json,re,collections,random,sys,math
from stats import T,P,C,FP,H
sys.path.insert(0,'../lab')
py={t:{k:v for k,v in T[t]['files'].items() if k.endswith('.py')} for t in T}
names={t:sorted(T[t]['files']) for t in T}
R2={t:H([P[t],py[t]]) for t in T};R3={t:H([P[t],py[t],names[t]]) for t in T}
S={t:H(T[t]['files']) for t in T}
fr=[c for c in C if not c['merge'] and c['tree']!=c['parent']]
for n,X in(('R+py',R2),('R+py+paths',R3),('installed bytes',S)):print(n,sum(X[c['tree']]!=X[c['parent']] for c in fr),'of',len(fr),'distinct',len(set(X.values())))
fps=[c for c in C if c['fp']][::-1]
print('first-parent transitions R+py',sum(R2[a['tree']]!=R2[b['tree']] for a,b in zip(fps,fps[1:])))
rel=[c for c in C if c['s'].startswith('chore(release)')][::-1]
print('release pairs equal',{n:sum(X[a['tree']]==X[b['tree']] for a,b in zip(rel,rel[1:])) for n,X in(('R+py',R2),)},len(rel)-1)
import cells
rows=cells.rows()
# noise: agreement of verdicts between reps of the same cell; drift sentinel power on the baseline cell
for d,m in rows.items():
    if not d.startswith('claude'):continue
    by=collections.defaultdict(list)
    for (r,i),v in m.items():by[i].append(bool(v.get('resolved')))
    ag=[a==b for v in by.values() for x,a in enumerate(v) for b in v[x+1:]]
    print(d[:28],'resolved',sum(map(sum,by.values())),'pairwise rep agreement %.3f'%(sum(ag)/len(ag)),{i[:22]:sum(v) for i,v in by.items()})
    p={i:sum(v)/len(v) for i,v in by.items()}
    random.seed(1);N=20000
    diffs=[]
    for _ in range(N):
        a=sum(random.random()<q for q in p.values() for _ in range(3));b=sum(random.random()<q for q in p.values() for _ in range(3));diffs.append(a-b)
    diffs.sort();print('   same-cell rerun delta sd %.2f of 45, 95%% [%d,%d]'%((sum(x*x for x in diffs)/N)**.5,diffs[int(.025*N)],diffs[int(.975*N)]))
b=next(m for d,m in rows.items() if d.startswith('claude-baseline'))
by=collections.defaultdict(list)
for (r,i),v in b.items():by[i].append(bool(v.get('resolved')))
st=[i for i,v in by.items() if sum(v)==3];print('baseline 3/3 instances',st)
for drop in(.1,.2,.3,.5):
    n=len(st)*3;print('stable-set sentinel n=%d per-session drop %.1f: P(>=2 fails)=%.2f'%(n,drop,1-(1-drop)**n-n*drop*(1-drop)**(n-1)))
