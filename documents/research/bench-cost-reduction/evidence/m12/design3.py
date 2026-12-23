"""Exact (no Monte Carlo) comparison of allocation designs; replaces design2.py."""
import io,contextlib,math,itertools as it
with contextlib.redirect_stdout(io.StringIO()):
    from analyse import *
A={'b':CB,'f':CF};K={(m,i):sum(v(x,r,i) for r in RE) for m,x in A.items() for i in I}
c=lambda m,i:sum(cost[m,r,i] for r in RE)/3
L0={i:lab(CB,CF,RE,RE,i) for i in I}
if 'nt' in __import__('sys').argv:L0={i:'info' if l=='dead' and any(R[x][(r,i)].get('exitCode')==124 for x in(CB,CF) for r in RE) else l for i,l in L0.items()}
U=[(j+.5)/400 for j in range(400)];G=[min(max(u**4/(u**4+(1-u)**4),1e-12),1-1e-12) for u in U]  # stretched grid: beta(.2,.3) is singular at 0 and 1
J=[4*(u*(1-u))**3/(u**4+(1-u)**4)**2 for u in U]
def post(k,a,b):
    w=[p**(a+k-1)*(1-p)**(b+3-k-1)*g for p,g in zip(G,J)];s=sum(w);return [x/s for x in w]
def binpmf(n,p):return [math.comb(n,j)*p**j*(1-p)**(n-j) for j in range(n+1)]
def out(d,l,p):
    """[(prob, estimate, sessions)] for one instance-arm"""
    n=d[1] if d[0]=='u' or l=='info' else d[2];ex=0 if l=='dead' else 1
    if n==0:return [(1,ex,0)]
    if d[0]=='esc' and l!='info':
        q=p if ex==0 else 1-p   # surprise probability
        return [(1-q,ex,1)]+[(q*b,((1 if ex==0 else 0)+j)/3,3) for j,b in enumerate(binpmf(2,p))]
    return [(b,j/n,n) for j,b in enumerate(binpmf(n,p))]
DS={'full 3':('u',3),'uniform 2':('u',2),'uniform 1':('u',1),'strat 3/2':('s',3,2),'strat 3/1':('s',3,1),'esc 3/1':('esc',3,1),'esc 2/1':('esc',2,1),'esc 5/1':('esc',5,1),'drop 3/0':('s',3,0)}
def mom(d,l,w,f):
    m1=m2=n=0
    for p0,q in zip(G,w):
        p=f(p0)
        for pr,e,s in out(d,l,p):m1+=q*pr*(e-p);m2+=q*pr*(e-p)**2;n+=q*pr*s
    return m1,m2-m1*m1,n
def lg(s):return lambda p:1/(1+math.exp(-(math.log(p/(1-p))+s)))
idf=lambda p:p
dead=[i for i in I if L0[i]=='dead'];sat=[i for i in I if L0[i]=='sat']
for nm,(a,b) in(('claude prior .20/.30',(.2,.3)),('codex prior .50/1.55',(.5,1.55))):
    W={k:post(k,a,b) for k in range(4)}
    for sc in('same','logit+1','wake2','break2'):
        print(nm,sc)
        for k,d in DS.items():
            fs=lambda m,i:lg(1) if sc=='logit+1' and m=='f' else idf
            B={(m,i):mom(d,L0[i],W[K[m,i]],fs(m,i)) for m in 'bf' for i in I}
            sets=[()]
            if sc in('wake2','break2'):sets=list(it.combinations(dead if sc=='wake2' else sat,2))
            alt=mom(d,'dead' if sc=='wake2' else 'sat',W[0],(lambda p:.6) if sc=='wake2' else (lambda p:.4))
            mse=bi=co=0
            for s in sets:
                t={(m,i):(alt if m=='f' and i in s else B[m,i]) for m in 'bf' for i in I}
                x=sum((1 if m=='f' else -1)*t[m,i][0] for m,i in t)/15;y=sum(t[q][1] for q in t)/225
                mse+=(x*x+y)/len(sets);bi+=x/len(sets);co+=sum(c(*q)*t[q][2] for q in t)/len(sets)
            print('  %-10s $%.1f save %3.0f%% bias %+.1f rmse %.1f'%(k,co,100*(1-co/T),100*bi,100*math.sqrt(mse)),'flowai arm only $%.1f of 108.0'%sum(c(*q)*B[q][2] for q in B if q[0]=='f') if sc=='same' else '')
print('\nescalating sentinel replayed exactly on recorded verdicts')
def replay(L,tb,tf,name,wc=None):
    m=va=n=s=0
    for i in I:
        for x,sg,am in((tb,-1,'b'),(tf,1,'f')):
            k=sum(v(x,r,i) for r in RE)
            if L[i]=='info':m+=sg*k;n+=3;u=3
            else:
                ex=0 if L[i]=='dead' else 1;q=(k if ex==0 else 3-k)/3;o=3*ex
                m+=sg*(q*k+(1-q)*o);va+=q*(1-q)*(k-o)**2;u=1+2*q;n+=u
            s+=c(am,i)*u
    full=sum(v(tf,r,i)-v(tb,r,i) for r in RE for i in I)
    print(name,'full %+d est mean %+.2f sd %.2f sessions %.1f of 90'%(full,m,math.sqrt(va),n),'cost $%.1f'%s if wc else '')
q=lambda x,y:{i:lab(x,y,RE,RE,i) for i in I}
replay(q(XB,XA),XB,XF,'codex a6->f8');replay(q(XB,XF),XB,XA,'codex f8->a6');replay(q(CB,CF),XB,XF,'WRONG claude->codex f8');replay(q(XB,XA),CB,CF,'WRONG codex a6->claude',1)
print('record pair, labels from October (3 non-info instances, flowai arm only): ')
z=[(i,s['cost'],s['rep'],s['run'][-7:]) for s in S if '-record' in s['run'] for i in [s['inst']] if L0[i]!='info']
for t in('-record','record2'):
    tot=sum(s['cost'] for s in S if s['run'].endswith(t));no=sum(x[1] for x in z if x[3]==t)
    print(t,'total %.2f non-info %.2f = %.0f%%'%(tot,no,100*no/tot))
h=[(short(i),r,R[CF][(r,i)].get('exitCode')) for r in RE for i in I if R[CF][(r,i)].get('exitCode')];print('nonzero exit',len(h),h)
