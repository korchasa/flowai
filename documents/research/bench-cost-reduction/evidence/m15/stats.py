import json,re,hashlib,collections,datetime as dt,os,glob
D=json.load(open('replay.json'));T=D['trees']
H=lambda x:hashlib.sha1(json.dumps(x,sort_keys=True).encode()).hexdigest()[:10]
SK=['plan','implement','review','write-gods-tasks'];AG=['surface-scout','plan-critic','console-expert']
def fld(fm,k):
    m=re.search(rf'^{k}:(.*(?:\n[ \t]+.*)*)',fm,re.M);return re.sub(r'\s+',' ',m[1]).strip().strip('"\'') if m else None
def src(t):
    o={}
    for p in glob.glob(f'trees/{t}/framework/atoms/*')+glob.glob(f'trees/{t}/framework/composites/*')+[f'trees/{t}/framework/composites.yaml']:
        if os.path.exists(p):o[p.split('/framework/')[1]]=hashlib.sha1(open(p,'rb').read()).hexdigest()
    return o
def parts(t):
    x=T[t];f=x['files'];fm=x['fm'];g=lambda pre:{k:v for k,v in f.items() if k.startswith(pre)}
    p={'rules':{k:f.get(k) for k in('assets/AGENTS.template.md','skills/init/scripts/generate_agents.ts')}}
    for s in SK:p['skill:'+s]=g(f'skills/{s}/')
    for a in AG:p['agent:'+a]=f.get(f'agents/{a}.md')
    p['skill-listing']={k:(fld(v,'name'),fld(v,'description')) for k,v in fm.items() if k.startswith('skills/') and not re.search(r'disable-model-invocation:\s*true',v)}
    p['agent-listing']={k:(fld(v,'name'),fld(v,'description'),fld(v,'tools'),fld(v,'disallowedTools')) for k,v in fm.items() if k.startswith('agents/')}
    return p
P={t:parts(t) for t in T}
FP={t:dict(T=t,S=H([{k:v for k,v in T[t]['files'].items() if not any(x in k for x in())},src(t)]),R=H(P[t]),Rnolist=H({k:v for k,v in P[t].items() if 'listing' not in k}),Rskills=H({k:v for k,v in P[t].items() if k.startswith('skill:') })) for t in T}
C=D['commits']
if __name__=='__main__':
    print('distinct values',{k:len({FP[t][k] for t in T}) for k in('T','S','R','Rnolist','Rskills')})
    nm=[c for c in C if not c['merge']]
    fr=[c for c in nm if c['tree']!=c['parent']]
    print('non-merge commits',len(nm),'changing framework tree',len(fr),{k:sum(FP[c['tree']][k]!=FP[c['parent']][k] for c in fr) for k in('S','R','Rnolist','Rskills')})
    core=[c for c in fr if any(T[c['tree']]['files'].get(k)!=T[c['parent']]['files'].get(k) for k in set(T[c['tree']]['files'])|set(T[c['parent']]['files'])) or src(c['tree'])!=src(c['parent'])]
    print('changing something the arm installs or its sources',len(core))
    why=collections.Counter();only=collections.Counter()
    for c in fr:
        d=[k for k in P[c['tree']] if P[c['tree']][k]!=P[c['parent']][k]]
        for k in d:why[k]+=1
        if d and all('listing' in k for k in d):only['listing only']+=1
        if d==['rules']:only['rules only']+=1
        if d and not any(k.startswith('skill:') for k in d) :only['no phase skill']+=1
    print(why.most_common(),only)
    fps=[c for c in C if c['fp']][::-1]
    print('first-parent',len(fps),'transitions',{k:sum(FP[a['tree']][k]!=FP[b['tree']][k] for a,b in zip(fps,fps[1:])) for k in('T','S','R','Rnolist')})
    # releases
    rel=[c for c in C if c['s'].startswith('chore(release)')][::-1]
    print('releases',len(rel),'distinct at release',{k:len({FP[c['tree']][k] for c in rel}) for k in('T','S','R','Rnolist')},'consecutive equal',{k:sum(FP[a['tree']][k]==FP[b['tree']][k] for a,b in zip(rel,rel[1:])) for k in('T','S','R')})
    # cadence: campaign every N days of the main tip
    t0=dt.datetime.fromisoformat(fps[0]['d']);tn=dt.datetime.fromisoformat(fps[-1]['d'])
    print('span',t0,tn)
    for n in(1,3,7,14,28):
        res=collections.Counter();N=0;m=0
        for off in range(n):
            seen={k:set() for k in('T','S','R','Rnolist')};at=t0+dt.timedelta(days=off+1)
            while at<=tn+dt.timedelta(days=1):
                tip=[c for c in fps if dt.datetime.fromisoformat(c['d'])<=at][-1]['tree'];m+=1
                for k in seen:
                    res[k]+=FP[tip][k] in seen[k];seen[k].add(FP[tip][k])
                at+=dt.timedelta(days=n)
        print(f'every {n}d: {m/n:.1f} campaigns, avoided',{k:round(v/n,2) for k,v in res.items()})
    print('campaign trees');names={'a6ef462a6b49':'codex 08-09','f8e33db899f4':'codex 09-12','568cb28dbe61':'claude 10-21','c017321c4139':'record 10-23',C[0]['tree']:'HEAD'}
    ks=list(names)
    for a,b in zip(ks,ks[1:]):print(names[a],'->',names[b],'changed parts',[k for k in P[b] if P[a][k]!=P[b][k]])
    # interval of reuse for each campaign tree: how long and how many commits before each fp first changed
    idx={}
    for i,c in enumerate(fps):idx.setdefault(c['tree'],i)
    for a in ks[:4]:
        if a not in idx:print(names[a],'not on first-parent');continue
        i=idx[a];o={}
        for k in('T','S','R'):
            j=next((j for j in range(i,len(fps)) if FP[fps[j]['tree']][k]!=FP[a][k]),None)
            o[k]=(fps[j]['d'][:16],j-i) if j else None
        print(names[a],'valid from',fps[i]['d'][:16],'until',o)
    json.dump({c['h']:[k for k in P[c['tree']] if P[c['tree']][k]!=P[c['parent']][k]] for c in fr},open('why.json','w'))
