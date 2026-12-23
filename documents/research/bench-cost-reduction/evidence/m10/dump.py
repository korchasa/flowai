"""Dump every tool call of the review turn (main + subagents dispatched in it) with results; one text file per session."""
import sys,json,os
sys.path.insert(0,'/private/tmp/claude-501/s/019009806038/scratchpad/lab')
from ledger import *; from phases import *
OUT='/private/tmp/claude-501/s/019009806038/scratchpad/m10/rev/';os.makedirs(OUT,exist_ok=True)
def res_text(b):
    c=b.get('content');return c if isinstance(c,str) else ''.join(x.get('text','') for x in c or [] if isinstance(x,dict))
for s in load():
    if s['arm']!='flowai':continue
    name=f"{s['run'][20:]}_{s['rep']}_{s['inst'].split('__')[1]}"
    main=[f for f,_ in s['files'] if role(f)=='main'];subs=[f for f,_ in s['files'] if role(f)=='subagent']
    pm={}
    for f in main:pm.update(phase_map(f))
    t0=None
    with open(OUT+name+'.txt','w') as w:
        w.write(f"SOLVED {s['solved']} main={len(main)} subs={len(subs)}\n")
        for f in main+subs:
            sub=f in subs;ids=set();lines=[json.loads(l) for l in open(f) if l.strip()]
            if sub:
                ts0=next((o['timestamp'] for o in lines if o.get('timestamp')),None)
                if t0 is None or ts0<t0:continue
                w.write(f"\n######## SUBAGENT {ts0} {os.path.basename(f)}\n")
            for o in lines:
                m=o.get('message') or {};c=m.get('content')
                if o.get('type')=='assistant' and (sub or 'review' in pm.get(m.get('id'),'')):
                    if t0 is None:t0=o['timestamp']
                    for b in c or []:
                        if b.get('type')=='tool_use':
                            ids.add(b['id']);i=b['input'];w.write(f"\n>>> {o['timestamp']} {b['name']} "+(i.get('command') if b['name'].lower()=='bash' and i.get('command') else json.dumps(i,ensure_ascii=False,indent=0))+"\n")
                        elif b.get('type')=='text':w.write("\n--- TEXT: "+b['text']+"\n")
                elif o.get('type')=='user' and isinstance(c,list):
                    for b in c:
                        if b.get('type')=='tool_result' and b.get('tool_use_id') in ids:w.write("<<< "+res_text(b)[:6000]+"\n")
