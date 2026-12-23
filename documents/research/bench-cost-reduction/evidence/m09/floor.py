"""Floor effect on the gate, and the power of a per-instance transfer probe. Light: small N."""
import random,statistics as st,sys,io,contextlib
sys.path[:0]=['/private/tmp/claude-501/s/019009806038/scratchpad/lab']
import cells
R=cells.rows();K=lambda s:[v for k,v in R.items() if s in k][0]
cb,cf=K('claude-baseline'),K('claude-flowai');I=sorted({i for _,i in cb})
sm=lambda c,i:(sum(bool(c[(r,i)].get('resolved')) for r in(1,2,3))+.5)/4
def rank(x):
    s=sorted(x);return [s.index(v)+(s.count(v)-1)/2 for v in x]
def sp(a,b):
    a,b=rank(a),rank(b);return st.correlation(a,b) if len(set(a))>1 and len(set(b))>1 else float('nan')
rng=random.Random(11)
draw=lambda ps:sum(rng.random()<p for p in ps for _ in range(3))
print('k instances solvable at p=.5, rest 0; the worse candidate has p=.25 there')
for k in(0,1,2,4,6):
    a=[.5]*k+[0]*(15-k);b=[.25]*k+[0]*(15-k)
    print(' k=%d P(promote | worse, delta>=0) %.2f'%(k,sum(draw(b)>=draw(a) for _ in range(4000))/4000))
p0=[sm(cb,i) for i in I];p1=[sm(cf,i) for i in I]
d=lambda:[(sum(rng.random()<b for _ in range(3))-sum(rng.random()<a for _ in range(3)))/3 for a,b in zip(p0,p1)]
x=sorted(r for r in(sp(d(),d()) for _ in range(2000)) if r==r);n=len(x)
print('delta rho if transfer were PERFECT: median %.2f, 5-95%% %.2f..%.2f; P(>=0.44) %.2f; P(<=-0.30) %.3f'%(x[n//2],x[n//20],x[-n//20],sum(r>=.44 for r in x)/n,sum(r<=-.30 for r in x)/n))
