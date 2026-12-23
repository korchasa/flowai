"""All recorded emulator calls -> calls.json. Fields: run, rep, arm, inst, seq, nseq, solved, prompt, issue, msg, reply, decision, usage, cost."""
import sys,json,re;sys.path.insert(0,'/private/tmp/claude-501/s/019009806038/scratchpad/lab')
from ledger import *;from phases import role
out=[]
for s in load():
    E=[]
    for f,cs in s['files']:
        if role(f)!='emulator':continue
        prompt=None;reply='';ts=None
        for l in open(f):
            o=json.loads(l)
            if o.get('type')=='user' and prompt is None:
                c=o['message']['content'];prompt=c if isinstance(c,str) else ''.join(b.get('text','') for b in c if b['type']=='text');ts=o['timestamp']
            elif o.get('type')=='assistant' and o['message'].get('model')!='<synthetic>':
                reply+=''.join(b.get('text','') for b in o['message']['content'] if b['type']=='text')
        E.append(dict(ts=ts,prompt=prompt,reply=reply,u=cs[0] if cs else None,n=len(cs),file=f))
    E.sort(key=lambda e:e['ts'])
    for i,e in enumerate(E):
        p=e['prompt'];issue=p.split('--- ISSUE ---\n',1)[1].split('\n--- END ISSUE ---',1)[0];msg=p.split("--- ENGINEER'S MESSAGE ---\n",1)[1].rsplit('\n--- END MESSAGE ---',1)[0]
        m=re.search(r'DECISION:\s*(AUTHORIZE|REPLAN|REVIEW|ANSWER|DONE)\b',e['reply'])
        d=m[1] if m else('DONE' if e['reply'].strip()=='DONE' else 'ANSWER' if s['arm']=='baseline' else 'NONE')
        out.append(dict(run=s['run'],rep=s['rep'],arm=s['arm'],inst=s['inst'],dir=s['dir'],seq=i,nseq=len(E),solved=bool(s['solved']),sesscost=s['cost'],prompt=p,issue=issue,msg=msg,reply=e['reply'],decision=d,u=e['u'],cost=cost(e['u']) if e['u'] else 0,ts=e['ts']))
json.dump(out,open('calls.json','w'))
import collections
print(len(out),collections.Counter((o['run'],o['decision'],o['seq']) for o in out))
sq=collections.defaultdict(list)
for o in out:sq[o['dir'],o['run'],o['rep']].append(o['decision'])
print(collections.Counter((k[1],'>'.join(v)) for k,v in sq.items()))
print('sessions w/o emulator',[(s['run'],s['rep'],s['inst'],round(s['wall']/6e4)) for s in load() if not any(role(f)=='emulator' for f,_ in s['files'])])
