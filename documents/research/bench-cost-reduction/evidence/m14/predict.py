"""Early predictor of failure vs plain cap, flowai sessions, leave-one-instance-out. 69 sessions (45 main + 24 record), main 45 reported separately."""
import pickle,numpy as np,collections,re
from replay import M,MUT
import caps
X=caps.X;F=[x for x in X if x['arm']=='flowai'];base=collections.defaultdict(list)
for x in caps.MAIN:
    if x['arm']=='baseline':base[x['inst']].append(x['solved'])
def auc(y,s):
    p=[a for a,b in zip(s,y) if b];n=[a for a,b in zip(s,y) if not b];return np.mean([(a>b)+.5*(a==b) for a in p for b in n])
def feat(x,t):
    cs=[c for c in x['calls'] if c[0]<=t];ev=[e for e in x['ev'] if e[0]<=t]
    return [sum(c[1] for c in cs),len(cs),(t-x['t0'])/60,sum(c[5] for c in cs)/1e3,sum(c[2]=='subagent' for c in cs),sum(e[1]=='edit' for e in ev),sum(e[1]!='edit' and bool(MUT.search(e[2])) for e in ev),sum(e[1]!='edit' and bool(re.search(r'pytest|unittest',e[2])) for e in ev),sum(c[3]=='plan' for c in cs)]
N=['cost','calls','minutes','out_k','subagent_calls','edits','mutating_bash','test_runs','plan_calls']
def atusd(x,v):
    c=0
    for k in x['calls']:
        c+=k[1]
        if c>=v:return k[0]
    return None
def atplan(x):
    t=[c[0] for c in x['calls'] if c[2]=='main' and c[3]=='implement'];return min(t)-.001 if t else None
def ridge(A,y,l=3.0,it=50):
    w=np.zeros(A.shape[1])
    for _ in range(it):
        p=1/(1+np.exp(-A@w));R=l*np.eye(len(w));R[0,0]=0
        w+=np.linalg.solve(A.T@(A*(p*(1-p))[:,None])+R,A.T@(y-p)-R@w)
    return w
def fit(Q,tr,te,A,y):
    mu,sd=A[tr].mean(0),A[tr].std(0)+1e-9;Z=np.c_[np.ones(len(A)),(A-mu)/sd];w=ridge(Z[tr],y[tr].astype(float));return Z@w
def spent(x,t):return sum(c[1] for c in x['calls'] if c[0]>t)
def fin(x,t):return bool(x['tf'] and x['tf']['lines'] and x['tf']['lines']<=t)
if __name__=='__main__':
    for lab,cut in(('end of plan',atplan),('$1 spent',lambda x:atusd(x,1.)),('$1.5 spent',lambda x:atusd(x,1.5)),('$2 spent',lambda x:atusd(x,2.))):
        for pool,Q0 in(('45',[x for x in F if x['run']=='pool2-claude-sonnet-flowai']),('69',F)):
            Q=[(x,cut(x)) for x in Q0];Q=[q for q in Q if q[1]];A=np.array([feat(*q) for q in Q]);y=np.array([not x['solved'] for x,_ in Q]);g=np.array([x['inst'] for x,_ in Q])
            s=np.zeros(len(Q));st_=np.zeros(len(Q),bool)
            for i in sorted(set(g)):
                tr=np.where(g!=i)[0];te=np.where(g==i)[0]
                if len(set(y[tr]))<2:continue
                z=fit(Q,tr,te,A,y);s[te]=z[te]
                th=z[tr][~y[tr]].max()      # zero resolved kills on the training instances
                st_[te]=z[te]>th
            sv=sum(spent(*q) for q,k in zip(Q,st_) if k);kill=sum((not b) for b,k in zip(y,st_) if k)
            u=' '.join(f'{n} {auc(y,A[:,j]):.2f}' for j,n in enumerate(N))
            print(f'{lab:12s} n{len(Q)} LOIO AUC {auc(y,s):.2f} | zero-kill-on-train policy: stopped {st_.sum()} saved ${sv:.2f} resolved stopped {kill} | in-sample single-feature AUC: {u}')
    Q=[x for x in F if x['run']=='pool2-claude-sonnet-flowai'];y=np.array([not x['solved'] for x in Q])
    print('final cost AUC',round(auc(y,[x['cost'] for x in Q]),2),'| baseline failures of the same instance AUC',round(auc(y,[-sum(base[x['inst']]) for x in Q]),2))
    print('plain cap, LOIO, threshold = max cost of a resolved training session')
    for pool,Q in(('45',Q),('69',F)):
        sv=k=n=0
        for i in sorted({x['inst'] for x in Q}):
            th=max(x['cost'] for x in Q if x['inst']!=i and x['solved'])
            for x in Q:
                if x['inst']==i and x['cost']>th:
                    t=atusd(x,th);n+=1;sv+=spent(x,t);k+=x['solved']
        print(' ',pool,'stopped',n,'saved $%.2f'%sv,'resolved stopped',k)
    print('  plain cap, LOIO, threshold = max cost AT WHICH a resolved training session had its final code')
    for pool,Q in(('45',[x for x in F if x['run']=='pool2-claude-sonnet-flowai']),('69',F)):
        for x in Q:x['cf']=x['cost']-x['after_lines'] if x['tf'] else x['cost']
        sv=k=n=u=0
        for i in sorted({x['inst'] for x in Q}):
            th=max(x['cf'] for x in Q if x['inst']!=i and x['solved'])
            for x in Q:
                if x['inst']==i and x['cost']>th:
                    t=atusd(x,th);n+=1;sv+=spent(x,t);k+=x['solved'] and not fin(x,t);u+=(not x['solved']) and not fin(x,t)
        print(' ',pool,'stopped',n,'saved $%.2f'%sv,'resolved with unfinished code',k,'unresolved with unfinished code',u,'thresholds',sorted({round(max(x['cf'] for x in Q if x['inst']!=i and x['solved']),2) for i in {x['inst'] for x in Q}}))
    print('stall stop: spend since the last write to code >= k, after the first write')
    from tfinal import W;from replay import is_code
    Q=[x for x in F if x['run']=='pool2-claude-sonnet-flowai']
    for k_ in(.3,.5,.75,1,1.25,1.5,2):
        sv=n=l=u=same=0
        for x in Q:
            w=sorted(e[0] for e in x['ev'] if (e[1]=='edit' and is_code(e[2])) or (e[1]!='edit' and W.search(e[2]) and any(p.split('/')[-1] in e[2] for p in (x['fin'] or {}))))
            if not w:continue
            acc=0;j=0;t=None
            for c in x['calls']:
                if c[0]<w[0]:continue
                while j<len(w) and w[j]<=c[0]:j+=1;acc=0
                acc+=c[1]
                if acc>=k_:t=c[0];break
            if t is None:continue
            s=spent(x,t)
            if s==0:continue
            n+=1;sv+=s;f=fin(x,t);l+=x['solved'] and not f;same+=x['solved'] and f;u+=(not x['solved']) and not f
        print(f'  k ${k_}: stopped {n} saved ${sv:.2f} resolved same code {same} resolved unfinished {l} unresolved unfinished {u}')
