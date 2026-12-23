import sys;sys.path.insert(0,'/private/tmp/claude-501/s/019009806038/scratchpad/lab')
from ledger import *;from phases import *
import statistics as st,pickle
S=load();pickle.dump(S,open('S.pkl','wb'))
q=lambda x,p:sorted(x)[int(p*(len(x)-1))]
for arm in('baseline','flowai'):
  for r in('main','subagent'):
    pk=[max(c['r']+c['w1']+c['w5']+c['inp'] for c in cs) for s in S if s['arm']==arm and s['run'] in('pool2-claude-sonnet-baseline','pool2-claude-sonnet-flowai') for f,cs in s['files'] if role(f)==r and cs]
    if pk: print(arm,r,len(pk),'peak ctx p10/50/90/max',[round(q(pk,p)/1e3) for p in(.1,.5,.9,1)],{k:sum(x>k*1e3 for x in pk) for k in(60,80,100,120,150,167,200)})
# compaction events recorded
n=0
for s in S:
  for f,cs in s['files']:
    for l in open(f):
      if 'compact_boundary' in l or 'isCompactSummary' in l: n+=1
print('compact events',n)
