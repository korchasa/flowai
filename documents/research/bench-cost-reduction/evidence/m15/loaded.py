"""Which framework files entered the context of the recorded claude flowai sessions."""
import sys,json,re,collections
sys.path.insert(0,'../lab')
from ledger import load
from phases import role
S=[s for s in load() if s['arm']=='flowai']
main=[s for s in S if s['run']=='pool2-claude-sonnet-flowai']
def scan(S):
    att=collections.Counter();skills=collections.Counter();agents=collections.Counter();files=collections.Counter();tools=collections.Counter();hooks=collections.Counter();listing=collections.Counter();vers=collections.Counter();aglist=collections.Counter();instr=collections.Counter()
    base=collections.Counter()
    for s in S:
        sk=set();ag=set();fl=set()
        for f,_ in s['files']:
            r=role(f)
            if r=='emulator':continue
            for l in open(f):
                o=json.loads(l)
                if o.get('version'):vers[o['version']]+=1
                a=o.get('attachment')
                if a:
                    att[(r,a.get('type'))]+=1
                    if a.get('type')=='skill_listing':listing[(r,a.get('content') or '')]+=1
                    if a.get('type')=='agent_listing_delta':aglist[(r,'\n'.join(a.get('addedLines',[])))]+=1
                    if a.get('type')=='instructions':
                        for x in a['files']:instr[(r,x['path'].split('/sandbox/')[-1][-60:],len(x['content']))]+=1
                    if 'hook' in str(a.get('type')):hooks[str(a)[:160]]+=1
                m=o.get('message') or {};c=m.get('content')
                t=c if isinstance(c,str) else ''.join(b.get('text','') for b in c if b.get('type')=='text') if c else ''
                if o.get('type')=='user':
                    for x in re.findall(r'Base directory for this skill: \S*?/\.claude/skills/([\w-]+)',t):sk.add(x);base[(r,x)]+=1
                    for x in re.findall(r'Base directory for this skill: (\S+)',t):
                        if '/.claude/skills/' not in x: base[(r,'OTHER '+x[-60:])]+=1
                if o.get('type')=='assistant' and isinstance(c,list):
                    for b in c:
                        if b.get('type')!='tool_use':continue
                        i=json.dumps(b['input'])
                        tools[(r,b['name'])]+=1
                        if b['name'] in('Agent','Task'):ag.add(b['input'].get('subagent_type') or 'general-purpose')
                        if b['name']=='Skill':sk.add('call:'+str(b['input'].get('skill')))
                        for p in re.findall(r'\.claude/((?:skills|agents|assets|scripts)[\w./*-]*)',i):
                            fl.add((b['name'],p.rstrip('.')))
        skills.update(sk);agents.update(ag);files.update(fl)
    return locals()
if __name__=='__main__':
    for name,X in(('campaign45',main),('record24',[s for s in S if s not in main])):
        d=scan(X);print('=====',name,len(X))
        for k in('vers','att','base','skills','agents','hooks','instr'):print(k,d[k].most_common(40))
        print('files');[print('  ',n,p) for p,n in d['files'].most_common(60)]
        print('listings',[(r,len(t),n) for (r,t),n in d['listing'].items()],[(r,len(t),n) for (r,t),n in d['aglist'].items()])
        for (r,t),n in list(d['listing'].items())[:1]:print(t)
