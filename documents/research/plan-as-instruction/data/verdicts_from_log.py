import os,re,sys,json
log,rundir=sys.argv[1],sys.argv[2]
m={}
for sc in os.listdir(rundir):
    p=os.path.join(rundir,sc)
    if not os.path.isdir(p): continue
    for r in os.listdir(p):
        if r.startswith('run-'):
            m[os.path.realpath(os.path.join(p,r,'sandbox'))]=(sc,r)
lines=open(log).read().splitlines()
out=[]
for i,l in enumerate(lines):
    mm=re.search(r'Sandbox available at: (\S+)',l)
    if not mm: continue
    key=m.get(os.path.realpath(mm.group(1)))
    res=None;items=[]
    for j in range(i+1,min(i+40,len(lines))):
        if 'Result:' in lines[j]: res=lines[j].split('Result:')[1].split('(')[0].strip()
        it=re.match(r'\s+\[([ x])\] (\S+?)(?: \(\w+\))?:',lines[j])
        if it: items.append((it.group(2),it.group(1)=='x'))
        if 'Sandbox available' in lines[j] or 'Running scenario' in lines[j]: break
    out.append({'scenario':key[0] if key else '?','run':key[1] if key else '?','result':res,'failed':[a for a,b in items if not b],'n_items':len(items)})
for o in sorted(out,key=lambda o:(o['scenario'],o['run'])): print(json.dumps(o))
