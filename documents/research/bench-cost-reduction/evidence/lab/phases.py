"""role(path) -> main|subagent|emulator ; phase_map(path) -> {message.id: plan|implement|review|...} for a flowai main transcript."""
import json,re,os
from ledger import STORE
def role(f):
    if '/subagents/' in f:return 'subagent'
    b=os.path.relpath(f,STORE).split('/')[2]
    return 'emulator' if ('emulator' in b or 'operator' in b) else 'main'
def phase_map(f):
    cur='?';out={}
    for l in open(f):
        try:o=json.loads(l)
        except:continue
        if o.get('type')=='user' and not o.get('isSidechain'):
            c=(o.get('message') or {}).get('content');t=c if isinstance(c,str) else ''.join(b.get('text','') for b in c if b.get('type')=='text') if c else ''
            m=re.search(r'<command-name>/?([\w:-]+)',t)
            if m:cur=m[1]
        elif o.get('type')=='assistant':out[o['message']['id']]=cur
    return out
