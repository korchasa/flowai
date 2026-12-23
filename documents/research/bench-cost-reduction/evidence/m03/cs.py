from results import *
A=B=0;n=0;shown=0
rows=[]
for s in load():
    if s['run'] not in RUNS:continue
    last=None
    for f,cs in s['files']:
        if role(f)!='main':continue
        for l in open(f):
            if '"cost-state"' in l:
                o=json.loads(l)
                if o.get('type')=='cost-state':last=o
    led=sum(cost(c) for f,cs in s['files'] if role(f)!='emulator' for c in cs)
    if last and not shown:print({k:str(v)[:700] for k,v in last.items()});shown=1
    rows.append((s,last,led))
json.dump([(s['arm'],s['inst'],s['rep'],l,led) for s,l,led in rows],open('cs.json','w'))
print(len(rows),sum(1 for r in rows if r[1]))
