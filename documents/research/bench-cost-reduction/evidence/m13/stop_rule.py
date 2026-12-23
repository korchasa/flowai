#!/usr/bin/env python3
"""Pre-registered stop rule for the SWE-rebench A/B (stdlib only).
usage: stop_rule.py <baseline cell dir> <flowai cell dir> [--t1 1] [--reps N]   (--reps N replays the first N flowai reps)
Prints one line: CONTINUE rep 2 | STOP <verdict>. Refuses missing or pending rows."""
import argparse,json,math,pathlib,sys
ap=argparse.ArgumentParser();ap.add_argument('base');ap.add_argument('flow');ap.add_argument('--t1',type=float,default=1);ap.add_argument('--reps',type=int);o=ap.parse_args()
def load(d,upto=None):
    ids=json.loads((pathlib.Path(d)/'cell.json').read_text())['taskSet']['ids'];rows={}
    for l in (pathlib.Path(d)/'tasks.jsonl').read_text().splitlines():
        if l.strip(): r=json.loads(l);rows.setdefault((r['rep'],r['instanceId']),{}).update(r)
    reps=sorted({k[0] for k in rows})[:upto]
    bad=[k for k in ((r,i) for r in reps for i in ids) if rows.get(k,{}).get('status')!='measured']
    if bad: sys.exit(f'REFUSE {d}: {len(bad)} missing or pending rows, e.g. {bad[0]}')
    return ids,len(reps),{i:sum(bool((rows[(r,i)].get('verdict') or {}).get('resolved')) for r in reps) for i in ids}
ib,nb,b=load(o.base);jf,nf,f=load(o.flow,o.reps)
if set(ib)!=set(jf): sys.exit('REFUSE: task sets differ')
lead=sum(f.values())/nf-sum(b.values())/nb
d=[f[i]*nb-b[i]*nf for i in ib];dist={0:1}
for x in d:
    n={}
    for s,w in dist.items():
        for t in (s+x,s-x): n[t]=n.get(t,0)+w
    dist=n
p=sum(w for s,w in dist.items() if abs(s)>=abs(sum(d)))/2**len(d)
head=f'rep(s) {nf}: lead {lead:+.2f} solves per rep, sign-flip p={p:.3f} -> '
if nf==1: print(head+(f'STOP no improvement shown (lead <= {o.t1:g})' if lead<=o.t1+1e-9 else 'CONTINUE rep 2'))
else: print(head+'STOP '+(('flowai better' if sum(d)>0 else 'flowai worse') if p<=.05 else 'no difference shown'))
