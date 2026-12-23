import sys;sys.path.insert(0,'/private/tmp/claude-501/s/019009806038/scratchpad/lab')
from ledger import *;from phases import role
import collections
S=[s for s in load() if s['run'] in('pool2-claude-sonnet-baseline','pool2-claude-sonnet-flowai')]
print(len(S),sum(s['cost'] for s in S))
s=[x for x in S if x['arm']=='flowai'][0]
T=collections.Counter();ex={}
for f,cs in s['files']:
    print(role(f),len(cs),f[-90:])
    for l in open(f):
        o=json.loads(l);T[o.get('type')]+=1
        if o.get('type')=='user' and 'toolUseResult' in o:
            r=o['toolUseResult'];k=(type(r).__name__,tuple(r)[:9] if isinstance(r,dict) else '')
            if k not in ex:ex[k]=1;print(k)
            c=o['message']['content']
            T['content:'+type(c[0].get('content')).__name__]+=1
print(T)
# version
for l in open(s['files'][0][0]):
    o=json.loads(l)
    if o.get('version'):print(o['version'],o.keys());break
