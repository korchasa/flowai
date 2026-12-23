import sys;sys.path.insert(0,'/private/tmp/claude-501/s/019009806038/scratchpad/lab')
from ledger import *;from phases import *
import pickle,statistics as st
S=pickle.load(open('S.pkl','rb'))
ctx=lambda c:c['inp']+c['r']+c['w1']+c['w5']
q=lambda x,p:sorted(x)[int(p*(len(x)-1))]
B=collections.defaultdict(list);agg=collections.Counter()
for s in S:
  if s['run']!='pool2-claude-sonnet-flowai':continue
  for f,cs in s['files']:
    if role(f)!='main' or not cs:continue
    pm=phase_map(f);ph=[pm.get(c['id'],'?') for c in cs]
    seen=None
    for i,p in enumerate(ph):
        if p!=seen:B[('start',p)].append(ctx(cs[i]));B[('calls',p)].append(ph.count(p));B[('firstwrite',p)].append(cs[i]['w1']);seen=p
    print(s['inst'][:18],s['rep'],s['solved'],len(cs),' '.join('%s%d'%({'plan':'P','implement':'I','review':'R'}.get(p,p[:2]),ctx(c)//1000) for c,p in list(zip(cs,ph))[::max(1,len(cs)//16)]))
    for a,b in zip(cs,cs[1:]):
        agg['delta<0']+=ctx(b)<ctx(a)-5000; agg['lostcache']+= b['r']<ctx(a)*0.9 and ctx(b)>ctx(a)
for k,v in B.items():print(k,len(v),[round(q(v,p)) for p in(.1,.5,.9)])
print(agg)
