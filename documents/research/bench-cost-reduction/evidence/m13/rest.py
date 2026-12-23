"""Light remainder of final.py. argv: part (scen|alloc|pool), n_sims comes from sim.N"""
import sys;part=sys.argv.pop(1)
from final import *
SC['stress null, p~U(0,1), rho=0']=((1,1),0,0);SC['stress null, p~Beta(.3,2.7), rho=0']=((.3,2.7),0,0)
if part=='scen':
    for s in ('claude +30pp','codex +20pp','stress null, p~U(0,1), rho=0','stress null, p~Beta(.3,2.7), rho=0'):
        B,F,true=scen(s,N);R=full(B,F,flip_p);RS=full(B,F,sign_p);print('\n##',s,'true %.3f'%true)
        print(' F3 sign',oc(*fixed(B,F,3,sign_p),RS,true));print(' F3 flip',oc(*fixed(B,F,3,flip_p),R,true));print(' F2 flip',oc(*fixed(B,F,2,flip_p),R,true));print(' F1 flip',oc(*fixed(B,F,1,flip_p),R,true))
        for t in(None,1,2):print(' S13 t1=%s'%t,oc(*s13(B,F,t),R,true))
        print(' S13 symmetric t1=1',oc(*s13(B,F,1,sym=True),R,true),flush=True)
if part=='alloc':
    for D in(0,.2,.3):
        for I,r in((15,3),(22,2),(45,1)):
            B,F,t=model_n(N,I,*CL,.8,lift_for(D,CL[0]/sum(CL)) if D else 0);x=dec(3*F[:,:,:r].sum(2)-r*B.sum(2),flip_p,.05);print(f' diff {D:.1f} {I}x{r}: better={np.mean(x>0):.3f} worse={np.mean(x<0):.3f}',flush=True)
if part=='pool':
    for D,Is in((.1,(60,120)),(.2,(30,45,60)),(.3,(20,25,30))):
        for I in Is:
            B,F,t=model_n(N//3,I,*CL,.8,lift_for(D,CL[0]/sum(CL)));print(f' diff {D:.1f} n={I} 3 reps power={np.mean(full(B,F,flip_p)>0):.2f}; 2 reps {np.mean(fixed_n(B,F,2)>0):.2f}' if 0 else f' diff {D:.1f} n={I} 3 reps power={np.mean(full(B,F,flip_p)>0):.2f}',flush=True)
