import sys;sys.path.insert(0,'../lab')
import ledger,cells,pickle,os
from collections import defaultdict
S=ledger.load();pickle.dump([{k:v for k,v in s.items() if k!='files'} for s in S],open('sess.pkl','wb'))
R=cells.rows();names=list(R)
I=sorted({s['inst'] for s in S if s['run'].endswith('-flowai')})
cost=defaultdict(float)
for s in S:cost[(s['run'],s['inst'])]+=s['cost']
print([n[:45] for n in names])
tot=defaultdict(float)
for i in I:
    cb=cost[('pool2-claude-sonnet-baseline',i)];cf=cost[('pool2-claude-sonnet-flowai',i)]
    row=[]
    for n in names:
        row.append(''.join(('R' if R[n][(r,i)].get('resolved') else 's' if R[n][(r,i)].get('solved') else '.') if (r,i) in R[n] else '-' for r in(1,2,3)))
    fr=[]
    for n in names[:2]: fr.append('/'.join('%d:%d'%(R[n][(r,i)].get('f2pPass',-1),R[n][(r,i)].get('f2pFail',-1)) for r in(1,2,3)))
    print('%-34s b$%.2f f$%.2f'%(i,cb,cf),row,fr)
for n in names:print(n, sum(bool(v.get('resolved')) for (r,i),v in R[n].items() if i in I),len({i for r,i in R[n]}),{r for r,i in R[n]})
for r in ('record','record2'):
  print(r,{i:round(c,2) for (a,i),c in cost.items() if a.endswith('-'+r)})
import json,glob
for r in('record','record2'):
  for f in sorted(glob.glob(ledger.ROOT+'pool2-claude-sonnet-flowai-'+r+'/rep*/solves.json')):print(f[-40:],json.load(open(f)))
