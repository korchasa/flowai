"""Final live analysis over all reps: cost ratios, and a split of the saving by method using recorded tokens."""
import json,glob,os,re,collections,statistics as st,math,sys,datetime as D
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import ledger
from ledger import usage_calls,cost,STORE
from phases import role
L='/private/tmp/claude-501/s/019009806038/scratchpad/live/'
ts=lambda x:D.datetime.fromisoformat(x.replace('Z','+00:00')).timestamp()
def live():
    m={}
    for f in glob.glob(L+'*-*/rep*/*/*/*.metrics.json'):
        p=f[len(L):].split('/');j=json.load(open(f));m[(p[3],j['inputTokens'],j['outputTokens'])]=(p[0],int(p[1][3:]),j)
    out={}
    for d in os.listdir(STORE):
        cp=STORE+d+'/claude-projects';inst=re.sub(r'-[0-9a-f]{8}$','',d)
        if not os.path.isdir(cp) or not any(k[0]==inst for k in m):continue
        fs=[(f,usage_calls(f)) for f in glob.glob(cp+'/**/*.jsonl',recursive=True)]
        k=(inst,sum(c['inp']+c['r']+c['w1']+c['w5'] for _,cs in fs for c in cs),sum(c['out'] for _,cs in fs for c in cs))
        if k in m:out[(m[k][0],inst,m[k][1])]=dict(files=fs,cost=sum(cost(c) for _,cs in fs for c in cs),wall=m[k][2]['wallClockMs']/6e4)
    return out
def ttl_net(cs):
    """$ saved by 5m against the same calls at 1h: cheaper writes minus rewrites after a gap over 300 s."""
    s=ex=0
    for i,c in enumerate(cs):
        w=c['w5'];re_=0
        if i and ts(c['ts'])-ts(cs[i-1]['ts'])>300:
            p=cs[i-1];re_=max(0,min(w,p['r']+p['w5']+p['w1']-c['r']));ex+=re_>1000
        s+=(w-re_)*1.5/1e6-re_*(2.5-.1)/1e6
    return s,ex
if __name__=='__main__':
    V=live();old=collections.defaultdict(list)
    for s in ledger.load():
        if 'record' not in s['run']:old[(s['arm'],s['inst'])].append(s['cost'])
    by=collections.defaultdict(lambda:collections.defaultdict(list))
    for (c,i,r),v in V.items():by[c][i].append(v['cost'])
    for c in sorted(by):
        arm=c.split('-')[1];lg=[math.log(st.mean(x)/st.mean(old[(arm,i)])) for i,x in by[c].items()]
        print(f"{c:14} sessions {sum(map(len,by[c].values()))} instances {len(lg)} sum ${sum(sum(x) for x in by[c].values()):.2f} ratio to October {math.exp(st.mean(lg)):.2f}",{i.split('__')[1]:[round(y,3) for y in x] for i,x in by[c].items()})
    for a,b in(('lean-baseline','ctrl-baseline'),('med-baseline','lean-baseline'),('med-flowai','lean-flowai')):
        k=[i for i in by[a] if i in by[b]]
        if len(k)<2:continue
        lg=[st.mean(map(math.log,by[a][i]))-st.mean(map(math.log,by[b][i])) for i in k];m=st.mean(lg);se=st.stdev(lg)/len(lg)**.5
        print(a,'/',b,'instances',len(k),'ratio %.2f'%math.exp(m),'95%% CI %.2f-%.2f'%tuple(math.exp(m+z*{1:12.7,2:4.3,3:3.18,4:2.78,5:2.57}.get(len(k)-1,2)*se) for z in(-1,1)))
    for c in sorted(by):
        t=e=x=0
        for (cc,i,r),v in V.items():
            if cc!=c:continue
            for f,cs in v['files']:
                if role(f)=='main':a,b=ttl_net(cs);t+=a;x+=b
                if role(f)=='emulator':e+=sum(q['inp']*2/1e6 for q in cs if q['w1']+q['w5']==0)
        if c.startswith('ctrl'):continue
        print(c,'TTL net saved $%.3f, expiries %d, emulator no-cache saved $%.3f'%(t,x,e),'of',round(sum(sum(y) for y in by[c].values()),2))
