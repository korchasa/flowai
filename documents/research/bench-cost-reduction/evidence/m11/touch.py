"""Which installed framework files enter the main or subagent context, and in which phase first (recorded flowai sessions)."""
from base import *
acc=collections.defaultdict(collections.Counter);cmds=collections.defaultdict(collections.Counter);bg=0;agents=collections.defaultdict(collections.Counter)
import re
for s in S:
    pm=phase_map(s['main'])
    first={}
    for f,cs in s['files']:
        if role(f)=='emulator':continue
        for c in cs:
            if role(f)=='main':p=pm.get(c['id'],'?')
            else:
                p='?'
                for q,x in s['order']:
                    if T(c['ts'])>=T(x[0]['ts']):p=q
            for n,i in c['tools']:
                t=json.dumps(i)
                for m in re.findall(r'\.claude/(?:skills|agents)/[\w./-]+',t):first.setdefault(m.rstrip('.'),p)
                if n in('Skill','SlashCommand'):cmds[p][t[:60]]+=1
                if n in('Task','Agent'):agents[p][i.get('subagent_type')]+=1
                if i and i.get('run_in_background'):bg+=1
    for m,p in first.items():acc[m][p]+=1
for m,c in sorted(acc.items(),key=lambda x:-sum(x[1].values()))[:30]:print(m,dict(c))
print({k:v.most_common(8) for k,v in cmds.items()});print({k:dict(v) for k,v in agents.items()});print('background tool calls',bg)
