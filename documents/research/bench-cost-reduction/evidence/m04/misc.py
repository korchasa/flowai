from sim import *
import datetime as D
A=[(s,cs) for s,f,cs in sess()]
K=collections.Counter((r['inst'],r['rep']) for r in RC if r['run']=='pool2-claude-sonnet-flowai')
rem=[r['n']-r['i']-1 for r in RC if r['run']=='pool2-claude-sonnet-flowai'];print('calls left after a compaction',sorted(rem),st.median(rem))
g=collections.defaultdict(list)
for s,cs in A:g[min(1,K[(s['inst'],s['rep'])])].append(s)
for k,v in g.items():print('compacted' if k else 'none',len(v),'solved',sum(bool(s['solved']) for s in v),'budget hits',sum(s['wall']>=2.39e6 for s in v),'mean wall min',st.mean(s['wall'] for s in v)/6e4,'mean cost',st.mean(s['cost'] for s in v))
print('compaction seconds total',sum(r['dur'] for r in RC if r['run']=='pool2-claude-sonnet-flowai')/1e3)
X=[(s,fill(s,cs,steps(f,cs)),(cs[0]['r'],cs[0]['w1']+cs[0]['w5'])) for s,f,cs in sess()]
for ttl in(4,2.5):
  for T in(87e3,117e3,137e3,167e3,197e3,367e3):print('ttl',ttl,T,round(sum(sim(t,T,firstr=f,ttl=ttl)[0] for _,t,f in X),2))
for run in('pool2-claude-sonnet-flowai-record','pool2-claude-sonnet-flowai-record2'):
  Y=[(s,fill(s,cs,steps(f,cs)),(cs[0]['r'],cs[0]['w1']+cs[0]['w5'])) for s,f,cs in sess(run)]
  print(run,{T:round(sum(sim(t,T*1e3,firstr=f)[0] for _,t,f in Y),2) for T in(87,117,137,167,197,367)})
# max natural context w/o compaction
print('peak ctx uncapped',sorted(round(t[0]/1e3) for t in []))
pk=[]
for _,t,f in X:
  c=sum(f)
  for i,(gg,o,p,k) in enumerate(t):
    if i:c+=gg
  pk.append(c)
pk.sort();print('final ctx uncapped median/max',pk[len(pk)//2],pk[-1],sum(p>200e3 for p in pk))
