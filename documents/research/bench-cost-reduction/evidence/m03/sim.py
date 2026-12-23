"""Price of every tool result (write + all later re-reads until compaction) and simulation of caps."""
from results import *
from dist import kind
TPC=.385
Pr=lambda c:c['inp']+c['r']+c['w1']+c['w5']
wp=lambda c:4 if c['w1']>=c['w5'] and c['w1'] else 2.5
def priced():
    out=[]
    for s,f,r,ev in sessions():
        calls=[(i,e[1]) for i,e in enumerate(ev) if e[0]=='call']
        for i,(k,e) in enumerate(ev):
            if k!='res':continue
            later=[c for j,c in calls if j>i]
            if not later:e.update(w=0,rr=0,n=0);out.append((s,f,r,ev,i,e));continue
            prev=[c for j,c in calls if j<i][-1];pos=Pr(prev)   # prefix length before this result
            w=wp(later[0]);rr=0;n=0;cur=Pr(later[0])
            for c in later[1:]:
                if Pr(c)<cur*.75:break                     # compaction: result gone
                rr+=.1 if c['r']>=pos else wp(c);n+=1;cur=Pr(c)
            e.update(w=w,rr=rr,n=n,ctx=Pr(later[0]));out.append((s,f,r,ev,i,e))
    return out
if __name__=='__main__':
    R=priced();T=collections.defaultdict(lambda:[0,0,0,0])
    for s,f,r,ev,i,e in R:
        t=e['chars']*TPC
        for k in((s['arm'],r,e['tool']),('ALL','','')):
            x=T[k];x[0]+=1;x[1]+=t;x[2]+=t*e['w']/1e6;x[3]+=t*e['rr']/1e6
    for k,v in sorted(T.items(),key=lambda z:-z[1][2])[:12]:print(k,'n',v[0],'Mtok %.2f write $%.2f reread $%.2f'%(v[1]/1e6,v[2],v[3]))
    n=[e['n'] for *_,e in R];print('later calls per result: mean',sum(n)/len(n),'median',sorted(n)[len(n)//2])
