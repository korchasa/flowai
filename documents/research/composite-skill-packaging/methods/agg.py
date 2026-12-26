import json,collections,statistics as st,pathlib
S=pathlib.Path(__file__).parent
for m in ('res','opus','haiku'):
    R=json.load(open(S/f'{m}-scores.json')); G=collections.defaultdict(list)
    for n,s,c in R:
        if isinstance(c,dict):
            a,t,_=n.split('-'); d=S/m/n; toks=[];comp=0;reload=0;phase=0;rd=collections.Counter()
            for l in open(d/'transcript.jsonl'):
                x=json.loads(l)
                if x.get('subtype')=='compact_boundary': comp+=1
                if x.get('type')=='assistant' and not x.get('isSidechain'):
                    u=x['message']['usage']; toks.append(u['input_tokens']+u['cache_read_input_tokens']+u['cache_creation_input_tokens'])
                    for b in x['message']['content']:
                        if b['type']=='tool_use':
                            j=json.dumps(b['input'])
                            if b['name']=='Skill' and 'review-commit-push' in j: reload+=1
                            if 'review-commit-push' in j and 'SKILL.md' in j: reload+=1
                            for p in ('1-review','2-commit','3-push','4-reflect'):
                                if p in j or ('phases/*' in j): rd[p]+=1
            cost=0
            for f in d.glob('stream-*.jsonl'):
                k=0
                for l in open(f):
                    if '"total_cost_usd"' in l: k=json.loads(l).get('total_cost_usd') or 0
                cost=max(cost,k)
            G[(t,a)].append((c,s,max(toks),comp,reload,rd,cost,n))
    print('#####',m)
    for (t,a),v in sorted(G.items()):
        red=collections.Counter(k for c,*_ in v for k,x in c.items() if x['pass'] is False); nul=collections.Counter(k for c,*_ in v for k,x in c.items() if x['pass'] is None)
        print(f"{t:6} {a:2} n={len(v)} green {[sum(x['pass'] is True for x in c.values()) for c,*_ in v]} sec~{st.median(x[1] for x in v)} ctx~{st.median(x[2] for x in v)} compactions={[x[3] for x in v]} reloads={[x[4] for x in v]} cost~{st.median(x[6] for x in v):.2f}")
        print('        red',dict(red),'null',dict(nul))
        if a!='A0': print('        phase reads',[dict(x[5]) for x in v])
