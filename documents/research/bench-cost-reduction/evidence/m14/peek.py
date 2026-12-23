import sys;sys.path.insert(0,'/private/tmp/claude-501/s/019009806038/scratchpad/lab')
from ledger import *;from phases import *
import pickle
S=load();pickle.dump(S,open('/private/tmp/claude-501/s/019009806038/scratchpad/m14/S.pkl','wb'))
print(collections.Counter((s['run'],s['arm']) for s in S))
t=collections.Counter()
for s in S:
    for f,cs in s['files']:
        for c in cs:
            for n,_ in c['tools']:t[(role(f),n)]+=1
print(t)
s=[s for s in S if s['arm']=='flowai'][0]
f=[f for f,_ in s['files'] if role(f)=='main'][0];print(f)
ty=collections.Counter()
for l in open(f):
    o=json.loads(l);ty[o.get('type')]+=1
    r=o.get('toolUseResult')
    if isinstance(r,dict) and 'filePath' in r:print(r.keys(),r['filePath'],str(r.get('structuredPatch'))[:200]);
print(ty)
