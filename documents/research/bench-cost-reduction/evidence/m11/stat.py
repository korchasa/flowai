"""Variance of the A/B-of-versions delta when a plan is shared. y = 1[sqrt(rho)*plan + sqrt(1-rho)*rest < q_i]."""
import sys,random,statistics as st;sys.path.insert(0,'../lab')
from cells import rows
N=st.NormalDist();rnd=random.Random(11)
R=rows();fl=[k for k in R if k.startswith('claude-flowai')][0];M=R[fl]
inst=sorted({i for _,i in M});print(fl,len(M),'resolved',sum(bool(v.get('resolved')) for v in M.values()))
# shrunken per-instance solve rate: beta prior centred on the arm mean, weight 1
k={i:sum(bool(M[(r,i)].get('resolved')) for r in(1,2,3) if (r,i) in M) for i in inst};print(k)
mean=sum(k.values())/45
p={i:(k[i]+mean)/(3+1) for i in inst}
def sim(design,rho,eff=0.0,B=4000):
    """eff: added solve probability on instances with 0<k<3 or all? -> probit shift applied to every instance"""
    D=[]
    a,b=rho**.5,(1-rho)**.5
    for _ in range(B):
        d=0
        for i in inst:
            q=N.inv_cdf(p[i]);
            shared=rnd.gauss(0,1)
            for r in range(3):
                if design=='independent':u,v=rnd.gauss(0,1),rnd.gauss(0,1)
                elif design=='pair':u=v=rnd.gauss(0,1)
                elif design=='oneplan':u=v=shared
                elif design=='oneplan_perarm':
                    if r==0:pu,pv=rnd.gauss(0,1),rnd.gauss(0,1)
                    u,v=pu,pv
                old=a*u+b*rnd.gauss(0,1)<q;new=a*v+b*rnd.gauss(0,1)<q+eff
                d+=new-old
        D.append(d)
    return st.mean(D),st.pstdev(D),D
print('SD of (new - old) solved out of 45, no true effect; rho = share of within-instance variance fixed by the plan')
for rho in(0,.3,.6,.9):
    print('rho',rho,{d:round(sim(d,rho)[1],2) for d in('independent','pair','oneplan','oneplan_perarm')})
# power at 90% two-sided-ish: effect shift .5 probit
for rho in(0,.3,.6):
    out={}
    for d in('independent','pair','oneplan'):
        z=sorted(abs(x) for x in sim(d,rho)[2]);c=z[int(.9*len(z))];m,s,D=sim(d,rho,.5);out[d]=(round(m,1),'power %.2f'%(sum(x>c for x in D)/len(D)))
    print('true shift +0.5 probit, rho',rho,out)
