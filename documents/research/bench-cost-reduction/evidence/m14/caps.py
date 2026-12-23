"""Money after the final code patch, and what every cap level saves and kills. Main campaign = 45+45 sessions."""
import pickle,sys,collections,statistics as st
from replay import M
X=pickle.load(open(M+'tf.pkl','rb'));MAIN=[x for x in X if x['run'] in('pool2-claude-sonnet-baseline','pool2-claude-sonnet-flowai')]
for x in X:
    x['cost']=sum(c[1] for c in x['calls']);x['t0']=x['calls'][0][0]
    for k in('lines','touch'):
        t=x['tf'][k] if x['tf'] else None;x['after_'+k]=sum(c[1] for c in x['calls'] if c[0]>t) if t else 0
def f(v):return '$%.2f'%v
if __name__=='__main__':
    print('sum',f(sum(x['cost'] for x in MAIN)))
    for a in('baseline','flowai'):
        q=[x for x in MAIN if x['arm']==a]
        for nm,g in(('all',q),('solved',[x for x in q if x['solved']]),('unsolved',[x for x in q if not x['solved']])):
            c=sum(x['cost'] for x in g);print(a,nm,len(g),'cost',f(c),'median',f(st.median(x['cost'] for x in g)),'max',f(max(x['cost'] for x in g)),'after final code (est)',f(sum(x['after_lines'] for x in g)),'%.0f%%'%(100*sum(x['after_lines'] for x in g)/c),'(lower bound)',f(sum(x['after_touch'] for x in g)),'%.0f%%'%(100*sum(x['after_touch'] for x in g)/c))
        ph=collections.Counter();last=collections.Counter()
        for x in q:
            if not x['tf']:last['no code patch']+=1;continue
            t=x['tf']['lines']
            for c in x['calls']:
                if c[0]>t:ph[c[3]]+=c[1]
            last[[c[3] for c in x['calls'] if c[0]<=t and c[2]=='main'][-1]]+=1
        print(a,'tail by phase',{k:round(v,2) for k,v in ph.items()},'final code written in phase',dict(last))
    print('no code patch:',[(x['arm'],x['rep'],x['inst'],f(x['cost']),x['solved']) for x in MAIN if not x['tf']])
    print('\nCAP: arm | bound | saved | resolved bound: same code / code not final | unresolved bound: code not final')
    def capat(x,kind,v):
        c=0
        for i,k in enumerate(x['calls']):
            c+=k[1]
            if kind=='usd' and c>=v or kind=='calls' and i+1>=v or kind=='min' and k[0]-x['t0']>=v*60:
                return k[0],sum(q[1] for q in x['calls'][i+1:])
        return None,0
    for kind,vs in(('usd',(.25,.5,1,1.5,2,2.5,3,3.5,4,5)),('calls',(30,50,75,100,125,150)),('min',(10,15,20,25,30,35))):
        for v in vs:
            row=[]
            for a in('baseline','flowai'):
                q=[x for x in MAIN if x['arm']==a];b=0;sv=0;same=0;lost=0;un=0
                for x in q:
                    t,s=capat(x,kind,v)
                    if t is None or s==0:continue
                    b+=1;sv+=s;fin=x['tf'] and x['tf']['lines'] and x['tf']['lines']<=t
                    if x['solved']:same+=bool(fin);lost+=not fin
                    else:un+=not fin
                row.append(f'{a}: {b:2d} {f(sv):>7} {same:2d}/{lost:2d} {un:2d}')
            print(f'{kind} {v:>5} | '+' | '.join(row))
