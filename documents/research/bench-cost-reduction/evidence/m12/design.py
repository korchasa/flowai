import sys;sys.path.insert(0,'../lab')
import io,contextlib,random,math,itertools as it,statistics as st
with contextlib.redirect_stdout(io.StringIO()):
    from analyse import *
random.seed(12)
n9=lambda a:[i for i in I if lab(CB,CF,RE,RE,i)!='info']
non=n9(0);info=[i for i in I if i not in non]
c=lambda a,i:sum(cost[a,r,i] for r in RE)/3
def lb(a,b):return math.lgamma(a)+math.lgamma(b)-math.lgamma(a+b)
def fit(cn):
    best=None
    for a in [x/20 for x in range(1,61)]:
        for b in [x/20 for x in range(1,61)]:
            l=sum(lb(a+k,b+n-k)-lb(a,b) for k,n in cn)
            if best is None or l>best[0]:best=(l,a,b)
    return best
cn=[(sum(v(m,r,i) for r in RE),3) for m in(CB,CF) for i in I]
_,a,b=fit(cn);print('claude beta prior a=%.2f b=%.2f mean %.2f; E[p|0/3]=%.3f E[p|3/3]=%.3f'%(a,b,a/(a+b),a/(a+b+3),(a+3)/(a+b+3)))
cn=[(sum(v(m,r,i) for r in RE),3) for m in(XB,XA,XF) for i in I];_,xa,xb=fit(cn)
print('codex beta prior a=%.2f b=%.2f; E[p|0/3]=%.3f E[p|0/6]=%.3f'%(xa,xb,xa/(xa+xb+3),xa/(xa+xb+6)))
K={(m,i):sum(v(x,r,i) for r in RE) for m,x in(('b',CB),('f',CF)) for i in I}
def cst(alloc,arms='bf'):return sum(c(m,i)*alloc[i] for m in arms for i in I)
D={'full 15x3':{i:3 for i in I},'sentinel 1 rep':{i:3 if i in info else 1 for i in I},'drop':{i:3 if i in info else 0 for i in I},
 'sentinel + info x6':{i:6 if i in info else 1 for i in I},'uniform 15x2':{i:2 for i in I},'uniform 15x1':{i:1 for i in I}}
def binom(n,p):return sum(random.random()<p for _ in range(n))
M=20000
print('\nF future campaign, p drawn from the posterior; error of the 15-instance mean rate difference, in points')
for shift,name in((0,'same framework'),(1.0,'framework +1.0 logit on every instance'),('wake','framework wakes 2 dead instances to p=0.6')):
  print(name)
  E={k:[] for k in D};det={k:0 for k in D}
  for _ in range(M):
    P={}
    for (m,i),k in K.items():
        p=random.betavariate(a+k,b+3-k)
        if m=='f':
            if shift=='wake':pass
            elif shift:p=min(max(p,1e-6),1-1e-6);p=1/(1+math.exp(-(math.log(p/(1-p))+shift)))
        P[m,i]=p
    if shift=='wake':
        for i in random.sample([i for i in I if lab(CB,CF,RE,RE,i)=='dead'],2):P['f',i]=.6
    tr=sum(P['f',i]-P['b',i] for i in I)/15
    for k,al in D.items():
        e=sum((binom(al[i],P['f',i])-binom(al[i],P['b',i]))/al[i] for i in I if al[i])/15
        E[k].append(e-tr)
        det[k]+=e>0
  for k,al in D.items():
    print('  %-20s cost $%.1f (flowai only $%.1f) bias %+.1f sd %.1f rmse %.1f  P(delta>0) %.2f'%(k,cst(al),cst(al,'f'),100*st.mean(E[k]),100*st.pstdev(E[k]),100*math.sqrt(st.mean(x*x for x in E[k])),det[k]/M))
print('\nG sentinel estimator on real cells (labels from another cell, 1 random rep on dead/sat), delta in solves of 45')
def sent(L,tb,tf,name):
    full=sum(v(tf,r,i)-v(tb,r,i) for r in RE for i in I);x=[]
    for _ in range(M):
        x.append(sum((v(tf,r,i)-v(tb,r,i)) for r in RE for i in I if L[i]=='info')+sum(3*(v(tf,random.choice(RE),i)-v(tb,random.choice(RE),i)) for i in I if L[i]!='info'))
    x.sort();print(name,'full %+d drop %+d sentinel mean %+.2f sd %.2f p5..p95 %+d..%+d'%(full,sum(v(tf,r,i)-v(tb,r,i) for r in RE for i in I if L[i]=='info'),st.mean(x),st.pstdev(x),x[M//20],x[-M//20]))
sent({i:lab(XB,XA,RE,RE,i) for i in I},XB,XF,'good labels codex a6->f8')
sent({i:lab(XB,XF,RE,RE,i) for i in I},XB,XA,'good labels codex f8->a6')
sent({i:lab(CB,CF,RE,RE,i) for i in I},XB,XF,'wrong labels claude->codex f8')
sent({i:lab(XB,XA,RE,RE,i) for i in I},CB,CF,'wrong labels codex->claude')
print('\nH savings vs $118.61')
for k,al in D.items():print(k,'$%.2f %.1f%%'%(T-cst(al),100*(T-cst(al))/T))
lo=[];
for tr in it.combinations(RE,2):
    ii=[i for i in I if lab(CB,CF,tr,tr,i)!='info'];s=2/3*sum(cost[m,r,i] for m in 'bf' for r in RE for i in ii);ds=2/3*sum(cost[m,r,i] for m in 'bf' for r in RE for i in ii if lab(CB,CF,tr,tr,i)=='dead')
    lo.append((tr,round(s,2),round(ds,2)))
print('sentinel saving with labels from 2 reps (all, dead only)',lo,'dead only full labels %.2f'%(2/3*sum(cost[m,r,i] for m in 'bf' for r in RE for i in I if lab(CB,CF,RE,RE,i)=='dead')))
wall=lambda ii:sum(s['wall'] for s in S if s['run'] in('pool2-claude-sonnet-baseline','pool2-claude-sonnet-flowai') and s['inst'] in ii)/6e4
print('session minutes total %.0f non-info %.0f'%(wall(I),wall(non)))
to={i:sum(s['wall']>=2.39e6 for s in S if s['run']=='pool2-claude-sonnet-flowai' and s['inst']==i) for i in I};print('budget hits in non-info',sum(to[i] for i in non),'of',sum(to.values()))
print('held-out dead by arm (2-rep labels):')
for nm,x,y in(('claude',CB,CF),('a6',XB,XA),('f8',XB,XF)):
    db=[];df=[]
    for tr in it.combinations(RE,2):
        t=({1,2,3}-set(tr)).pop()
        for i in I:
            if lab(x,y,tr,tr,i)=='dead':db.append(v(x,t,i));df.append(v(y,t,i))
    print(nm,'baseline %d/%d flowai %d/%d'%(sum(db),len(db),sum(df),len(df)))
print('record cost: labels from the main Claude pair;',{t:round(sum(s['cost'] for s in S if s['run'].endswith('-'+t) and s['inst'] in non),2) for t in('record','record2')})
