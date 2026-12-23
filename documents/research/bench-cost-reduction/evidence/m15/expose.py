"""Tool results that mention non-closure framework files: which command produced them."""
import json,re,collections
from loaded import S
from phases import role
IN={'plan','implement','review','write-gods-tasks','surface-scout','plan-critic','console-expert'}
sess=collections.defaultdict(set);ex={}
for s in S:
    for f,_ in s['files']:
        if role(f)=='emulator':continue
        cmd={}
        for l in open(f):
            o=json.loads(l);m=o.get('message') or {};c=m.get('content')
            if not isinstance(c,list):continue
            for b in c:
                if b.get('type')=='tool_use':cmd[b['id']]=(b['name'],json.dumps(b['input']))
                if b.get('type')=='tool_result':
                    t=json.dumps(b.get('content'))
                    names=set(x for x in re.findall(r'\.claude/(?:skills|agents|assets|scripts)/([\w-]+)',t))
                    # bare names from `ls .claude/agents`
                    cc=cmd.get(b['tool_use_id'],('?',''))
                    if re.search(r'\.claude/(skills|agents)',cc[1]) and 'agent-adapter' in t:names.add('LS-agents')
                    for n in names-IN:
                        sess[n].add((s['run'][20:],s['inst'],s['rep']));ex.setdefault(n,(cc[0],cc[1][:260],t[max(0,t.find(n)-120):t.find(n)+160]))
for n,v in sorted(sess.items(),key=lambda x:-len(x[1])):print(len(v),n,sorted(v)[:3] if len(v)<4 else '')
for n in('LS-agents','update','maintenance','chat-links-validate','commit'):print('\n',n,ex.get(n))
