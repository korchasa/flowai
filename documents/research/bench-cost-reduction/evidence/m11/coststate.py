from base import *
d=[];
for s in S:
    if s['run']!='pool2-claude-sonnet-flowai':continue
    cs=[json.loads(l) for l in open(s['main']) if '"cost-state"' in l]
    cs=[o for o in cs if o.get('type')=='cost-state']
    if not cs:d.append((s['dir'],None));continue
    o=cs[-1];mine=sum(cost(c) for f,x in s['files'] if role(f)!='emulator' for c in x)
    comp='compact_boundary' in open(s['main']).read()
    d.append((s['dir'],{k:v for k,v in o.items() if k not in('type','sessionId')},mine,comp))
print(json.dumps(d[0])[:1500])
ok=[x for x in d if x[1]]
print(len(ok),'of',len(d))
def tot(o):
    for k in('totalCostUSD','totalCost','costUSD','total_cost_usd'):
        if k in o:return o[k]
    for v in o.values():
        if isinstance(v,dict):
            t=tot(v)
            if t:return t
q=[(tot(x[1]),x[2],x[3]) for x in ok]
print('cost-state sum %.2f ledger %.2f'%(sum(a or 0 for a,_,_ in q),sum(b for _,b,_ in q)))
for f in(True,False):
    z=[(a or 0)-b for a,b,c in q if c==f];print('compacted' if f else 'not',len(z),'median diff %.3f sum %.2f'%(st.median(z),sum(z)))
