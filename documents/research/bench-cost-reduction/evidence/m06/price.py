import sys,json,os,collections,statistics as st
sys.path.insert(0,'/private/tmp/claude-501/s/019009806038/scratchpad/lab')
from ledger import *
from phases import role
H=dict(inp=.1,w5=.125,w1=.2,r=.01,out=.5);H5={k:v*5 for k,v in H.items()}
S=[s for s in load() if s['run']=='pool2-claude-sonnet-flowai']
rows=[]
ver=collections.Counter()
for s in S:
    for f,cs in s['files']:
        if role(f)!='subagent' or not cs:continue
        for l in open(f):
            o=json.loads(l)
            if o.get('version'):ver[o['version']]+=1;break
        t=json.load(open(f[:-6]+'.meta.json'))['agentType']
        ctx=[c['inp']+c['r']+c['w1']+c['w5'] for c in cs]
        rows.append(dict(t=t,s=s,f=f,cs=cs,son=sum(map(cost,cs)),hai=sum(cost(c,H5 if x>1e5 else H) for c,x in zip(cs,ctx)),mx=max(ctx),n=len(cs),over=sum(x>1e5 for x in ctx),think=sum(c['think'] for c in cs)))
if __name__=='__main__':
    print(ver)
    for t in sorted({r['t'] for r in rows})+[None]:
        R=[r for r in rows if t in(None,r['t'])]
        calls=[r['n'] for r in R];K={k:sum(c[k] for r in R for c in r['cs']) for k in('inp','r','w5','w1','out','think')}
        print(t,len(R),'sessions',len({id(r['s']) for r in R}),'son $%.2f hai $%.2f'%(sum(r['son'] for r in R),sum(r['hai'] for r in R)),'calls',sum(calls),'med',st.median(calls),'max',max(calls),'ctx med',st.median(r['mx'] for r in R),'max',max(r['mx'] for r in R),'over100k calls',sum(r['over'] for r in R),'agents',sum(r['over']>0 for r in R),K)
    # sensitivity: calls multiplied, context scale
    for turn in(1,1.5,2,3,5):
        # k-times turns: context grows linearly; resample each agent as same start + growth*turn
        tot=0;ov=0
        for r in rows:
            cs=r['cs'];n=round(len(cs)*turn);base=cs[0]['inp']+cs[0]['r']+cs[0]['w5']+cs[0]['w1']
            last=cs[-1]['inp']+cs[-1]['r']+cs[-1]['w5']+cs[-1]['w1'];g=(last-base)/max(1,len(cs)-1);o=sum(c['out'] for c in cs)/len(cs);x=base
            for i in range(n):
                new=base-cs[0]['r'] if i==0 else g;old=x-new
                p=H5 if x>1e5 else H;ov+=x>1e5
                tot+=(new*p['w5']+old*p['r']+o*p['out'])/1e6;x+=g
        print('turn mult',turn,'haiku $%.2f'%tot,'over100k calls',ov)
