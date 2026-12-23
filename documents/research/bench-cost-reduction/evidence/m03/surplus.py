import json,sys,collections;sys.path.insert(0,'/private/tmp/claude-501/s/019009806038/scratchpad/m03')
from results import *
R=json.load(open('/private/tmp/claude-501/s/019009806038/scratchpad/m03/cs.json'));C={(a,i,r):l for a,i,r,l,_ in R}
w=collections.Counter()
for s in load():
    if s['run'] not in RUNS:continue
    l=C[(s['arm'],s['inst'],s['rep'])];o=sum(c['out'] for f,cs in s['files'] if role(f)!='emulator' for c in cs)
    n=0
    for f,cs in s['files']:
        if role(f)=='main':
            P=[c['inp']+c['r']+c['w1']+c['w5'] for c in cs];n+=sum(b<.75*a for a,b in zip(P,P[1:]))
    d=sum(u['outputTokens'] for m,u in l['modelUsage'].items() if 'sonnet' in m)-o
    w[('compacted' if n else 'none','sessions')]+=1;w[('compacted' if n else 'none','surplus out')]+=d;w['n']+=n
print(w)
