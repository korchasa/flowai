"""Review-turn inventory per flowai session: cost, calls, tools."""
import sys,json,collections
sys.path.insert(0,'/private/tmp/claude-501/s/019009806038/scratchpad/lab')
from ledger import *; from phases import *
S=[s for s in load() if s['arm']=='flowai']
print(len(S))
for s in sorted(S,key=lambda s:(s['run'],s['inst'],s['rep'])):
    for f,cs in s['files']:
        if role(f)!='main':continue
        pm=phase_map(f);ph=collections.Counter();ct=collections.Counter();tools=collections.Counter();seq=[]
        for c in cs:
            p=pm.get(c['id'],'?');ph[p]+=cost(c);ct[p]+=1
            if not seq or seq[-1]!=p:seq.append(p)
            if 'review' in p:
                for n,i in c['tools']:tools[n]+=1
        print(s['run'][20:],s['rep'],s['inst'],int(bool(s['solved'])),round(s['wall']/6e4,1),seq,{k:round(v,2) for k,v in ph.items()},dict(ct),dict(tools))
