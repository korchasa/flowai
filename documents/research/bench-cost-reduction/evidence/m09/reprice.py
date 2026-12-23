"""Reprice recorded Sonnet sessions at Haiku 5.5 list prices, per call, two tiers at a 100k prompt."""
import sys,collections,statistics as st
sys.path.insert(0,'/private/tmp/claude-501/s/019009806038/scratchpad/lab')
from ledger import load,cost,P
from phases import role
LO=dict(inp=.10,w5=.125,w1=.20,r=.01,out=.50);HI={k:v*5 for k,v in LO.items()}
prompt=lambda c:c['inp']+c['r']+c['w1']+c['w5']
hk=lambda c:cost(c,HI if prompt(c)>100000 else LO)
S=load()
for run in sorted({s['run'] for s in S}):
    SS=[s for s in S if s['run']==run]
    agg=collections.defaultdict(lambda:collections.Counter())
    for s in SS:
        for f,cs in s['files']:
            r=role(f)
            for c in cs:
                a=agg[r];a['n']+=1;a['over']+=prompt(c)>100000;a['son']+=cost(c);a['hk']+=hk(c);a['hkLO']+=cost(c,LO);a['hkover']+=hk(c) if prompt(c)>100000 else 0
    print('\n'+run,len(SS))
    for r,a in agg.items():print('  %-9s calls %d over100k %d (%.0f%%) sonnet $%.2f haiku $%.2f (over-part $%.2f; flat-low $%.2f)'%(r,a['n'],a['over'],100*a['over']/a['n'],a['son'],a['hk'],a['hkover'],a['hkLO']))
    n=sum(a['n'] for a in agg.values());o=sum(a['over'] for a in agg.values())
    tot=sum(a['son'] if r=='emulator' else a['hk'] for r,a in agg.items())
    print('  all over %d/%d=%.1f%%; total sonnet $%.2f; haiku agent + sonnet emulator $%.2f'%(o,n,100*o/n,sum(a['son'] for a in agg.values()),tot))
    x=[sum(max([prompt(c) for c in cs] or [0]) for f,cs in s['files'] if role(f)=='main') for s in SS]
    print('  main sessions with peak >100k: %d/%d, median peak %d, max %d'%(sum(v>1e5 for v in x),len(x),st.median(x),max(x)))
