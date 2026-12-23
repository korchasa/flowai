import json,collections
from results import *
R=json.load(open('cs.json'));t=collections.defaultdict(collections.Counter)
for a,i,r,l,led in R:
    for m,u in l['modelUsage'].items():
        if 'sonnet' in m:
            t[a]['out']+=u['outputTokens'];t[a]['r']+=u['cacheReadInputTokens'];t[a]['w']+=u['cacheCreationInputTokens'];t[a]['usd']+=u['costUSD'];t[a]['inp']+=u['inputTokens'];t[a]['think']+=u['thinkingTokens']
L=collections.defaultdict(collections.Counter)
for s in load():
    if s['run'] in RUNS:
        for f,cs in s['files']:
            if role(f)=='emulator':continue
            for c in cs:
                x=L[s['arm']];x['out']+=c['out'];x['r']+=c['r'];x['w']+=c['w1']+c['w5'];x['inp']+=c['inp'];x['think']+=c['think']
for a in t:print(a,'cli',dict(t[a]),'ledger',dict(L[a]))
