"""Promotion-rule simulation. Truth per instance = Beta-smoothed recorded rates; screen = 15 inst x r reps x arms."""
import sys,random,statistics as st
sys.path.insert(0,'/private/tmp/claude-501/s/019009806038/scratchpad/m09')
import io,contextlib
with contextlib.redirect_stdout(io.StringIO()):
    from transfer import M,I,C,reps
rng=random.Random(5)
sm=lambda c,i:(sum(reps(c,i))+.5)/4          # Jeffreys mean of 3 reps
N=20000
draw=lambda ps,r:sum(rng.random()<p for p in ps for _ in range(r))
# 1. What the recorded pairs would have done under "promote if screen delta over N reps >= T"
print('observed totals /45: claude flowai-baseline 17-17=0; terra a6-tb 13-5=8; f8-tb 15-5=10')
# 2. Gate operating curve: candidate has true uplift d (mean resolve-rate points) on the screen model over the control
def shift(ps,d):
    """add uplift d on average, bounded, spread over instances with room"""
    q=ps[:]
    for _ in range(200):
        gap=d-(st.mean(q)-st.mean(ps))
        if abs(gap)<1e-4:break
        room=[i for i in range(len(q)) if (q[i]<.98 if gap>0 else q[i]>.02)]
        for i in room:q[i]=min(.99,max(.01,q[i]+gap*len(q)/len(room)))
    return q
for base,nm in(('cf','headroom like claude flowai'),('f8','like terra flowai')):
    ps=[sm(base,i) for i in I]
    for r in(1,3):
        out=[]
        for d in(-.10,-.05,0,.05,.10,.15,.20):
            q=shift(ps,d);x=[draw(q,r)-draw(ps,r) for _ in range(N//4)]
            out.append((d,x))
        sd=st.pstdev(out[2][1])
        print('\n%s, %d rep(s) x15 per arm; sd of delta under null %.2f solves'%(nm,r,sd))
        for T in((-2,-1,0,1,2) if r==1 else(-4,-2,0,1,2,4)):
            print('  promote if delta >= %+d : '%T+' '.join('d=%+.2f P=%.2f'%(d,sum(v>=T for v in x)/len(x)) for d,x in out))
# 3. False reject under imperfect transfer: Sonnet-true uplift D, Haiku-true uplift = rho*D + noise (sd tau), both sd tau across versions
print('\nEnd-to-end: version effects across versions ~ N(0,tau) on both models, correlation rho; screen 3 reps/arm (45v45)')
for tau in(.05,.10):
    for rho in(0,.3,.6,.9):
        good=rej=bad=rejb=0
        ps=[sm('cf',i) for i in I];se=st.pstdev([draw(ps,3)-draw(ps,3) for _ in range(3000)])/45
        for _ in range(60000):
            a=rng.gauss(0,1);b=rho*a+(1-rho*rho)**.5*rng.gauss(0,1)
            son=a*tau;scr=b*tau+rng.gauss(0,se)
            pro=scr>=0
            if son>=.05:good+=1;rej+=not pro
            if son<=0:bad+=1;rejb+=not pro
        print('  tau %.2f rho %.1f: false-reject of versions truly >=+5pp on Sonnet %.2f; correct reject of <=0 %.2f; P(promote) ~%.2f'%(tau,rho,rej/good,rejb/bad,1-(rej+rejb)/(good+bad)))
