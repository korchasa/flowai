"""Per-call request-start times for a transcript. start = timestamp of the last non-assistant record before the call's first block."""
import sys,json,datetime as D
sys.path.insert(0,'/private/tmp/claude-501/s/019009806038/scratchpad/lab')
from ledger import *
from phases import role,phase_map
ts=lambda x:D.datetime.fromisoformat(x.replace('Z','+00:00')).timestamp()
def starts(path):
    out={};last=None;prev_kind=None
    for l in open(path):
        try:o=json.loads(l)
        except:continue
        t=o.get('timestamp')
        if not t:continue
        if o.get('type')=='assistant':
            m=o['message'];
            if m.get('model')=='<synthetic>':continue
            if m['id'] not in out: out[m['id']]=(last if last is not None else ts(t),prev_kind)
        elif o.get('type') in('user','attachment'):
            last=max(last or 0,ts(t));c=(o.get('message') or {}).get('content')
            if o['type']=='user':prev_kind='tool' if isinstance(c,list) and any(b.get('type')=='tool_result' for b in c) else 'user'
    return out
def timed(path,cs):
    st=starts(path)
    return [dict(c,start=st[c['id']][0],kind=st[c['id']][1],end=ts(c['ts'])) for c in cs]
