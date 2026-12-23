"""Hard proof by git blob ids: every `git diff` an agent printed carries `index <old>..<new>`.
For each production file of the final patch, compare blob ids seen just before / at the start of review with the final one."""
import sys,json,re,os,collections
sys.path.insert(0,'/private/tmp/claude-501/s/019009806038/scratchpad/lab')
from ledger import *; from phases import *
from prod import patches,is_test
P=patches()
SEE=re.compile(r'^diff --git a/(\S+) b/\S+\n(?:(?:new|deleted) file mode \d+\n|old mode \d+\nnew mode \d+\n)?index ([0-9a-f]+)\.\.([0-9a-f]+)',re.M)
def text(b):
    c=b.get('content');return c if isinstance(c,str) else ''.join(x.get('text','') for x in c or [] if isinstance(x,dict))
def sightings(s):
    out=[];t0=None;tend=None
    for f,_ in s['files']:
        r=role(f)
        if r=='emulator':continue
        pm=phase_map(f) if r=='main' else {}
        for l in open(f):
            o=json.loads(l) if l.strip() else {}
            m=o.get('message') or {}
            if r=='main' and o.get('type')=='assistant' and 'review' in pm.get(m.get('id'),'') and t0 is None:t0=o['timestamp']
            c=m.get('content')
            if o.get('type')=='user' and isinstance(c,list):
                for b in c:
                    if b.get('type')=='tool_result':
                        for x in SEE.finditer(text(b).replace('\r','')):out.append((o['timestamp'],r,x[1],x[2],x[3]))
    return t0,sorted(out)
if __name__=='__main__':
    for s in sorted([s for s in load() if s['arm']=='flowai'],key=lambda s:(s['run'],s['inst'],s['rep'])):
        run=s['run'][20:];inst=s['inst'].split('__')[1];t0,o=sightings(s)
        p=P.get((run,s['rep'],inst),'')
        final={x[1]:(x[2],x[3]) for x in SEE.finditer(p)}
        pf=[x for x in re.findall(r'^diff --git a/.+? b/(.+)$',p,re.M) if not is_test(x)]
        print(f"{run} {s['rep']} {inst} solved={s['solved']} review={'yes' if t0 else 'NO'}")
        if not t0:continue
        for x in pf:
            if x not in final:print('   nofinalhash',x);continue
            seen=[(t,h) for t,_,f,a,h in o if f==x and a[:7]==final[x][0][:7]]
            pre=[h for t,h in seen if t<t0];rev=[h for t,h in seen if t>=t0]
            fh=final[x][1];eq=lambda h:h[:7]==fh[:7]
            st='SAME(rev-first)' if rev and eq(rev[0]) else 'SAME(pre)' if pre and eq(pre[-1]) else 'DIFF' if rev or pre else 'unseen'
            print(f"   {st:16} {x} final={fh} pre={pre[-1:]} rev={list(dict.fromkeys(rev))}")
