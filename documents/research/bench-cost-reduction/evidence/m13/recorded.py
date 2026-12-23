"""Recorded cells: reps permuted independently per instance (final 45-session verdict unchanged), real claude session costs."""
from final import *
from data import POOL,REC
S=N;CBm=np.array(COST['baseline']);CFm=np.array(COST['flowai'])
def perm(m,S):
    m=np.array(m);ix=rng.random((S,15,3)).argsort(2);return np.take_along_axis(np.broadcast_to(m,(S,15,3)),ix,2),ix
def usd(F,ix,n_rule):
    c=np.take_along_axis(np.broadcast_to(CFm,(len(ix),15,3)),ix,2);return c
def report(x,y,cost=True):
    f=np.array(C[y])[None];b=np.array(C[x])[None];print('\n##',x,'vs',y,'totals',b.sum(),f.sum(),'FULL: sign p=%.3f flip p=%.3f'%(sign_p(f.sum(2)-b.sum(2))[0],flip_p(f.sum(2)-b.sum(2))[0]))
    F,ix=perm(C[y],S);B=np.broadcast_to(np.array(C[x]),(S,15,3));R=full(B,F,flip_p);c=usd(F,ix,None);full_e=(f.sum()-b.sum())/45
    for name,(D,n,est) in [('F2',fixed(B,F,2,flip_p)),('F1',fixed(B,F,1,flip_p))]+[('S13 t1=%s'%t,s13(B,F,t)) for t in(None,0,1,2)]:
        u=c[:,:,0].sum(1)+np.where(n>15,c[:,:,1].sum(1),0);sp=F[:,:,:2].sum(2)==1;u=u+np.where(n>30,(c[:,:,2]*sp).sum(1),0)
        q=np.quantile(u,(.05,.95));print(f'  {name:12s} sess={n.mean():.1f} usd={u.mean():.1f} (5-95% {q[0]:.0f}-{q[1]:.0f}) stop after rep1={np.mean(n==15):.2f} agree={np.mean(D==R):.3f} est-full: mean {est.mean()-full_e:+.3f} sd {est.std():.3f}')
    n=curtail(B[:3000],F[:3000],sign_p,15),curtail(B[:3000],F[:3000],sign_p,1,3);print('  lossless curtailment, sign test: rep looks %.1f, session looks +3 in flight %.1f'%(n[0].mean(),n[1].mean()))
    # bootstrap of reps: recorded frequencies taken as true rates
    p=np.array(C[x]).mean(1),np.array(C[y]).mean(1);sh=lambda m:(m*3+.5)/4
    for lab,(pp,qq) in (('raw rates',p),('shrunk (k+.5)/4',(sh(p[0]),sh(p[1])))):
        B2,F2,_=draw(np.broadcast_to(pp,(S,15)),np.broadcast_to(qq,(S,15)));R2=full(B2,F2,flip_p);o=s13(B2,F2,1)
        print(f'  re-measured, {lab}: F3 sign better={np.mean(full(B2,F2,sign_p)>0):.3f} F3 flip={np.mean(R2>0):.3f} F2={np.mean(fixed(B2,F2,2,flip_p)[0]>0):.3f} S13(1)={np.mean(o[0]>0):.3f} sess={o[1].mean():.1f} agree={np.mean(o[0]==R2):.3f}; two F3 runs agree={np.mean(R2==np.roll(R2,1)):.3f}')
if __name__=='__main__':
    report('cl_base','cl_flow');report('cx_base','cx_flowA');report('cx_base','cx_flowB');report('cx_flowA','cx_flowB')
    b=np.array(C['cl_base']);f=np.array(C['cl_flow']);print('\nactual rep order, claude: baseline mean/rep %.2f, flowai per rep %s'%(b.sum()/3,f.sum(0)))
    for t in(0,1,2):print('  t1=%d'%t,[x.tolist() for x in s13(b[None],f[None],t)])
    for k in('cx_flowA','cx_flowB'):print(' actual order',k,np.array(C[k]).sum(0),'base mean %.2f'%(np.array(C['cx_base']).sum()/3),[x.tolist() for x in s13(np.array(C['cx_base'])[None],np.array(C[k])[None],1)])
    # third-rep skip error
    a=t=0
    for k in C:
        for x in C[k]:
            for i in range(3):
                j,l=[z for z in range(3) if z!=i]
                if x[j]==x[l]:t+=1;a+=x[i]!=x[j]
    print('skipped third rep differs from the agreeing pair: %d of %d orderings = %.3f'%(a,t,a/t))
