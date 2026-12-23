import sys;sys.path.insert(0,'/private/tmp/claude-501/s/019009806038/scratchpad/lab')
from ledger import *;from phases import *
import pickle,statistics as st,datetime as D,re
S=pickle.load(open('S.pkl','rb'))
ts=lambda x:D.datetime.fromisoformat(x.replace('Z','+00:00')).timestamp()
# output speed: assistant record ts minus preceding user record ts, for calls with out>1500
sp=[];ch=[]
rer=collections.Counter();plan=[];edited=[]
for s in S:
  if s['arm']!='flowai':continue
  for f,cs in s['files']:
    if role(f)!='main' or not cs:continue
    L=[json.loads(l) for l in open(f)];d={c['id']:c for c in cs};prev=None;lastid=None;end={}
    startt={}
    for o in L:
        if o.get('type')=='user' and o.get('timestamp'):prev=ts(o['timestamp'])
        if o.get('type')=='assistant' and o['message'].get('id') in d:
            i=o['message']['id'];startt.setdefault(i,prev);end[i]=ts(o['timestamp'])
    for i,c in d.items():
        if c['out']>1500 and startt.get(i) and end[i]>startt[i]:sp.append((c['out'],end[i]-startt[i]))
    if s['run']!='pool2-claude-sonnet-flowai':continue
    # rereads after compaction
    idx={c['id']:k for k,c in enumerate(cs)};comps=[];last=-1
    for o in L:
        if o.get('type')=='assistant' and o['message'].get('id') in idx:last=idx[o['message']['id']]
        if o.get('subtype')=='compact_boundary':comps.append(last+1)
    rd=[[t[1].get('file_path') for t in c['tools'] if t[0]=='Read'] for c in cs]
    def rep(a,b):
        seen=set(x for r in rd[:a] for x in r);return sum(1 for r in rd[a:b] for x in r if x in seen),sum(1 for r in rd[a:b] if any(x in seen for x in r)),b-a
    for k in comps:
        x=rep(k,min(len(cs),k+15));y=rep(max(0,k-15),k)
        for n,v in zip(('post_reads','post_calls','post_n'),x):rer[n]+=v
        for n,v in zip(('pre_reads','pre_calls','pre_n'),y):rer[n]+=v
r=sorted(o/t for o,t in sp);print('tok/s p10/50/90',r[len(r)//10],st.median(r),r[9*len(r)//10],len(r))
print(rer)
