"""S2 = flowai rep 1, futility look, rep 2, one final sign-flip test. Light run: python -B s2.py 3000"""
from recorded import *
for s in ('claude null, rho=.8','claude null, rho=0','claude +10pp','claude +20pp','claude +30pp'):
    B,F,true=scen(s,N);R=full(B,F,flip_p);print('##',s);print('  F3 flip',oc(R,np.full(N,45),(F.sum((1,2))-B.sum((1,2)))/45,R,true))
    for t in(None,1,2,3):print('  S2 t1=%s'%t,oc(*s13(B,F,t,rep3=False),R,true))
    print('  S2 sym t1=1',oc(*s13(B,F,1,sym=True,rep3=False),R,true),flush=True)
for x,y in(('cl_base','cl_flow'),('cx_base','cx_flowA'),('cx_base','cx_flowB'),('cx_flowA','cx_flowB')):
    F,ix=perm(C[y],N);B=np.broadcast_to(np.array(C[x]),(N,15,3));R=full(B,F,flip_p);c=usd(F,ix,None)
    for t in(None,1,2):
        D,n,e=s13(B,F,t,rep3=False);u=c[:,:,0].sum(1)+np.where(n>15,c[:,:,1].sum(1),0);print(x,y,'S2 t1=%s sess=%.1f usd=%.1f stop1=%.2f agree=%.3f better=%.3f'%(t,n.mean(),u.mean(),np.mean(n==15),np.mean(D==R),np.mean(D>0)))
    p=np.array(C[x]).mean(1),np.array(C[y]).mean(1);g=lambda:draw(np.broadcast_to(p[0],(N,15)),np.broadcast_to(p[1],(N,15)))[:2]
    a,b=g(),g();Ra=full(*a,flip_p);Rb=full(*b,flip_p);print('   fresh re-measurement: F3 vs independent F3 agree %.3f; S2 t1=1 vs independent F3 agree %.3f'%(np.mean(Ra==Rb),np.mean(s13(*b,1,rep3=False)[0]==Ra)),flush=True)
