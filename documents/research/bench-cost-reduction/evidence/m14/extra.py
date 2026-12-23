import numpy as np,collections,statistics as st
import caps;from predict import *
X=caps.X;FM=[x for x in caps.MAIN if x['arm']=='flowai'];rng=np.random.default_rng(0)
print('--- permutation null of LOIO AUC (instance blocks of labels shuffled), end of plan, 45')
Q=[(x,atplan(x)) for x in FM];Q=[q for q in Q if q[1]];A=np.array([feat(*q) for q in Q]);g=np.array([x['inst'] for x,_ in Q]);y=np.array([not x['solved'] for x,_ in Q]);I=sorted(set(g))
def loio(y):
    s=np.zeros(len(y))
    for i in I:
        tr=np.where(g!=i)[0];te=np.where(g==i)[0];s[te]=fit(None,tr,te,A,y)[te]
    return auc(y,s)
obs=loio(y);null=[]
for _ in range(300):
    p=dict(zip(I,rng.permutation(I)));c=collections.defaultdict(list)
    for a,b in zip(g,y):c[a].append(b)
    cnt=collections.Counter();yy=[]
    for a in g:
        v=c[p[a]];yy.append(v[cnt[a]%len(v)]);cnt[a]+=1
    yy=np.array(yy)
    if 3<yy.sum()<len(yy)-3:null.append(loio(yy))
print('observed %.2f null median %.2f 5-95%% %.2f-%.2f p(null>=obs) %.2f'%(obs,np.median(null),*np.percentile(null,[5,95]),np.mean(np.array(null)>=obs)))
print('--- 40-min hits: wall>=39.5 min');h=[x for x in FM if x['wall']>=39.5*6e4];print(len(h),'solved',sum(x['solved'] for x in h),'cost $%.2f'%sum(x['cost'] for x in h),[round(x['cost'],2) for x in h])
print('baseline wall max min',round(max(x['wall'] for x in caps.MAIN if x['arm']=='baseline')/6e4,1))
print('--- cap effect on delta. worst = resolved with unfinished code counts as lost; paired instance bootstrap')
B=[x for x in caps.MAIN if x['arm']=='baseline'];ins=sorted({x['inst'] for x in FM})
def res(x,v):
    t=atusd(x,v)
    return x['solved'] and (t is None or fin(x,t) or x['cost']<=v)
def delta(v,ii):return sum(sum(res(x,v) for x in FM if x['inst']==i)-sum(res(x,v) for x in B if x['inst']==i) for i in ii)/(3*len(ii))*100
for v in(99,4,3.5,3,2.5,2,1.5,1):
    d={i:delta(v,[i]) for i in ins};bs=[np.mean([d[i] for i in rng.choice(ins,len(ins))]) for _ in range(4000)]
    print(f'cap ${v}: flowai {sum(res(x,v) for x in FM)}/45 baseline {sum(res(x,v) for x in B)}/45 delta {delta(v,ins):+.1f}pp 95% {np.percentile(bs,2.5):+.1f}..{np.percentile(bs,97.5):+.1f}')
print('--- test-retest: same framework tree');P={r:[x for x in X if x['run'].endswith(r)] for r in('flowai-record','flowai-record2')}
for v in(99,3,2.5,2,1.5):
    print(f'cap ${v}',{r:(f"{sum(x['cost']>v for x in q)}/12 bound",f"resolved {sum(res(x,v) for x in q)}",'saved $%.2f'%sum(spent(x,atusd(x,v)) for x in q if atusd(x,v))) for r,q in P.items()})
for i in sorted({x['inst'] for x in P['flowai-record']}):print('  ',i[:22],{r:[(round(x['cost'],2),int(x['solved'])) for x in sorted(q,key=lambda x:x['rep']) if x['inst']==i] for r,q in P.items()})
c=[x['cost'] for x in FM];w=collections.defaultdict(list)
for x in FM:w[x['inst']].append(x['cost'])
print('cost sd total %.2f within-instance %.2f'%(st.pstdev(c),np.sqrt(np.mean([np.var(v,ddof=1) for v in w.values()]))),'max over 69',round(max(x['cost'] for x in X),2))
print('--- risk of capping in a temporary state: sessions with writes to the patched files after the code was final')
n=[x for x in FM if x['tf'] and x['tf']['touch'] and x['tf']['touch']-x['tf']['lines']>5];print(len(n),'of',sum(bool(x['tf']) for x in FM))
print('--- code first complete, $ and share, resolved');
z=[(x['cost']-x['after_lines'],x['cost']) for x in FM if x['solved']];print('median $%.2f max $%.2f'%(st.median(a for a,_ in z),max(a for a,_ in z)),sorted(round(a,2) for a,_ in z))
print('--- stall rule LOIO')
from tfinal import W;from replay import is_code
def stall(x):
    w=sorted(e[0] for e in x['ev'] if (e[1]=='edit' and is_code(e[2])) or (e[1]!='edit' and W.search(e[2]) and any(p.split('/')[-1] in e[2] for p in (x['fin'] or {}))));r=[];acc=0;j=0
    if not w:return []
    for c in x['calls']:
        if c[0]<w[0]:continue
        while j<len(w) and w[j]<=c[0]:j+=1;acc=0
        acc+=c[1];r.append((acc,c[0]))
    return r
G={id(x):stall(x) for x in FM};sv=n=l=u=0
for i in ins:
    th=max(max((a for a,t in G[id(x)] if x['tf'] and t<=x['tf']['lines']),default=0) for x in FM if x['inst']!=i and x['solved'])
    for x in FM:
        if x['inst']!=i:continue
        t=next((t for a,t in G[id(x)] if a>th),None)
        if t:n+=1;sv+=spent(x,t);l+=x['solved'] and not fin(x,t);u+=(not x['solved']) and not fin(x,t)
print('stopped',n,'saved $%.2f'%sv,'resolved unfinished',l,'unresolved unfinished',u,'threshold(last fold) %.2f'%th)
