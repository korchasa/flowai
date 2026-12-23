"""Operating characteristics of fixed and sequential designs. Run: python -B sim.py [n_sims]"""
import sys,numpy as np
from math import comb
from data import C,COST
N=int(sys.argv[1]) if len(sys.argv)>1 else 20000
rng=np.random.default_rng(13)
CB,CF=np.array(COST['baseline']).mean(),np.array(COST['flowai']).mean()
def flip_p(d):
    """two-sided exact sign-flip p; d int [S,15]"""
    a=np.abs(d);M=int(a.sum(1).max()) if a.size else 0;S=len(d);W=2*M+1
    f=np.zeros((S,W));f[:,M]=1;ix=np.arange(W)[None,:]
    for i in range(d.shape[1]):
        v=a[:,i:i+1];u=ix-v;w=ix+v
        f=.5*(np.where(u>=0,np.take_along_axis(f,np.clip(u,0,W-1),1),0)+np.where(w<W,np.take_along_axis(f,np.clip(w,0,W-1),1),0))
    t=np.abs(d.sum(1));k=np.abs(ix-M)>=t[:,None]
    return (f*k).sum(1)
_T=np.ones((16,16))
for i in range(16):
    for j in range(16-i):
        n=i+j;m=max(i,j);_T[i,j]=min(1,2*sum(comb(n,x) for x in range(m,n+1))/2**n) if n else 1
def sign_p(d): return _T[(d>0).sum(1),(d<0).sum(1)]
def dec(d,test,al): p=test(d);return np.where(p<=al,np.sign(d.sum(1) if test is flip_p else (d>0).sum(1)-(d<0).sum(1)),0).astype(int)
OBF=(.0002,.012,.046)
def full(B,F,test,al=.05): return dec(F.sum(2)-B.sum(2),test,al)
def fixed(B,F,r,test):
    b=B.sum(2);f=F[:,:,:r].sum(2);D=dec(3*f-r*b,test,.05);S=len(b)
    return D,np.full(S,15*r),f.sum(1)/r/15-b.sum(1)/45
def seq(B,F,t1,t2,skip,test=flip_p,eff=OBF):
    """baseline known (3 reps). Look after flowai rep 1, rep 2; rep 3 for split instances only when skip. t in solves/15; None = no futility"""
    S=len(B);b=B.sum(2);D=np.zeros(S,int);n=np.zeros(S,int);est=np.zeros(S);live=np.ones(S,bool)
    for r,t in((1,t1),(2,t2)):
        f=F[:,:,:r].sum(2);d=3*f-r*b;n[live]+=15;diff=d.sum(1)/(3*r);est=np.where(live,diff/15,est)
        x=dec(d,test,eff[r-1]);st=live&(x!=0);D[st]=x[st];fu=live&~st&(diff<=t) if t is not None else np.zeros(S,bool)
        live&=~(st|fu)
    f2=F[:,:,:2].sum(2);split=f2==1;f3=F.sum(2)
    if skip: f3=np.where(split,f3,np.where(f2==2,3,0)); n[live]+=split[live].sum(1)
    else: n[live]+=15
    d=f3-b;x=dec(d,test,eff[2] if (t1,t2)!=(None,None) or eff[0]>0 else .05);D[live]=x[live];est=np.where(live,d.sum(1)/45,est)
    return D,n,est
def curtail(B,F,test,gran,over=0,al=.05):
    """lossless: stop when no completion of the remaining flowai sessions changes the full decision. gran = sessions per check"""
    S=len(B);b=B.sum(2);seqF=np.concatenate([np.where(True,F[:,:,r],0) for r in range(3)],1)
    n=np.full(S,45);live=np.ones(S,bool)
    for k in range(gran,45,gran):
        got=np.zeros((S,15),int);left=np.zeros(15,int)
        for i in range(15):
            js=[i+15*r for r in range(3)];got[:,i]=sum(seqF[:,j] for j in js if j<k);left[i]=sum(j>=k for j in js)
        hi=dec(got+left-b,test,al);lo=dec(got-b,test,al)
        st=live&(hi==lo);n[st]=min(45,k+over);live&=~st
    return n
def model(S,a,b,rho,lift=0,share=.8):
    p=rng.beta(a,b,(S,15));q=np.where(rng.random((S,15))<rho,p,rng.beta(a,b,(S,15)))
    if lift: q=np.where(rng.random((S,15))<lift,q+(1-q)*share,q)
    return draw(p,q)
def draw(p,q): return (rng.random(p.shape+(3,))<p[...,None]).astype(int),(rng.random(q.shape+(3,))<q[...,None]).astype(int),(q-p).mean()
def lift_for(D,m,share=.8): return D/(share*(1-m))
def oc(D,n,est,ref,true=None):
    r=dict(better=(D>0).mean(),worse=(D<0).mean(),sess=n.mean(),usd=n.mean()*CF,agree=(D==ref).mean(),flipd=((D*ref)<0).mean(),bias=0 if true is None else est.mean()-true,sd=est.std())
    return ' '.join(f'{k}={v:.3f}' if k not in('sess','usd') else f'{k}={v:.1f}' for k,v in r.items())
CL=(.195,.307);CX=(.54,1.68)
SC={'claude null, same p (rho=1)':(CL,1,0),'claude null, rho=.8':(CL,.8,0),'claude null, rho=0':(CL,0,0),'codex null, rho=0':(CX,0,0),
    'claude +10pp':(CL,.8,.1),'claude +20pp':(CL,.8,.2),'claude +30pp':(CL,.8,.3),'codex +20pp':(CX,0,.2)}
def scen(name,S):
    (a,b),rho,D=SC[name];return model(S,a,b,rho,lift_for(D,a/(a+b)) if D else 0)
if __name__=='__main__':
    print('mean cost baseline %.3f flowai %.3f; SE of a proportion at %d sims <= %.4f'%(CB,CF,N,.5/N**.5))
    for s in SC:
        B,F,true=scen(s,N);R=full(B,F,flip_p);RS=full(B,F,sign_p);print('\n##',s,'true diff %.3f'%true,'full-design flip vs sign agree %.3f'%(R==RS).mean())
        for r in(3,2,1): print(' fixed %d reps, sign test   '%r,oc(*fixed(B,F,r,sign_p),RS,true));print(' fixed %d reps, sign-flip   '%r,oc(*fixed(B,F,r,flip_p),R,true))
        print(' skip only (no looks)      ',oc(*seq(B,F,None,None,True,eff=(0,0,.05)),R,true))
        print(' looks, no futility, skip  ',oc(*seq(B,F,None,None,True),R,true))
        for t1,t2 in((-1,0),(0,0),(0,1),(1,1),(1,2),(2,2)):print(f' seq t1={t1} t2={t2} skip      ',oc(*seq(B,F,t1,t2,True),R,true))
        m=min(N,3000);print(' lossless curtail sign: rep looks %.1f, session %.1f (+3 in flight %.1f); flip: rep looks %.1f'%(curtail(B[:m],F[:m],sign_p,15).mean(),curtail(B[:m],F[:m],sign_p,1).mean(),curtail(B[:m],F[:m],sign_p,1,3).mean(),curtail(B[:m],F[:m],flip_p,15).mean()),flush=True)
