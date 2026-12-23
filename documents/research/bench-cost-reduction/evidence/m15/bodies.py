"""Distinct installed skill bodies actually seen per run (text before ARGUMENTS:), and which committed tree each equals."""
import json,re,collections,hashlib,glob,difflib
from loaded import S
from phases import role
seen=collections.defaultdict(lambda:collections.defaultdict(collections.Counter));txt={}
rules=collections.defaultdict(collections.Counter);agents=collections.defaultdict(collections.Counter)
for s in S:
    for f,_ in s['files']:
        r=role(f)
        if r=='emulator':continue
        for l in open(f):
            o=json.loads(l);a=o.get('attachment') or {}
            if a.get('type')=='instructions':
                for x in a['files']:
                    t=re.sub(re.escape(s['metrics'].get('repo','@@@')),'R',x['content']);rules[s['run']][len(t)]+=1
            m=o.get('message') or {};q=m.get('content')
            t=q if isinstance(q,str) else ''.join(b.get('text','') for b in q if b.get('type')=='text') if q else ''
            g=re.match(r'Base directory for this skill: \S*/skills/([\w-]+)\s+(.*)',t,re.S)
            if g and o.get('type')=='user':
                b=re.split(r'\n\s*ARGUMENTS:',g[2])[0].strip();h=hashlib.sha1(b.encode()).hexdigest()[:8];txt[h]=b
                seen[g[1]][s['run']][(h,len(b))]+=1
idx=collections.defaultdict(list)
for p in glob.glob('trees/*/framework/core/*/*/SKILL.md'):
    b=re.sub(r'^---\n.*?\n---\n','',open(p).read(),flags=re.S).strip();idx[hashlib.sha1(b.encode()).hexdigest()[:8]].append(p.split('/')[1])
for sk,d in seen.items():
    for run,c in d.items():print(sk,run[20:],dict(c),{h:(len(idx[h]),idx[h][:3]) for h,_ in c})
for sk in('implement','review'):
    hs=[list(c)[0][0] for r,c in sorted(seen[sk].items()) if 'record' in r]
    if len(set(hs))>1:
        print('--- diff',sk,hs)
        for l in difflib.unified_diff(txt[hs[0]].split('\n'),txt[hs[1]].split('\n'),lineterm='',n=0):print(l[:300])
