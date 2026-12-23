"""Wall and dollar share of test commands in the campaign (45 flowai + 45 baseline sessions)."""
import sys,random,statistics as st
sys.path.insert(0,'/private/tmp/claude-501/s/019009806038/scratchpad/lab')
from ledger import cost,P
from tests import *
R=tests();X_=X
# --- chars per token, fitted on calls whose results are the only context growth
num=den=0
for x in X:
    cs=x['calls'];by=collections.defaultdict(list)
    for u in x['uses']:by[u['mid']].append(u)
    for a,b in zip(cs,cs[1:]):
        ch=sum(len(u.get('out','')) for u in by[a['id']])
        d=(b['r']+b['w1']+b['w5']+b['inp'])-(a['r']+a['w1']+a['w5']+a['inp'])-a['out']
        if ch>4000 and d>0:num+=ch;den+=d
CPT=num/den;print('chars per token (results > 4000 chars): %.2f'%CPT)
def norm(r):
    return tuple(sorted(re.sub(r'\s+',' ',re.sub(r'(--tb=\S+|-q+|-v+|-rfE|-rf|-ra|--no-header|-p no:cacheprovider|-W \S+|--color=\S+|-x)(?=\s|$)','',s)).strip() for s in r['segs']))
def analyse(run):
    rs=[r for r in R if r['run']==run]
    walls={(x['inst'],x['rep']):x['wall']/1000 for x in X if x['run'][20:]==run}
    W=sum(walls.values())
    mainr=[r for r in rs if r['role']=='main']
    blk=sum(r['dur']or 0 for r in mainr)
    o={'sessions':len(walls),'wall_min':W/60,'test_cmds':sum(bool(r['segs']) for r in rs),'invocations':sum(len(r['segs']) for r in rs),'full':sum(r['scopes'].count('full') for r in rs),
       'blocked_min':blk/60,'blocked_share':blk/W,'wait_only_min':sum(r['dur']or 0 for r in mainr if not r['segs'])/60,'parent_cmds':sum(r['parent'] and bool(r['segs']) for r in rs),'parent_min':sum(r['dur']or 0 for r in mainr if r['segs'] and r['parent'])/60}
    seen={};rep=[];
    for r in rs:
        if not r['segs'] or r['mut'] or any('$' in s for s in r['segs']):continue
        k=(r['xi'],r['state'],norm(r),r['parent'])
        if k in seen:rep.append(r)
        seen[k]=1
    o['repeat_cmds']=len(rep);o['repeat_min']=sum(r['dur']or 0 for r in rep if r['role']=='main')/60
    # dollars
    out_tok=0
    D=collections.Counter()
    repid={id(r) for r in rep}
    bycall=collections.defaultdict(list)
    for r in rs:bycall[(r['xi'],r['mid'])].append(r)
    ntools=collections.Counter((xi,u['mid']) for xi,x in enumerate(X) for u in x['uses'])
    for (xi,mid),lst in bycall.items():
        cs=X[xi]['calls'];idx=next((i for i,c in enumerate(cs) if c['id']==mid),None)
        if idx is None:continue
        c=cs[idx];after=len(cs)-idx-1;wp=P['w1'] if X[xi]['role']=='main' else P['w5']
        for r in lst:
            tk=(r['out'])/CPT;res=tk*(wp+P['r']*max(0,after-1))/1e6
            cmdt=len(r['cmd'])/3.0;cmdc=cmdt*(P['out']+wp+P['r']*max(0,after-1))/1e6
            only=len(lst)==ntools[(xi,mid)] and not r['mut']
            rt=(c['r']*P['r']+c['out']*P['out'])/1e6/len(lst)-cmdt*P['out']/1e6 if only else 0
            rt=max(rt,0);tot=res+cmdc+rt
            D['output text']+=res;D['round trips']+=rt;D['command text']+=cmdc;D['all']+=tot
            if not r['segs']:D['wait loops']+=tot
            if r['segs'] and r['parent']:D['parent/baseline runs']+=tot
            if id(r) in repid:D['repeats']+=tot;D['repeats: output text']+=res
            if 'full' in r['scopes']:D['full-suite runs']+=tot
            out_tok+=tk
    o['out_tokens']=out_tok
    ds=sorted(r['dur'] for r in rs if r['segs'] and r['dur'] is not None);o['dur_median_s']=st.median(ds);o['dur_p90_s']=ds[int(.9*len(ds))];o['dur_max_s']=ds[-1]
    ou=sorted(r['out'] for r in rs if r['segs']);o['outchars_median']=st.median(ou);o['outchars_p90']=ou[int(.9*len(ou))]
    ph=collections.defaultdict(lambda:[0,0.0])
    for r in rs:ph[r['phase']][0]+=1;ph[r['phase']][1]+=(r['dur']or 0)/60
    print('==',run);print({k:round(v,2) for k,v in o.items()});print({k:round(v,2) for k,v in D.items()});print('by phase',{k:(v[0],round(v[1])) for k,v in ph.items()})
    over=[d for d in ds];print('cmds >60s',sum(d>60 for d in over),'>120s',sum(d>120 for d in over),'>300s',sum(d>300 for d in over),'min in >120s cmds',round(sum(d for d in over if d>120)/60),'excess over 120s min',round(sum(d-120 for d in over if d>120)/60))
if __name__=='__main__':
    for r in('flowai','baseline','flowai-record','flowai-record2'):analyse(r)
