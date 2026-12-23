import sys;sys.path.insert(0,'/private/tmp/claude-501/s/019009806038/scratchpad/lab')
import json,collections,statistics as st
from ledger import *;from phases import *
S=[s for s in load() if s['arm']=='flowai']
print(collections.Counter(s['run'] for s in S),len(S))
import datetime
def T(x):return datetime.datetime.fromisoformat(x.replace('Z','+00:00')).timestamp()
seq=collections.Counter()
for s in S:
    mains=[(f,c) for f,c in s['files'] if role(f)=='main' and c]
    s['nm']=len(mains)
    f,cs=max(mains,key=lambda x:len(x[1]));pm=phase_map(f);s['main']=f
    order=[]
    for c in cs:
        p=pm.get(c['id'],'?')
        if not order or order[-1][0]!=p:order.append([p,[]])
        order[-1][1].append(c)
    s['order']=order
    seq['>'.join(p for p,_ in order)]+=1
print(seq);print(collections.Counter(s['nm'] for s in S))
for s in S[:3]:
    print(s['dir'],[(p,len(c),round(sum(cost(x) for x in c),3),c[-1]['r']+c[-1]['w1']+c[-1]['inp']+c[-1]['out']) for p,c in s['order']])
