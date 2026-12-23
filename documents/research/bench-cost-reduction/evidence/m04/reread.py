"""What a fresh session would have to load again at each boundary: tokens of files the earlier phases had read
that the later phase edits (Edit needs a Read in the same session) or that the later phase edits/reads; and the plan file."""
from sim import *
def toks(x):
    t=x if isinstance(x,str) else ''.join(b.get('text','') for b in x if isinstance(b,dict)) if x else '';return len(t)/3.5
res=collections.defaultdict(list);H={}
for s,f,cs in sess():
    pm=phase_map(f);L=[json.loads(l) for l in open(f)];use={};size={};touch=collections.defaultdict(lambda:collections.defaultdict(set));plan=0;order=[]
    for o in L:
        c=(o.get('message') or {}).get('content')
        if not isinstance(c,list):continue
        if o['type']=='assistant':
            p=pm.get(o['message']['id'],'?')
            for b in c:
                if b.get('type')=='tool_use':
                    use[b['id']]=(b['name'],b['input'].get('file_path'),p)
                    if b['name'] in('Read','Edit','Write') and b['input'].get('file_path'):touch[p][b['name']].add(b['input']['file_path'])
                    if b['name']=='Write' and 'documents/tasks' in str(b['input'].get('file_path')):plan=max(plan,len(b['input'].get('content',''))/3.5)
        else:
            for b in c:
                if b.get('type')=='tool_result' and use.get(b.get('tool_use_id'),('',))[0]=='Read':
                    n,p_,ph=use[b['tool_use_id']];size[(p_,ph)]=size.get((p_,ph),0)+toks(b.get('content'))
    def back(before,now):
        old={p_:v for (p_,ph),v in size.items() if ph in before}
        e=sum(v for p_,v in old.items() if p_ in touch[now]['Edit'] and 'documents/tasks' not in p_)
        return e,sum(old.values())
    a=back({'plan'},'implement');b=back({'plan','implement'},'review')
    res['plan file'].append(plan);res['implement: read before & edited'].append(a[0]);res['implement: everything read before'].append(a[1]);res['review: read before & edited'].append(b[0]);res['review: everything read before'].append(b[1])
    H[f]=dict(plan=plan,implement=a,review=b)
q=lambda x,p:sorted(x)[int(p*(len(x)-1))]
if __name__=='__main__':
    for k,v in res.items():print(k,[round(q(v,p)) for p in(.1,.5,.9)],'mean',round(st.mean(v)))
    X=[(s,f,fill(s,cs,steps(f,cs)),(cs[0]['r'],cs[0]['w1']+cs[0]['w5'])) for s,f,cs in sess()]
    B=sum(sim(t,167000,firstr=f0)[0] for _,_,t,f0 in X)
    for phs in({'implement'},{'review'},{'implement','review'}):
        for lab,pr,pw in(('prefix cached',63800,0),('prefix as after compaction',29930,33900)):
            for j,l2 in enumerate(('edited files re-read','all files re-read')):
                tot=0
                for s,f,t,f0 in X:
                    # one hand-off size per phase: simulate phase by phase through a per-phase map
                    h=H[f];g=[list(x) for x in t]
                    seen=set();prev=None
                    m={p:h['plan']+h[p][j] for p in phs}
                    # fold the per-phase hand-off into the boundary growth
                    for x in g:
                        if x[2]!=prev and x[2] in phs and prev is not None:x[0]=(x[0] if x[2]=='review' else min(x[0],8000))+m[x[2]];x[2]=x[2]
                        prev=x[2]
                    tot+=sim(g,167000,firstr=f0,fresh=(phs,pr,pw,0),cap=False)[0]
                print(sorted(phs),lab,l2,'$%.2f delta %+.2f'%(tot,tot-B))
    lo=[sum(sim(t,T,firstr=f0,S_out=3000,post=33700,extra=0)[0] for _,_,t,f0 in X) for T in(117e3,137e3,152e3,167e3)];print('extreme lower bound of compaction price, T=117/137/152/167k',[round(x,2) for x in lo])
    import random;random.seed(1);d=[sim(t,137000,firstr=f0)[0]-sim(t,167000,firstr=f0)[0] for _,_,t,f0 in X];d2=[sim(t,367000,firstr=f0)[0]-sim(t,167000,firstr=f0)[0] for _,_,t,f0 in X]
    for n,z in(('137k',d),('367k',d2)):
        bs=sorted(sum(random.choices(z,k=45)) for _ in range(4000));print(n,'sum %.2f bootstrap 95%% %.2f..%.2f'%(sum(z),bs[100],bs[3900]),'sessions cheaper/equal/dearer',sum(x<-.001 for x in z),sum(abs(x)<=.001 for x in z),sum(x>.001 for x in z))
