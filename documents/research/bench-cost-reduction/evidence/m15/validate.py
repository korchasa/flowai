"""Does the recorded context equal the rendered tree? Skill bodies, listings, AGENTS.md text."""
import json,re,collections,os
from loaded import S
from phases import role
def body(tree,sk):
    for k in('skills','commands'):
        p=f'trees/{tree}/framework/core/{k}/{sk}/SKILL.md'
        if os.path.exists(p):return re.sub(r'^---\n.*?\n---\n','',open(p).read(),flags=re.S).strip()
def norm(t):return re.sub(r'\s+',' ',t).strip()
for run,tree in(('pool2-claude-sonnet-flowai','568cb28dbe61'),('pool2-claude-sonnet-flowai-record','c017321c4139'),('pool2-claude-sonnet-flowai-record2','c017321c4139')):
    c=collections.Counter();lst=set()
    for s in S:
        if s['run']!=run:continue
        for f,_ in s['files']:
            if role(f)!='main':continue
            for l in open(f):
                o=json.loads(l);a=o.get('attachment') or {}
                if a.get('type')=='skill_listing':lst.add(a['content'])
                m=o.get('message') or {};q=m.get('content')
                t=q if isinstance(q,str) else ''.join(b.get('text','') for b in q if b.get('type')=='text') if q else ''
                g=re.match(r'Base directory for this skill: \S*/skills/([\w-]+)\s+(.*)',t,re.S)
                if g and o.get('type')=='user':
                    got=norm(g[2]);want=norm(body(tree,g[1]) or '')
                    ok=got.startswith(want) and want!=''
                    c[(g[1],'match' if ok else 'DIFF',len(got),len(want))]+=1
    print(run,tree);[print('  ',k,v) for k,v in sorted(c.items(),key=str)][:0]
    a=collections.Counter()
    for (sk,r,_,_),v in c.items():a[(sk,r)]+=v
    print('  ',dict(a));print('   sample diffs',[k for k in c if k[1]=='DIFF'][:4])
    d=json.load(open('replay.json'))['trees'][tree]['fm']
    names=sorted(p.split('/')[1] for p in d if p.startswith('skills/'))
    got=sorted(re.findall(r'^- ([\w-]+):',sorted(lst,key=len)[0],re.M))
    print('   listing vs tree: only listed',set(got)-set(names),'only tree',set(names)-set(got))
