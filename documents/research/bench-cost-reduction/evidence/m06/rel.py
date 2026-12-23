import json,re,os,glob,collections,statistics as st,datetime as D
from price import rows,S
from rep import text,prompt,report
from phases import role,phase_map
from ledger import cost
R='/Users/korchasa/www/flowai/flowai/scripts/benchmark/runs/pool2-claude-sonnet-flowai/'
ts=lambda x:D.datetime.fromisoformat(x.replace('Z','+00:00')).timestamp()
def patch(s):
    for f in glob.glob(R+f"rep{s['rep']}/**/*.jsonl",recursive=True):
        for l in open(f):
            o=json.loads(l)
            if o.get('instance_id')==s['inst'] and 'model_patch' in o:return o['model_patch'] or ''
    return None
WR=re.compile(r"(\bsed -i|\bperl -[a-z]*i|write_text|open\([^)]*['\"][wa]['\"]|git apply|\bpatch -p|\btee\s+(?!/tmp|/dev)|cat\s*>+\s*(?!/tmp|/dev|\"?\$)|\.write\()")
def bash(f):
    out=[]
    for l in open(f):
        o=json.loads(l)
        if o.get('type')=='assistant':
            for b in o['message'].get('content') or []:
                if isinstance(b,dict) and b.get('type')=='tool_use' and b['name']=='Bash':out.append(b['input'].get('command',''))
    return out
def main_events(s):
    f=[f for f,cs in s['files'] if role(f)=='main' and cs]
    return f
res=[]
for r in rows:
    s=r['s'];mf=[f for f in main_events(s)]
    tid=json.load(open(r['f'][:-6]+'.meta.json'))['toolUseId']
    main=[f for f in mf if tid in open(f).read()]
    r['prompt']=prompt(r['f']);r['report']=report(r['f']);r['writes']=[c for c in bash(r['f']) if WR.search(c)]
    if not main: r['main']=None;continue
    r['main']=main[0];L=[json.loads(l) for l in open(main[0])]
    before='';after=[];st_=0;t0=t1=None;pm=phase_map(main[0])
    for o in L:
        c=(o.get('message') or {}).get('content')
        if o.get('type')=='assistant' and isinstance(c,list):
            for b in c:
                if b.get('type')=='tool_use' and b['id']==tid:st_=1;t0=o['timestamp'];r['phase']=pm.get(o['message']['id'])
        if o.get('type')=='user' and isinstance(c,list) and any(b.get('type')=='tool_result' and b.get('tool_use_id')==tid for b in c):
            st_=2;t1=o['timestamp'];
            for b in c:
                if b.get('type')=='tool_result' and b.get('tool_use_id')==tid:
                    x=b.get('content');r['returned']=x if isinstance(x,str) else '\n'.join(y.get('text','') for y in x if y.get('type')=='text')
            continue
        if st_<2: before+=json.dumps(c,ensure_ascii=False) if c else ''
        else: after.append(o)
    r['before']=before;r['after']=after;r['dur']=ts(t1)-ts(t0) if t0 and t1 else None;r['pm']=pm
if __name__=='__main__':
    print('no main',sum(r['main'] is None for r in rows))
    for t in('surface-scout','plan-critic','console-expert'):
        Q=[r for r in rows if r['t']==t and r['main']]
        d=[r['dur'] for r in Q if r['dur']]
        print(t,len(Q),'phase',collections.Counter(r.get('phase') for r in Q),'dur med %.0fs sum %.0f min'%(st.median(d),sum(d)/60),'report chars med',st.median(len(r.get('returned','')) for r in Q),'writers',sum(bool(r['writes']) for r in Q))
    print('total session wall min',sum(s['wall'] for s in S)/6e4)
    # scout: novelty
    P={}
    pathre=re.compile(r'[\w./-]+\.(?:py|sh|md|rst|toml|yml|yaml|json|cfg|js|ts|pyi|txt|html|css|jinja2?)\b')
    novel=[];patchnew=0;patchtot=0;sess=0;det=[]
    for r in rows:
        if r['t']!='surface-scout' or not r['main']:continue
        s=r['s'];p=patch(s)
        files=set(re.findall(r'^diff --git a/(\S+)',p or '',re.M))
        rep=r.get('returned','');named={x.strip('./') for x in pathre.findall(rep) if '/' in x and 'sandbox' not in x}
        nov={x for x in named if x not in r['before'] and os.path.basename(x) not in r['before']}
        src={f for f in files if not re.search(r'(^|/)(tests?|docs?)/|CHANGELOG|README|\.md$|\.rst$',f)}
        pn={f for f in files if os.path.basename(f) in rep and os.path.basename(f) not in r['before']}
        sn=pn&src
        novel.append((len(named),len(nov)));patchtot+=len(files);patchnew+=len(pn);det.append((s['inst'],s['rep'],s['solved'],len(files),len(src),sorted(pn)))
        r['pn']=pn;r['sn']=sn
    print('scout named/novel paths med',st.median(a for a,b in novel),st.median(b for a,b in novel),'patch files',patchtot,'first surfaced by scout',patchnew,'source',sum(len(r.get('sn',())) for r in rows),'sessions with any',sum(bool(x[5]) for x in det))
    for x in det:
        if x[5]:print('  ',x)
    # writers
    for r in rows:
        if r['writes'] or 'by editing the source' in r['prompt'][:400]:
            print('W',r['t'],r['s']['inst'],r['s']['rep'],'solved',r['s']['solved'],'fixprompt','by editing the source' in r['prompt'],'writes',len(r['writes']),'|',(r['writes'] or [''])[0][:160].replace('\n','\\n'),'| REP:',r['report'][:120].replace('\n',' '))
    # critic
    print('critic')
    for r in rows:
        if r['t']!='plan-critic' or not r['main']:continue
        rep=r['returned'];ed=0
        for o in r['after']:
            if o.get('type')=='assistant' and r['pm'].get(o['message']['id'])==r['phase']:
                for b in o['message']['content']:
                    if b.get('type')=='tool_use' and b['name'] in('Edit','Write') and 'documents/tasks' in json.dumps(b['input']):ed+=1
                    if b.get('type')=='tool_use' and b['name']=='Bash' and 'documents/tasks' in b['input'].get('command','') and WR.search(b['input']['command']):ed+=1
        print('  ',r['s']['inst'],r['s']['rep'],'blocking',len(re.findall('BLOCKING',rep)),'advisory',len(re.findall('ADVISORY',rep)),'task edits after',ed,'solved',r['s']['solved'])
