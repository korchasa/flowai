"""extract() -> every tool result of the two 45-session cells with exact position and later-call prices."""
import sys,json;sys.path.insert(0,'/private/tmp/claude-501/s/019009806038/scratchpad/lab')
from ledger import *;from phases import role,phase_map
RUNS=('pool2-claude-sonnet-baseline','pool2-claude-sonnet-flowai')
def text(c):
    if isinstance(c,str):return c
    return ''.join(b.get('text','') if b.get('type')=='text' else '' for b in c or [])
def parse(path):
    """events in order: ('call',usage) at first sight of a message id, ('res',{...}) per tool result"""
    U={c['id']:c for c in usage_calls(path)};seen=set();use={};ev=[];other=0
    for l in open(path):
        try:o=json.loads(l)
        except:continue
        m=o.get('message') or {}
        if o.get('type')=='assistant':
            if m.get('id') in U and m['id'] not in seen:seen.add(m['id']);ev.append(('call',U[m['id']]))
            for b in m.get('content') or []:
                if b.get('type')=='tool_use':use[b['id']]=(b['name'],b.get('input') or {},m['id'])
        elif o.get('type')=='user':
            c=m.get('content')
            if isinstance(c,list):
                for b in c:
                    if b.get('type')=='tool_result':
                        n,i,mid=use.get(b['tool_use_id'],('?',{},None))
                        t=text(b.get('content'));ev.append(('res',dict(id=b['tool_use_id'],tool=n,input=i,text=t,chars=len(t),err=bool(b.get('is_error')),raw=o.get('toolUseResult'),mid=mid)))
                    elif b.get('type')=='text':ev.append(('txt',b['text']))
            elif isinstance(c,str):ev.append(('txt',c))
    return ev
def sessions(runs=RUNS):
    for s in load():
        if s['run'] not in runs:continue
        for f,cs in s['files']:
            r=role(f)
            if r=='emulator' or not cs:continue
            yield s,f,r,parse(f)
