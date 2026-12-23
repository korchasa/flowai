import sys;sys.path.insert(0,'/private/tmp/claude-501/s/019009806038/scratchpad/lab')
from ledger import *;from phases import role
S=[s for s in load()]
import collections
T=collections.defaultdict(collections.Counter)
for s in S:
    for f,cs in s['files']:
        if role(f)!='emulator':continue
        t=T[(s['run'],s['arm'])];t['files']+=1;t['calls']+=len(cs)
        for c in cs:
            for k in('inp','r','w1','w5','out','think'):t[k]+=c[k]
            t['cost']+=cost(c)
for k,v in T.items():print(k,dict(v))
n=0
for s in S:
    for f,cs in s['files']:
        if role(f)=='emulator' and n<2:
            n+=1;print(f)
            for l in open(f):print(l[:1500]);
            print('=====')
