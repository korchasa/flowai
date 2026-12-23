import json,collections
R=json.load(open('/private/tmp/claude-501/s/019009806038/scratchpad/m03/cs.json'))
g=collections.defaultdict(lambda:collections.Counter());rat=[]
for arm,inst,rep,l,led in R:
    x=g[arm];x['n']+=1;x['cs']+=l['totalCostUSD'];x['led']+=led
    for m,u in l['modelUsage'].items():
        x[m+' $']+=u['costUSD'];x[m+' out']+=u['outputTokens'];x[m+' r']+=u['cacheReadInputTokens'];x[m+' w']+=u['cacheCreationInputTokens']
    rat.append((round(l['totalCostUSD']/led,2),arm,inst,rep))
for a,x in g.items():print(a,{k:round(v,2) for k,v in x.items()})
print(sorted(rat)[:6],sorted(rat)[-10:])
