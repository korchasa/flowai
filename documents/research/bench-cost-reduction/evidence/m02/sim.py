from first import *
import statistics as st,hashlib,datetime as D
A=[s for s in S if s['run'] in('pool2-claude-sonnet-baseline','pool2-claude-sonnet-flowai')]
# static identity of tools + system across all main sessions
H=collections.Counter();CP=collections.Counter()
for s in A:
    f,_=mainf(s)[0]
    for l in open(f):
        if '"prompt_snapshot"' not in l:continue
        a=json.loads(l).get('attachment') or {}
        if a.get('tools'):
            i=[k for k,x in enumerate(a['systemPrompt']) if 'BOUNDARY' in x][0]
            H[(s['arm'],hashlib.md5(json.dumps([a['tools'],a['systemPrompt'][:i]]).encode()).hexdigest()[:8])]+=1;CP[json.dumps(a.get('cliPrefix'))]+=1
            tools=a['tools'];break
print('tools+static system hashes',H);print('cliPrefix',CP)
n=lambda t:len(json.dumps(t))
T={t['name']:n(t) for t in tools};tot=sum(T.values())
static_sys_chars=834+1565+3319+3583+648+555
tool_tok=24625-static_sys_chars/3.05
print('tool chars',tot,'est tool tokens',tool_tok,'chars/tok',tot/tool_tok)
cpt=tot/tool_tok
cuts={'Workflow':['Workflow'],'+ReportFindings,ListAgents':['Workflow','ReportFindings','ListAgents'],'+ScheduleWakeup':['Workflow','ReportFindings','ListAgents','ScheduleWakeup']}
P=dict(w=4.0,r=.1,w5=2.5)
main=[(s,cs) for s in A for f,cs in mainf(s)]
calls=lambda arm:sum(len(cs) for s,cs in main if s['arm']==arm)
def comp_events(cs):
    k=0
    for a,b in zip(cs,cs[1:]):
        if b['r']<a['r']+a['w1']-50:k+=1
    return k
ce=sum(comp_events(cs) for s,cs in main)
print('calls',calls('flowai'),calls('baseline'),'compactions',ce)
for k,v in cuts.items():
    t=sum(T[x] for x in v)/cpt;d={a:t*calls(a)*P['r']/1e6 for a in('flowai','baseline')}
    print('A',k,'tokens %.0f'%t,{a:round(x,2) for a,x in d.items()},'sum $%.2f'%sum(d.values()))
newstatic=24625-sum(T[x] for x in cuts['+ReportFindings,ListAgents'])/cpt
print('trimmed static prefix tokens %.0f; one cold write $%.3f; all 90 cold $%.2f'%(newstatic,newstatic*3.9/1e6,90*newstatic*3.9/1e6))
mem=13032/ (16719/5308)
def dyn(t,arm=None,recompact=False):
    c=0
    for s,cs in main:
        if arm and s['arm']!=arm:continue
        c+=t*P['w']+t*P['r']*(len(cs)-1)
        if recompact:c+=t*(P['w']-P['r'])*comp_events(cs)
    return c/1e6
print('B memory tokens %.0f'%mem,'flowai $%.2f baseline $%.2f'%(dyn(mem,'flowai'),dyn(mem,'baseline')))
# D: identical first request, reps 2 and 3 read instead of write
for cutm in(0,mem):
    d={}
    for arm in('flowai','baseline'):
        d[arm]=sum((cs[0]['w1']-cutm)*(P['w']-P['r']) for s,cs in main if s['arm']==arm and s['rep']>1)/1e6
    print('D sharing, memory cut',round(cutm),d,'sum',sum(d.values()))
wall=sorted(s['wall']/6e4 for s in A if s['arm']=='flowai');print('flowai wall min median/max',st.median(wall),wall[-1],'baseline max',max(s['wall']/6e4 for s in A if s['arm']=='baseline'))
# observed gap between starts of rep k and k+1 for an instance
ts=lambda x:D.datetime.fromisoformat(x.replace('Z','+00:00')).timestamp()
g=collections.defaultdict(dict)
for s,cs in main:g[(s['arm'],s['inst'])][s['rep']]=ts(cs[0]['ts'])
for arm in('flowai','baseline'):
    q=[(v[b]-v[a])/60 for (ar,i),v in g.items() if ar==arm for a,b in((1,2),(2,3))];print(arm,'gap between reps min',round(min(q)),round(st.median(q)),round(max(q)))
# cold gaps between consecutive session starts across campaign
for arm in('flowai','baseline'):
    z=sorted(ts(cs[0]['ts']) for s,cs in main if s['arm']==arm);print(arm,'max gap between session starts min',max((b-a)/60 for a,b in zip(z,z[1:])))
# product cuts
sub=[cs for s in A for f,cs in s['files'] if role(f)=='subagent' and cs]
ag=38812/2.83
print('AGENTS.md tokens %.0f main $%.2f sub $%.2f'%(ag,dyn(ag,'flowai',True),sum(ag*2.5+ag*.1*(len(cs)-1) for cs in sub)/1e6))
sk=5555/2.83;al=(7028-2734)/2.83
print('skill listing %.0f $%.2f; flowai agent listing %.0f $%.2f'%(sk,dyn(sk,'flowai'),al,dyn(al,'flowai')))
print('total campaign $%.2f'%sum(s['cost'] for s in A))
# verdict noise: record vs record2; within-campaign rep agreement
R={r:{(s['inst'],s['rep']):bool(s['solved']) for s in S if s['run'].endswith(r)} for r in('flowai-record','flowai-record2')}
k=set(R['flowai-record'])&set(R['flowai-record2']);print('record vs record2 agree',sum(R['flowai-record'][x]==R['flowai-record2'][x] for x in k),len(k),{r:sum(v.values()) for r,v in R.items()})
rr=collections.defaultdict(list)
for s in A:rr[(s['arm'],s['inst'])].append(bool(s['solved']))
for arm in('flowai','baseline'):
    p=[a==b for (x,i),v in rr.items() if x==arm for j,a in enumerate(v) for b in v[j+1:]];print(arm,'pairwise rep agreement',sum(p),len(p))
