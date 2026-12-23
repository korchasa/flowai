"""Extract every shell command (and its result) of each session, main + subagents, classify test runs. Writes cmds.json"""
import sys,json,re,datetime as D,collections
sys.path.insert(0,'/private/tmp/claude-501/s/019009806038/scratchpad/lab')
from ledger import *; from phases import *
T=lambda x:D.datetime.fromisoformat(x.replace('Z','+00:00')).timestamp()
def text(c):
    if isinstance(c,str):return c
    if isinstance(c,list):return ''.join(text(b.get('text') or b.get('content') or '') if isinstance(b,dict) else str(b) for b in c)
    return ''
def events(f):
    """ordered list of tool uses with result; also non-tool-notifications"""
    uses={};order=[];notes=[]
    for l in open(f):
        try:o=json.loads(l)
        except:continue
        m=o.get('message')or{};c=m.get('content')
        if o.get('type')=='assistant' and isinstance(c,list):
            for b in c:
                if b.get('type')=='tool_use':
                    u=dict(id=b['id'],name=b['name'],input=b.get('input')or{},t0=T(o['timestamp']),mid=m.get('id'));uses[b['id']]=u;order.append(u)
        elif o.get('type')=='user' and isinstance(c,list):
            for b in c:
                if b.get('type')=='tool_result' and b.get('tool_use_id') in uses:
                    u=uses[b['tool_use_id']];u['t1']=T(o['timestamp']);u['out']=text(b.get('content'));u['err']=bool(b.get('is_error'))
                    r=o.get('toolUseResult')
                    if isinstance(r,dict):u['bg']=r.get('backgroundTaskId');u['meta']={k:v for k,v in r.items() if k not in('stdout','stderr','content','originalFile','structuredPatch','file','oldString','newString') and not isinstance(v,(dict,list))}
        if o.get('type') in('user','queue-operation','attachment') :
            s=json.dumps(o)
            if 'task-notification' in s or 'task_notification' in s: notes.append((o.get('timestamp'),s[:3000]))
    return order,notes
if __name__=='__main__':
    out=[]
    for s in load():
        if not s['run'].startswith('pool2-claude-sonnet'):continue
        for f,cs in s['files']:
            r=role(f)
            if r=='emulator':continue
            ph=phase_map(f) if r=='main' else {}
            ev,notes=events(f)
            out.append(dict(run=s['run'],rep=s['rep'],arm=s['arm'],inst=s['inst'],role=r,file=f,wall=s['wall'],solved=s['solved'],cost=s['cost'],notes=notes,calls=cs,uses=[dict(u,phase=ph.get(u['mid'],'sub')) for u in ev]))
    json.dump(out,open('cmds.json','w'))
    print(len(out),sum(len(x['uses']) for x in out))
    c=collections.Counter(u['name'] for x in out for u in x['uses']);print(c)
