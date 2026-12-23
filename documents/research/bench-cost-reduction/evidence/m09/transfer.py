"""Cross-model transfer of the per-instance flowai effect, from recorded cells. Seeded."""
import sys,collections,random,itertools,statistics as st
sys.path.insert(0,'/private/tmp/claude-501/s/019009806038/scratchpad/lab')
import cells
R=cells.rows();K=lambda s:[v for k,v in R.items() if s in k][0]
C={'cb':K('claude-baseline'),'cf':K('claude-flowai'),'tb':K('codex-baseline-none-gpt-5-6-terra'),'lb':K('luna'),'a6':K('a6ef'),'f8':K('f8e3')}
I=sorted({i for _,i in C['cb']})
res=lambda v:int(bool(v.get('resolved')))
def fp(v):
    p,f=v.get('f2pPass') or 0,v.get('f2pFail') or 0
    return p/(p+f) if p+f else 0.0
def reps(c,i,g=res):return [g(C[c][(r,i)]) for r in(1,2,3) if (r,i) in C[c]]
M={c:{i:st.mean(reps(c,i)) for i in I} for c in C if c!='lb'}
F={c:{i:st.mean(reps(c,i,fp)) for i in I} for c in C if c!='lb'}
def rank(x):
    s=sorted(x);return [st.mean([j for j,y in enumerate(s) if y==v]) for v in x]
def sp(a,b):
    a,b=rank(a),rank(b)
    if len(set(a))<2 or len(set(b))<2:return float('nan')
    return st.correlation(a,b)
def perm(a,b,n=20000):
    rng=random.Random(9);r=sp(a,b);b=b[:];h=0
    for _ in range(n):
        rng.shuffle(b);h+=sp(a,b)>=r-1e-9
    return h/n
print('%-34s %5s %5s | %5s %5s %5s | f2p share cb cf tb a6 f8'%('instance','cb','cf','tb','a6','f8'))
for i in I:print('%-34s '%i+' '.join('%d/3'%round(3*M[c][i]) for c in('cb','cf','tb','a6','f8'))+'  | '+' '.join('%.2f'%F[c][i] for c in('cb','cf','tb','a6','f8'))+'  null rows '+str({c:[r for r in(1,2,3) if C[c][(r,i)].get('klass') is None] for c in('cf','a6','f8') if any(C[c][(r,i)].get('klass') is None for r in(1,2,3))}))
print('totals',{c:sum(sum(reps(c,i)) for i in I) for c in M})
def D(T,f,b):return [T[f][i]-T[b][i] for i in I]
sg=lambda x:(x>1e-9)-(x<-1e-9)
for nm,T in(('resolved',M),('f2p share',F)):
    print('\n==',nm)
    print(' level: baseline claude~terra rho %.2f'%sp([T['cb'][i] for i in I],[T['tb'][i] for i in I]),' flowai cf~a6 %.2f cf~f8 %.2f a6~f8 %.2f'%tuple(sp([T[x][i] for i in I],[T[y][i] for i in I]) for x,y in(('cf','a6'),('cf','f8'),('a6','f8'))))
    dc=D(T,'cf','cb')
    for v in('a6','f8'):
        dx=D(T,v,'tb');nz=[(a,b) for a,b in zip(dc,dx) if sg(a) and sg(b)]
        print(' delta claude vs terra/%s: rho %.2f p1 %.3f; sign agree incl zero %d/15; both nonzero %d, agree %d; claude + %d - %d; terra + %d - %d; mean delta %.3f vs %.3f'%(v,sp(dc,dx),perm(dc,dx),sum(sg(a)==sg(b) for a,b in zip(dc,dx)),len(nz),sum(sg(a)==sg(b) for a,b in nz),sum(sg(a)>0 for a in dc),sum(sg(a)<0 for a in dc),sum(sg(a)>0 for a in dx),sum(sg(a)<0 for a in dx),st.mean(dc),st.mean(dx)))
    da,df=D(T,'a6','tb'),D(T,'f8','tb');print(' same model, two versions a6 vs f8 delta rho %.2f (shares the baseline reps, so inflated)'%sp(da,df))
# bootstrap the correlation of deltas over instances
rng=random.Random(1)
for v in('a6','f8'):
    dc,dx=D(M,'cf','cb'),D(M,v,'tb');b=[]
    for _ in range(5000):
        ix=[rng.randrange(15) for _ in I];r=sp([dc[j] for j in ix],[dx[j] for j in ix]);r==r and b.append(r)
    b.sort();print('bootstrap rho resolved %s 95%% [%.2f, %.2f]'%(v,b[int(.025*len(b))],b[int(.975*len(b))]))
# reliability of a delta within one model: split reps (1 rep vs other 2)
def split(f,b,T=res):
    out=[]
    for r in(1,2,3):
        o=[x for x in(1,2,3) if x!=r]
        a=[T(C[f][(r,i)])-T(C[b][(r,i)]) for i in I]
        c=[st.mean(T(C[f][(x,i)])-T(C[b][(x,i)]) for x in o) for i in I]
        out.append(sp(a,c))
    return out
for f,b in(('cf','cb'),('a6','tb'),('f8','tb')):print('within-model split-half delta rho',f,['%.2f'%x for x in split(f,b)],'f2p',['%.2f'%x for x in split(f,b,fp)])
