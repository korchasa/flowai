from results import *
P=lambda c:c['inp']+c['r']+c['w1']+c['w5']
tot=0;n=0
for s,f,r,ev in sessions():
    cs=[e[1] for e in ev if e[0]=='call']
    for a,b in zip(cs,cs[1:]):
        if P(b)<P(a)*.75:n+=1;x=(b['w1']*4+b['w5']*2.5)/1e6;tot+=x
print(n,'compactions, rewrite $',tot)
import itertools
f=[f for s,f,r,ev in sessions() if 'smolvm' in s['inst'] and s['arm']=='flowai' and r=='main'][0]
for l in open(f):
    o=json.loads(l)
    if o.get('subtype')=='compact_boundary' or o.get('isCompactSummary'):print({k:(v if len(str(v))<500 else str(v)[:300]) for k,v in o.items()})
