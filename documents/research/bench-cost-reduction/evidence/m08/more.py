import io,contextlib
with contextlib.redirect_stdout(io.StringIO()):
    from analyze import *
for mov in('env','session'):
    scen('MEDIUM mild think-30 vis-5 calls-5',.7,.95,.05,mov)
    scen('MEDIUM mid think-50 vis-10 calls-15',.5,.9,.15,mov)
    scen('MEDIUM strong think-70 vis-15 calls-30',.3,.85,.30,mov)
# baseline arm by published ratios
for n,i in(('low',0),('medium',1)):print('baseline agent $10.13 by published ratio',n,[round(10.13*(1-p[i]/p[2]),2) for p in pub.values()])
print('ceiling: published ratio on every high call $107.10',{n:[round(107.10*(1-p[i]/p[2]),1) for p in pub.values()] for n,i in(('low',0),('medium',1))})
# equal-budget power: saving buys reps
def pw(ratio,cost,shiftf=1):
    d=shift(ratio) if ratio<1 else 0;r=3/cost
    pb=[ex(lg(p)+d) for p in p0];pf=[ex(lg(p)+d+shiftf) for p in p0]
    e=(sum(pf)-sum(pb))/15;se=math.sqrt(sum(p*(1-p)/r for p in pb)+sum(p*(1-p)/r for p in pf))/15
    return round(100*e,1),round(100*se,1),round(100*(1-.5*(1+math.erf((1.96-e/se)/math.sqrt(2)))))
print('effect pp, SE, power at equal money: high',pw(1,1))
for q in(.749,.593,.465):print(' low ratio',q,'cost x0.61:',pw(q,.61),' cost x0.85:',pw(q,.85))
for q in(.82,.74,.67):print(' medium ratio',q,'cost x0.78:',pw(q,.78))
# hits of floor: instances that can still differ
for q in(1,.749,.593,.465):
    d=shift(q) if q<1 else 0;print(q,'instances with 0.1<p<0.9:',sum(.1<ex(lg(p)+d)<.9 for p in p0))
# verdict table
print({i:sum(x) for i,x in P_.items()})
# probe sizing: ratio CI for paired 4-instance x1 / x2
sd=.19
for n in(4,6,8,12):print('n per side',n,'95%% CI factor on cost ratio x/÷ %.2f'%math.exp(1.96*sd*math.sqrt(2/n)))
c=collections.defaultdict(lambda:collections.defaultdict(list))
for s in C:c[s['inst']][s['arm']].append((s['cost'],s['wall']/6e4))
for i,v in sorted(c.items()):print(i,sum(P_[i]),{a:(round(st.mean(x[0] for x in y),2),round(st.mean(x[1] for x in y),1)) for a,y in v.items()})
