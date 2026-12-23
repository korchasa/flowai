import sys;sys.path.insert(0,'/private/tmp/claude-501/s/019009806038/scratchpad/lab')
from ledger import *;from phases import *
import pickle,statistics as st,re
S=pickle.load(open('S.pkl','rb'))
R=[]
for s in S:
  if s['arm']!='flowai':continue
  for f,cs in s['files']:
    L=[json.loads(l) for l in open(f)];ids={c['id']:i for i,c in enumerate(cs)};last=None;reads=set()
    for i,o in enumerate(L):
        if o.get('type')=='assistant' and o['message'].get('id') in ids: last=ids[o['message']['id']]
        if o.get('subtype')=='compact_boundary':
            m=o['compactMetadata'];summ=next((p for p in L[i+1:i+6] if p.get('isCompactSummary')),None)
            t=summ['message']['content'] if summ else '';t=t if isinstance(t,str) else ''.join(b.get('text','') for b in t)
            nx=cs[last+1] if last+1<len(cs) else None;c=cs[last]
            R.append(dict(run=s['run'],inst=s['inst'],rep=s['rep'],role=role(f),i=last,n=len(cs),pre=m['preTokens'],post=m['postTokens'],dur=m['durationMs'],trig=m['trigger'],sum_chars=len(t),lastctx=c['inp']+c['r']+c['w1']+c['w5'],lastout=c['out'],nr=nx and nx['r'],nw=nx and nx['w1']+nx['w5'],keys=tuple(k for k in m if k not in('preservedSegment','preservedMessages'))))
pickle.dump(R,open('R.pkl','wb'))
print(collections.Counter((r['run'],r['role'],r['trig']) for r in R),collections.Counter(r['keys'] for r in R))
for k in('pre','post','dur','sum_chars','nr','nw','lastctx'):
    x=sorted(r[k] for r in R if r[k] is not None);print(k,len(x),x[0],x[len(x)//10],st.median(x),x[9*len(x)//10],x[-1])
print(collections.Counter(collections.Counter((r['run'],r['inst'],r['rep']) for r in R).values()))
