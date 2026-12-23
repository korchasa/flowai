import sys,json,os,collections,glob
sys.path.insert(0,'/private/tmp/claude-501/s/019009806038/scratchpad/lab')
from ledger import *
from phases import role
S=[s for s in load() if s['run'] in('pool2-claude-sonnet-flowai','pool2-claude-sonnet-baseline')]
n=0;C=collections.Counter()
for s in S:
    for f,cs in s['files']:
        if role(f)!='subagent':continue
        mf=f[:-6]+'.meta.json';meta=json.load(open(mf)) if os.path.exists(mf) else {}
        mx=max([c['inp']+c['r']+c['w1']+c['w5'] for c in cs] or [0])
        C[(s['arm'],meta.get('agentType'),tuple(sorted({c['model'] for c in cs})),meta.get('model'))]+=1
        if n<4: print(f,meta,mx,len(cs));n+=1
for k,v in C.items():print(k,v)
