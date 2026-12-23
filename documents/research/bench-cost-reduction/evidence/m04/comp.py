import sys;sys.path.insert(0,'/private/tmp/claude-501/s/019009806038/scratchpad/lab')
from ledger import *;from phases import *
import pickle,statistics as st
S=pickle.load(open('S.pkl','rb'))
print(collections.Counter((s['run'],s['arm']) for s in S))
k=0;n=collections.Counter()
for s in S:
  if s['run']!='pool2-claude-sonnet-flowai':continue
  for f,cs in s['files']:
    if role(f)!='main':
        continue
    L=[json.loads(l) for l in open(f)]
    ids={c['id']:i for i,c in enumerate(cs)}
    pm=phase_map(f);last=None
    for i,o in enumerate(L):
        if o.get('type')=='assistant' and o['message'].get('id') in ids: last=ids[o['message']['id']]
        if o.get('subtype')=='compact_boundary':
            nx=next((ids[p['message']['id']] for p in L[i:] if p.get('type')=='assistant' and p['message'].get('id') in ids),None)
            c=lambda j:{a:cs[j][a] for a in('inp','r','w1','w5','out')} if j is not None else None
            n[pm.get(cs[last]['id'])]+=1
            if k<6:print(s['inst'],s['rep'],len(cs),'last',last,c(last),'next',nx,c(nx),json.dumps(o)[:900]);k+=1
print(n)
