"""Empirical: does a 5m cache entry survive a gap? Uses every transcript in the bench store, 5m-writing threads."""
from common import *
import glob
rows=[]
for f in glob.glob(STORE+'*/claude-projects/**/*.jsonl',recursive=True):
    cs=usage_calls(f)
    if len(cs)<2:continue
    T=timed(f,cs)
    for a,b in zip(T,T[1:]):
        ttl='1h' if a['w1'] else '5m' if a['w5'] else None
        g=b['start']-a['start'];exp=a['r']+a['w1']+a['w5']
        if g>200 and ttl: rows.append((ttl,round(g),round(b['end']-a['end']),exp,b['r'],b['w1']+b['w5'],round(b['r']/exp,2),b['kind'],f[len(STORE):][:40]))
rows.sort()
n=collections.Counter()
for r in rows:
    if r[0]=='5m':print(r)
    else:n[(r[1]//100*100,r[6]>.95)]+=1
    
print('1h threads: gap bucket, full hit ->',sorted(n.items()))
