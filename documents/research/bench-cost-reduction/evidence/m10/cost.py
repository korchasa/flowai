"""Exact cost of the review turn: main calls + subagents started in it; emulator call that hands it over is kept."""
import sys,json,collections,statistics as st
sys.path.insert(0,'/private/tmp/claude-501/s/019009806038/scratchpad/lab')
from ledger import *; from phases import *
import datetime as D
T=lambda x:D.datetime.fromisoformat(x.replace('Z','+00:00')).timestamp()
CH={('flowai',3,'anyio-1134'),('flowai',1,'smolvm-172'),('flowai',3,'smolvm-172'),('flowai',1,'pygraphistry-1277'),('flowai',1,'hermes-webui-1818'),('flowai',2,'hermes-webui-1818'),('flowai',1,'pdm-3759'),('flowai',2,'schemathesis-3778'),('flowai',2,'virtualizarr-979'),('flowai',3,'virtualizarr-979')}
S=load();A=collections.defaultdict(lambda:collections.Counter());per=[];C=collections.Counter()
for s in S:
    if s['arm']!='flowai':
        if s['run']=='pool2-claude-sonnet-baseline':A['baseline']['total']+=s['cost']
        continue
    run=s['run'][20:];a=A[run];a['total']+=s['cost'];a['n']+=1
    main=[(f,c) for f,c in s['files'] if role(f)=='main'];t0=None;m=0;t1=None
    for f,cs in main:
        pm=phase_map(f)
        for c in cs:
            if 'review' in pm.get(c['id'],''):
                t0=t0 or T(c['ts']);t1=T(c['ts']);m+=cost(c);a['calls']+=1
                for k,p in(('inp',2),('r',.1),('w1',4),('w5',2.5),('out',10)):a['tok_'+k]+=c[k]*p/1e6
    sub=0;ns=0
    for f,cs in s['files']:
        if role(f)=='subagent' and cs and t0 and T(cs[0]['ts'])>=t0:sub+=sum(map(cost,cs));ns+=1
    a['main']+=m;a['sub']+=sub;a['nsub']+=ns
    if t0:
        a['reviewed']+=1;a['min']+=(t1-t0)/60;per.append((run,m+sub))
        if run=='flowai':
            k='changed' if (run,s['rep'],s['inst'].split('__')[1]) in CH else 'unchanged';C[k]+=m+sub;C['n_'+k]+=1
for k,v in A.items():print(k,{x:round(y,2) for x,y in v.items()})
x=[c for r,c in per if r=='flowai'];print('per reviewed session',len(x),'mean',round(st.mean(x),3),'median',round(st.median(x),3),'min/max',round(min(x),2),round(max(x),2));print(dict(C))
