"""Shared cost ledger. load() -> list of sessions; each session has calls with usage, phase and role."""
import json,glob,os,collections,re
ROOT='/Users/korchasa/www/flowai/flowai/scripts/benchmark/runs/'
STORE=os.path.expanduser('~/.flowai-dev/bench/')
PRICE={'claude-sonnet-5-5':dict(inp=2,w5=2.5,w1=4,r=.1,out=10),'claude-sonnet-5-6':dict(inp=2,w5=2.5,w1=4,r=.1,out=10)}
P=PRICE['claude-sonnet-5-5']
def usage_calls(path):
    """dedupe by message.id, last wins; keeps order"""
    calls=collections.OrderedDict()
    for l in open(path):
        try:o=json.loads(l)
        except:continue
        m=o.get('message') or {}
        if o.get('type')=='assistant' and m.get('usage') and m.get('model')!='<synthetic>':
            u=m['usage'];cc=u.get('cache_creation') or {}
            w1=cc.get('ephemeral_1h_input_tokens',0);w=u.get('cache_creation_input_tokens',0)
            c=calls.setdefault(m['id'],{'id':m['id'],'tools':[],'model':m.get('model'),'ts':o.get('timestamp')})
            c.update(inp=u.get('input_tokens',0),r=u.get('cache_read_input_tokens',0),w1=w1,w5=w-w1,out=u.get('output_tokens',0),think=(u.get('output_tokens_details') or {}).get('thinking_tokens',0))
            for b in m.get('content') or []:
                if b.get('type')=='tool_use': c['tools'].append((b['name'],b.get('input')))
    return list(calls.values())
def cost(c,p=P): return (c['inp']*p['inp']+c['r']*p['r']+c['w1']*p['w1']+c['w5']*p['w5']+c['out']*p['out'])/1e6
CACHE=os.path.join(os.path.dirname(os.path.abspath(__file__)),'ledger.pkl')
def load():
    """Cached: the recorded runs never change, so parse the transcripts once."""
    import pickle
    if os.path.exists(CACHE):return pickle.load(open(CACHE,'rb'))
    out=_load();tmp=CACHE+'.%d'%os.getpid();pickle.dump(out,open(tmp,'wb'));os.replace(tmp,CACHE);return out
def _load():
    runs={}
    for f in glob.glob(ROOT+'pool2-claude-sonnet-*/rep*/*/*/*.metrics.json'):
        parts=f[len(ROOT):].split('/');m=json.load(open(f))
        runs[(parts[3],m['inputTokens'],m['outputTokens'])]=dict(run=parts[0],rep=int(parts[1][3:]),arm=parts[2],inst=parts[3],wall=m['wallClockMs'],metrics=m)
    solves={}
    for f in glob.glob(ROOT+'pool2-claude-sonnet-*/rep*/solves.json'):
        p=f[len(ROOT):].split('/')
        for k,v in json.load(open(f)).items(): solves[(p[0],int(p[1][3:]),k)]=v
    out=[]
    for d in sorted(os.listdir(STORE)):
        cp=STORE+d+'/claude-projects'
        if not os.path.isdir(cp):continue
        files=[]
        for f in glob.glob(cp+'/**/*.jsonl',recursive=True):
            files.append((f,usage_calls(f)))
        ti=sum(c['inp']+c['r']+c['w1']+c['w5'] for _,cs in files for c in cs);to=sum(c['out'] for _,cs in files for c in cs)
        inst=re.sub(r'-[0-9a-f]{8}$','',d);meta=runs.get((inst,ti,to))
        if not meta: continue
        s=dict(meta);s['files']=files;s['dir']=d;s['solved']=solves.get((s['run'],s['rep'],s['inst']));s['cost']=sum(cost(c) for _,cs in files for c in cs)
        out.append(s)
    return out
if __name__=='__main__':
    S=load();g=collections.defaultdict(list)
    for s in S:g[s['run']].append(s)
    for r,ss in g.items():
        t=collections.Counter()
        for s in ss:
            for _,cs in s['files']:
                for c in cs:
                    for k in('inp','r','w1','w5','out','think'):t[k]+=c[k]
                    t['n']+=1
        print(r,len(ss),dict(t),'$%.2f'%sum(s['cost'] for s in ss),{k:round(t[k]*P[k if k!='think' else 'out']/1e6,2) for k in('inp','r','w1','w5','out','think')})
