"""Mixed variants, break-even, and shared-prefix sensitivity."""
from sim import *
inst=sorted({s['inst'] for s in C})
def d(s,**k):
    t=total([s],roles=('main',),**k);return t[0]-t[1]
FL=[s for s in C if s['arm']=='flowai'];BA=[s for s in C if s['arm']=='baseline']
sh=lambda x:f'${x:.2f} ({100*x/118.61:.1f}%)'
print('per instance flowai main saving by rep');neg=set()
for i in inst:
    v=[d(s) for s in sorted(FL,key=lambda s:s['rep']) if s['inst']==i];print(f'  {i[:32]:34s}',[round(x,2) for x in v],'sum %.2f'%sum(v))
    if sum(v)<0:neg.add(i)
print('instances where 5m loses overall:',neg)
emu=total(C,roles=('emulator',));E=emu[0]-emu[1]
b=sum(map(d,BA));f=sum(map(d,FL))
print('V1 all 5m (main+emulator)',sh(b+f+E));print('V2 baseline arm only',sh(b));print('V3 flowai only',sh(f))
print('V4 per-instance, chosen in sample',sh(b+E+sum(d(s) for s in FL if s['inst'] not in neg)))
cv=0
for s in FL:
    o=sum(d(x) for x in FL if x['inst']==s['inst'] and x['rep']!=s['rep'])
    if o>=0:cv+=d(s)
print('V4 per-instance, leave-one-rep-out',sh(b+E+cv))
print('V5 oracle per session',sh(b+E+sum(max(0,d(s)) for s in FL)))
# emulator: one call per thread -> no cache at all
n=[len(T) for s in C for r,_,T in s['T'] if r=='emulator'];print('emulator threads',len(n),'calls',sum(n),'5m saves',sh(E))
nc=sum((c['w1']+c['w5'])*(4-2)/1e6 for s in C for r,_,T in s['T'] if r=='emulator' for c in T);print('emulator with DISABLE_PROMPT_CACHING saves',sh(nc))
# subagents at 5m already; what would 1h cost
print('main writes per flowai session: mean %.0fk'%(st.mean(sum(c['w1'] for c in T)/1e3 for s in FL for r,_,T in s['T'] if r=='main')))
W=[];X=[]
for s in FL:
    for r,_,T in s['T']:
        if r!='main':continue
        W.append(sum(c['w1'] for c in T));X+= [x[3] for x in sim(T) if x[2]]
print('mean rewritten per miss %.0fk -> $%.3f; write discount per session $%.3f; break-even %.2f misses/session; observed %.2f'%(st.mean(X)/1e3,st.mean(X)*2.4e-6,st.mean(W)*1.5e-6,st.mean(W)*1.5/(st.mean(X)*2.4),len(X)/45))
# shared prefix: how often would it be cold on the first call of a session?
allT=sorted((c['start'],i==0) for s in C for r,_,T in s['T'] if r=='main' for i,c in enumerate(T))
cold=sum(1 for a,b in zip([(0,0)]+allT,allT) if b[1] and b[0]-a[0]>=300)
fs=[t for t,x in allT if x];cold2=1+sum(b-a>=300 for a,b in zip(fs,fs[1:]))
u=G*2.4e-6;print('first-call prefix cold: kept warm by any main call -> %d ($%.2f); only by session starts -> %d ($%.2f); never shared -> 90 ($%.2f)'%(cold,cold*u,cold2,cold2*u,90*u))
w=total(C,base=0);print('worst case all combined',sh(w[0]-w[1]-90*u),'| prefix private to the campaign',sh(w[0]-w[1]-cold2*u))
# gaps by phase
gp=collections.Counter()
for s in FL:
    for r,f_,T in s['T']:
        if r!='main':continue
        pm=phase_map(f_)
        for c,x in zip(T,sim(T)):
            if x[2]:gp[(pm.get(c['id']),c['kind'])]+=1
print('misses by phase/cause',dict(gp),'sessions with a miss',sum(any(x[2] for r,_,T in s['T'] if r=='main' for x in sim(T)) for s in FL))
# user-turn gaps
ug=[x[4] for s in C for r,_,T in s['T'] if r=='main' for c,x in zip(T,sim(T)) if x[4] and c['kind']=='user'];print('gaps before user turns: n',len(ug),'max %.0f s'%max(ug),'over 300:',sum(g>=300 for g in ug))
