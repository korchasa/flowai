from first import *
A=[s for s in S if s['run'] in('pool2-claude-sonnet-baseline','pool2-claude-sonnet-flowai')]
seen={}
for s in A:
    for f,cs in s['files']:
        if role(f)!='subagent' or not cs:continue
        snap=None;inst=0;usr=0;att={}
        meta=json.load(open(f.replace('.jsonl','.meta.json'))) if os.path.exists(f.replace('.jsonl','.meta.json')) else {}
        for i,l in enumerate(open(f)):
            o=json.loads(l);a=o.get('attachment') or {}
            if a.get('type')=='prompt_snapshot' and (snap is None or a.get('tools')):snap=a
            if a and i<20:att[a['type']]=att.get(a['type'],0)+len(json.dumps(a,ensure_ascii=False))
        k=(meta.get('agentType'),cs[0]['r'])
        seen.setdefault(k,[]).append((cs[0]['w5'],len(cs)))
        if len(seen[k])==1:
            print(k,cs[0]['w5'],'ncalls',len(cs),'model',cs[0]['model']);print('   sys',[len(x) for x in (snap or {}).get('systemPrompt',[])],'tools',{t['name']:len(json.dumps(t,ensure_ascii=False)) for t in (snap or {}).get('tools') or []});print('   att',att)
for k,v in sorted(seen.items(),key=str):print(k,len(v),v[:6])
# tool use across all sessions
use=collections.Counter()
for s in A:
    for f,cs in s['files']:
        for c in cs:
            for t in c['tools']:use[(s['arm'],role(f),t[0])]+=1
for k,v in sorted(use.items()):print(k,v)
