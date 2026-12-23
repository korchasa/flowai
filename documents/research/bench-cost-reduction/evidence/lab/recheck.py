"""Independent recheck of headline numbers (written by the main session, not by the method authors)."""
import ledger,cells,collections,itertools,statistics as st,datetime as D
from phases import role
S=[s for s in ledger.load() if s['run'] in('pool2-claude-sonnet-baseline','pool2-claude-sonnet-flowai')]
T=sum(s['cost'] for s in S);print('campaign %.2f'%T)
ts=lambda x:D.datetime.fromisoformat(x.replace('Z','+00:00')).timestamp()
# M01: 1h->5m; on a gap >300s everything above the shared 24.6k prefix is rewritten
save=collections.Counter()
for s in S:
    for f,cs in s['files']:
        r=role(f)
        if r=='subagent':continue
        for i,c in enumerate(cs):
            save[(s['arm'],r)]+=c['w1']*(4-2.5)/1e6
            if i and ts(c['ts'])-ts(cs[i-1]['ts'])>300: save[(s['arm'],r)]-=max(0,c['r']-24625)*(2.5-.1)/1e6
print('M01',{k:round(v,2) for k,v in save.items()},'total %.2f'%sum(save.values()))
# M07 step 1 : emulator without cache
e=sum(c['w1']*(4-2)/1e6 for s in S for f,cs in s['files'] if role(f)=='emulator' for c in cs)
print('M07 nocache %.2f'%e,'emulator reads',sum(c['r'] for s in S for f,cs in s['files'] if role(f)=='emulator' for c in cs))
R=cells.rows();cl=[k for k in R if k.startswith('claude')];co=[k for k in R if k.startswith('codex')]
def res(cell,ids):return {i:[int(bool(R[cell].get((r,i),{}).get('resolved'))) for r in(1,2,3)] for i in ids}
ids=sorted({i for _,i in R[cl[0]]});cost=collections.defaultdict(dict)
for s in S:cost[s['arm']][(s['rep'],s['inst'])]=s['cost']
b,f=res(cl[0],ids),res(cl[1],ids)
# M12 classes
klass={i:('dead' if sum(b[i]+f[i])==0 else 'sat' if sum(b[i]+f[i])==6 else 'info') for i in ids}
share=collections.Counter()
for a in cost:
    for (r,i),c in cost[a].items():share[klass[i]]+=c
print('M12 shares',{k:(round(v,2),round(v/T*100,1)) for k,v in share.items()})
# escalating sentinel: cost if labels known and no surprise, averaged over which rep is the sentinel
kept=share['info']+ (share['dead']+share['sat'])/3
print('M12 no-surprise cost %.2f saving %.2f (%.0f%%); nicegui kept informative: saving %.2f'%(kept,T-kept,(T-kept)/T*100,T-kept-sum(c for a in cost for (r,i),c in cost[a].items() if 'nicegui' in i)*2/3))
# M12 codex transfer between framework trees
A,B=[k for k in co if 'a6ef' in k][0],[k for k in co if 'f8e3' in k][0];cb=[k for k in co if 'baseline-none-gpt-5-6-terra' in k][0]
for lab,test in((A,B),(B,A)):
    L,X,Y=res(lab,ids),res(cb,ids),res(test,ids);d=[]
    for r in range(3):
        t=0
        for i in ids:
            z=sum(X[i]+L[i]);fr=3*Y[i][r] if z==0 else sum(Y[i])
            if z==0 and Y[i][r]:fr=sum(Y[i])
            t+=fr-sum(X[i])
        d.append(t)
    print('M12 codex replay label',lab[13:19],'->',test[13:19],'full',sum(map(sum,Y.values()))-sum(map(sum,X.values())),'sentinel by rep',d)
# M13 rule in real order
for name,x,y in(('claude',b,f),('codex a6',res(cb,ids),res(A,ids)),('codex f8',res(cb,ids),res(B,ids))):
    base=sum(map(sum,x.values()))/3;per=[sum(y[i][r] for i in ids) for r in range(3)]
    print('M13',name,'reps',per,'lead1 %.2f'%(per[0]-base),'-> stop after rep',1 if per[0]-base<=1 else 2)
    def p(k):
        d=[sum(y[i][:k])/k-sum(x[i])/3 for i in ids];o=abs(sum(d));nz=[v for v in d if v]
        n=sum(abs(sum(v*g for v,g in zip(nz,sg)))>=o-1e-9 for sg in itertools.product((1,-1),repeat=len(nz)));return n/2**len(nz)
    print('    sign-flip p after 2 reps %.3f, after 3 reps %.3f'%(p(2),p(3)))
print('M13 October rep3 flowai cost %.2f'%sum(c for (r,i),c in cost['flowai'].items() if r==3))
# M14
g=collections.defaultdict(list)
for s in S:
    if s['arm']=='flowai':g[bool(s['solved'])].append(s['cost'])
print('M14 medians',{k:(len(v),round(st.median(v),2)) for k,v in g.items()},'killed by $2.5 cap',sum(c>2.5 for c in g[True]))
