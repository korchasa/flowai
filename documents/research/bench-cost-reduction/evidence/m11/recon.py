from base import *
a=collections.Counter();b=collections.Counter()
for s in S:
    if s['run']!='pool2-claude-sonnet-flowai':continue
    for f,cs in s['files']:
        for c in cs:
            g='emu' if role(f)=='emulator' else 'main+sub'
            for k in('inp','r','w1','w5','out'):b[(g,k)]+=c[k]
    o=[json.loads(l) for l in open(s['main']) if '"cost-state"' in l];o=[x for x in o if x['type']=='cost-state'][-1]
    for m,u in o['modelUsage'].items():
        for k in('inputTokens','outputTokens','cacheReadInputTokens','cacheCreationInputTokens','costUSD'):a[(m,k)]+=u[k]
print(dict(a));print(dict(b))
