"""The chosen design (S13) and its rivals. S13: flowai rep 1 on all; futility if rep1 solves - baseline mean <= t1;
rep 2 on all; agreeing pairs are imputed as 3/3 or 0/3; stop if no completion of the split instances changes the
verdict; rep 3 on split instances only; ONE final sign-flip test at .05 (no alpha is spent at the looks)."""
import sys,numpy as np
from sim import *
def s13(B,F,t1,sym=False,test=flip_p,al=.05,rep3=True):
    S=len(B);b=B.sum(2);D=np.zeros(S,int);n=np.full(S,15);d1=F[:,:,0].sum(1)-b.sum(1)/3;est=d1/15
    fut=np.zeros(S,bool) if t1 is None else ((np.abs(d1) if sym else d1)<=t1+1e-9);live=~fut
    n[live]+=15;f2=F[:,:,:2].sum(2)
    if not rep3:
        x=dec(3*f2-2*b,test,al);D[live]=x[live];e=f2.sum(1)/30-b.sum(1)/45;return D,n,np.where(live,e,est)
    sp=f2==1;base=np.where(f2==2,3,0);hi=dec(np.where(sp,2,base)-b,test,al);lo=dec(np.where(sp,1,base)-b,test,al)
    # split instance ends at 1/3 or 2/3
    done=hi==lo;run=live&~done;n[run]+=sp[run].sum(1);f3=np.where(sp,F.sum(2),base);x=dec(f3-b,test,al);D[live]=x[live]
    n_e=np.where(sp&done[:,None],1.5,f3).sum(1)/45-b.sum(1)/45
    return D,n,np.where(live,n_e,est)
def model_n(S,I,a,b,rho,lift,share=.8):
    p=rng.beta(a,b,(S,I));q=np.where(rng.random((S,I))<rho,p,rng.beta(a,b,(S,I)));q=np.where(rng.random((S,I))<lift,q+(1-q)*share,q);return draw(p,q)
if __name__=='__main__':
    SC['stress null, p~U(0,1), rho=0']=((1,1),0,0);SC['stress null, p~Beta(.3,2.7), rho=0']=((.3,2.7),0,0)
    for s in SC:
        B,F,true=scen(s,N);R=full(B,F,flip_p);RS=full(B,F,sign_p);print('\n##',s,'true %.3f'%true)
        print(' F3 sign (documented)',oc(*fixed(B,F,3,sign_p),RS,true));print(' F3 sign-flip        ',oc(*fixed(B,F,3,flip_p),R,true));print(' F2 sign-flip        ',oc(*fixed(B,F,2,flip_p),R,true));print(' F1 sign-flip        ',oc(*fixed(B,F,1,flip_p),R,true))
        for t in(None,0,1,2,3):print(' S13 t1=%s'%t,oc(*s13(B,F,t),R,true),'| vs documented F3 agree %.3f'%(s13(B,F,t)[0]==RS).mean())
        print(' S13 sign test t1=1  ',oc(*s13(B,F,1,test=sign_p),RS,true));print(' S13 symmetric t1=1  ',oc(*s13(B,F,1,sym=True),R,true));print(' rep1 futility(1)+F2 ',oc(*s13(B,F,1,rep3=False),R,true),flush=True)
    print('\n## same 45 flowai sessions spread differently (claude model, rho=.8, baseline 3 reps each)')
    for D in(0,.1,.2,.3):
        for I,r in((15,3),(22,2),(45,1)):
            B,F,t=model_n(N//2,I,*CL,.8,lift_for(D,CL[0]/sum(CL)) if D else 0);x=dec(3*F[:,:,:r].sum(2)-r*B.sum(2),flip_p,.05)
            print(f'  diff {D:.1f} {I}x{r}: better={np.mean(x>0):.3f} worse={np.mean(x<0):.3f}')
    print('\n## fixed 3 reps, sign-flip: pool size for 80% power')
    for D in(.1,.2,.3):
        for I in(15,30,45,60,100,150):
            B,F,t=model_n(2000,I,*CL,.8,lift_for(D,CL[0]/sum(CL)));print(f'  diff {D:.1f} n={I} power={np.mean(full(B,F,flip_p)>0):.2f}',end='')
        print()
