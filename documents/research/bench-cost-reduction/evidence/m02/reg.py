from first import *
import statistics as st
A=[s for s in S if s['run'] in('pool2-claude-sonnet-baseline','pool2-claude-sonnet-flowai')]
def comp(f):
    """chars per component before the first assistant message"""
    d=collections.Counter()
    for o in head(f):
        a=o.get('attachment');
        if a:
            t=a['type']
            if t=='instructions':d['instructions']+=sum(len(x['content'])+len(x['path'])+60 for x in a['files'])
            elif t=='agent_listing_delta':d['agents']+=sum(len(x)+1 for x in a['addedLines'])
            elif t=='skill_listing':d['skills']+=len(a['content'])
            elif t=='session_context':d['session_ctx']+=sum(len(v) for v in a['context'].values() if v)
            elif t=='prompt_snapshot':
                sp=a['systemPrompt'];i=[k for k,x in enumerate(sp) if 'DYNAMIC_BOUNDARY' in x][0]
                d['dyn_system']=sum(map(len,sp[i+1:]))
                d['memory']=sum(len(x) for x in sp if x.startswith('# auto memory'))
            elif t in('environment',):d['env']+=len(a['snapshot']['workingDirectory'])+200
            else:d['other']+=len(json.dumps(a))//2
        elif o['type']=='user':
            c=o['message']['content'];d['prompt+plan']+=len(c) if isinstance(c,str) else sum(len(b.get('text','')) for b in c)
    return d
if __name__=='__main__':
    X=[];Y=[]
    for arm in('baseline','flowai'):
        rows=[]
        for s in A:
            if s['arm']!=arm:continue
            f,cs=mainf(s)[0];d=comp(f);w=cs[0]['w1']+cs[0]['w5'];rows.append((s['inst'],s['rep'],w,d))
        keys=['dyn_system','memory','instructions','agents','skills','session_ctx','env','other','prompt+plan']
        print(arm,'median chars',{k:int(st.median(r[3][k] for r in rows)) for k in keys},'w',st.median(r[2] for r in rows))
        for k in keys:
            v=sorted(set(r[3][k] for r in rows));print('   ',k,'distinct',len(v),v[:3],'..',v[-1])
        # reps of same instance: is w equal?
        g=collections.defaultdict(list)
        for i,r,w,d in rows:g[i].append((r,w,d['instructions'],d['prompt+plan'],d['session_ctx'],d['env']))
        for i,v in list(g.items())[:5]:print('   ',i,sorted(v))
        tot=[(sum(d[k] for k in keys if k not in('memory','dyn_system')),w-5308) for _,_,w,d in rows]
        # OLS slope on message chars
        mx=st.mean(a for a,_ in tot);my=st.mean(b for _,b in tot)
        sl=sum((a-mx)*(b-my) for a,b in tot)/sum((a-mx)**2 for a,_ in tot);print('   msgs: mean chars',mx,'mean tok',my,'chars/token',mx/my,'slope tok/char',sl)
