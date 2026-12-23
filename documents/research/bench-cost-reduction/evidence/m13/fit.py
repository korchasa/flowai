"""Beta-binomial ML fit per cell, cross-arm sharing rho, third-rep agreement."""
from math import lgamma,exp,comb,log
from data import C,POOL
B=lambda a,b:lgamma(a)+lgamma(b)-lgamma(a+b)
bb=lambda k,n,a,b:comb(n,k)*exp(B(k+a,n-k+b)-B(a,b))
G=[.05*1.12**i for i in range(45)]
def fit(ks,n=3):
    best=max(((sum(log(bb(k,n,a,b)) for k in ks),a,b) for a in G for b in G)); return best
if __name__=='__main__':
    for c,m in C.items():
        ks=[sum(x) for x in m];l,a,b=fit(ks);agree=[(x[i]==x[j],x[i]==x[j]==x[3-i-j]) for x in m for i in range(3) for j in range(i+1,3)]
        print(c,'counts0..3',[ks.count(k) for k in range(4)],'a=%.2f b=%.2f mean=%.2f icc=%.2f'%(a,b,a/(a+b),1/(1+a+b)),'first two agree %.2f, third then agrees %.2f'%(sum(x for x,_ in agree)/45,sum(y for _,y in agree)/max(1,sum(x for x,_ in agree))))
    allk=[sum(x) for c in('cl_base','cl_flow') for x in C[c]];print('claude pooled',fit(allk))
    allx=[sum(x) for c in('cx_base','cx_flowA','cx_flowB') for x in C[c]];print('codex pooled',fit(allx))
    # rho: share of instances whose two arms have the SAME p; else independent draws from each arm's own marginal
    for x,y in(('cl_base','cl_flow'),('cx_base','cx_flowA'),('cx_base','cx_flowB'),('cx_flowA','cx_flowB')):
        kx=[sum(v) for v in C[x]];ky=[sum(v) for v in C[y]];_,a,b=fit(kx+ky);_,a1,b1=fit(kx);_,a2,b2=fit(ky)
        def ll(r):
            t=0
            for i,j in zip(kx,ky):
                sh=comb(3,i)*comb(3,j)*exp(B(i+j+a,6-i-j+b)-B(a,b));t+=log(r*sh+(1-r)*bb(i,3,a1,b1)*bb(j,3,a2,b2))
            return t
        L=[(ll(r/20*.999),r/20) for r in range(21)];m=max(L);ci=[r for l,r in L if l>m[0]-1.92];print(x,y,'rho=%.2f'%m[1],'95%% profile %.2f-%.2f'%(ci[0],ci[-1]))
