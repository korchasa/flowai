from first import *
import re
A=[s for s in S if s['run'] in('pool2-claude-sonnet-baseline','pool2-claude-sonnet-flowai')]
g=collections.defaultdict(dict)
for s in A:
    f,cs=mainf(s)[0];parts=[]
    for o in head(f):
        a=o.get('attachment')
        if a:parts.append((a['type'],json.dumps(a,sort_keys=True)))
        elif o['type']=='user':parts.append(('user',json.dumps(o['message']['content'])))
    g[(s['arm'],s['inst'])][s['rep']]=(parts,cs[0])
same_raw=same_norm=0;diff=collections.Counter();ex=[]
nrm=lambda t:re.sub(r'rep\d+-[0-9a-f]{8}','REP',t)
for k,v in g.items():
    for r in(2,3):
        a,b=v[1][0],v[r][0]
        same_raw+=a==b
        na=[(t,nrm(x)) for t,x in a];nb=[(t,nrm(x)) for t,x in b]
        if na==nb:same_norm+=1
        else:
            for (t,x),(u,y) in zip(na,nb):
                if x!=y:
                    diff[(k[0],t)]+=1
                    i=next((i for i in range(min(len(x),len(y))) if x[i]!=y[i]),min(len(x),len(y)));ex.append((k,r,t,x[max(0,i-80):i+100],y[max(0,i-20):i+100]))
            if len(na)!=len(nb):diff[(k[0],'len',tuple(t for t,_ in na)==tuple(t for t,_ in nb))]+=1
print('pairs',2*len(g),'identical raw',same_raw,'identical after rep-path normalisation',same_norm);print(diff)
for e in ex[:6]:print(e)
# memory use, schedulewakeup
for s in A:
    for f,cs in s['files']:
        for c in cs:
            for t,i in c['tools']:
                j=json.dumps(i)
                if 'bench-home' in j and '/memory' in j:print('MEM',s['arm'],s['inst'],s['rep'],t,j[:200])
                if t in('ScheduleWakeup','ToolSearch','SendMessage'):print(t,s['inst'],s['rep'],j[:260])
