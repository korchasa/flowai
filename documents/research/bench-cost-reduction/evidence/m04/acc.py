from sim import *
K=collections.Counter((r['run'],r['inst'],r['rep']) for r in RC)
g=collections.defaultdict(lambda:collections.defaultdict(list))
for s in S:
  if s['arm']=='flowai':g[s['inst']][bool(K[(s['run'],s['inst'],s['rep'])])].append(int(bool(s['solved'])))
d=[]
for i,v in g.items():
  if v[True] and v[False]:d.append((i[:20],v[False],v[True]))
print('instances with both kinds (no compaction / compaction):',d)
X=[(s,fill(s,cs,steps(f,cs)),(cs[0]['r'],cs[0]['w1']+cs[0]['w5'])) for s,f,cs in sess()]
for T in(117e3,137e3,167e3,367e3):
  r=[sim(t,T,firstr=f)[1] for _,t,f in X];print(T,'sessions with >=1 compaction',sum(x>0 for x in r),'total',sum(r),'max',max(r))
# per-compaction economics
pre=st.median(r['pre'] for r in RC);post=FIX+W;c=(pre*.1+3000*2+5500*10+FIX*.1+W*4)/1e6
print('one compaction $%.3f; saved per later call $%.4f; break-even %.0f calls'%(c,(pre-post)*.1/1e6,c/((pre-post)*.1/1e6)))
for w in(33700,45000,57000):
  for T in(137e3,167e3,267e3,367e3):
    c=(T*.1+6000+55000+FIX*.1+w*4)/1e6;print(w,T,'break-even calls',round(c/((T-FIX-w)*.1/1e6),1))
