"""Replay every Edit/Write of a session onto base files; find when the graded code reached its final state.
Writes replay.pkl: per session a time-ordered event list + cost curve + t_final (code, non-test, non-doc files)."""
import sys,os,subprocess,tempfile,shutil,pickle,re,glob,datetime as D
sys.path.insert(0,'/private/tmp/claude-501/s/019009806038/scratchpad/lab')
from ledger import *;from phases import *
M='/private/tmp/claude-501/s/019009806038/scratchpad/m14/'
ts=lambda x:D.datetime.fromisoformat(x.replace('Z','+00:00')).timestamp()
S=pickle.load(open(M+'S.pkl','rb'))
CAND=json.load(open(M+'base.json'))
def is_test(p):
    b=p.split('/')[-1]
    return bool(re.search(r'(^|/)tests/',p) or re.match(r'^test_.*\.py$',b) or b.endswith('_test.py') or b=='conftest.py')
def is_code(p):return not is_test(p) and not re.search(r'\.(md|rst|txt|lock)$|(^|/)(docs?|documents|news|changelog(\.d)?|changes|\.changeset)/|CHANGELOG|CHANGES',p,re.I)
def sections(patch):
    out={};cur=None
    for l in patch.split('\n'):
        m=re.match(r'^diff --git a/.+? b/(.+)$',l)
        if m:cur=m[1];out[cur]=[]
        if cur:out[cur].append(l)
    return {k:'\n'.join(v) for k,v in out.items()}
def clone(s):
    repo,b=CAND[s['inst']];
    for r in sorted(glob.glob(ROOT+'pool2-claude-sonnet-*/_repo-cache/'+repo.replace('/','__'))):
        if subprocess.run(['git','-C',r,'cat-file','-e',b],capture_output=True).returncode==0:return r,b
    raise SystemExit('no clone '+s['inst'])
def final_files(s,patch):
    """code path -> (base text|None, final text|None)"""
    r,b=clone(s);d=tempfile.mkdtemp(dir=M);sec={p:x for p,x in sections(patch).items() if is_code(p)};out={}
    try:
        base={}
        for p in sec:
            g=subprocess.run(['git','-C',r,'show',f'{b}:{p}'],capture_output=True)
            base[p]=g.stdout if g.returncode==0 else None
            if base[p] is not None:os.makedirs(os.path.dirname(d+'/'+p),exist_ok=True);open(d+'/'+p,'wb').write(base[p])
        txt=[]
        for p,x in sec.items():
            if 'GIT binary patch' in x or 'Binary files' in x:continue
            txt.append(x.rstrip('\n')+'\n')
        if txt:
            g=subprocess.run(['git','apply','--unsafe-paths','--directory='+d,'-'],input=''.join(txt).encode(),capture_output=True,cwd='/')
            if g.returncode:
                g=subprocess.run(['patch','-p1','-s','-d',d],input=''.join(txt).encode(),capture_output=True)
                if g.returncode:return None,g.stdout.decode()[:300]
        for p in sec:
            f=d+'/'+p;out[p]=(base[p],open(f,'rb').read() if os.path.exists(f) else None)
        return out,None
    finally:shutil.rmtree(d)
MUT=re.compile(r'sed\s+-i|git\s+(checkout|stash|restore|apply|reset|revert|mv|rm)|write_text|\.write\(|open\([^)]*[\'"][wa]|(^|[\s;&|])(patch|mv|cp|rm|tee)\s|ruff (format|check --fix)|black |cat\s*>|>\s*[\w./-]+\.(py|js|ts|tsx|css|html|toml|json|yaml|yml)')
def run():
    out=[]
    for s in S:
        pj=ROOT+f"{s['run']}/rep{s['rep']}/{s['arm']}.jsonl";patch=''
        for l in open(pj):
            o=json.loads(l)
            if o['instance_id']==s['inst']:patch=o['model_patch']
        fin,err=final_files(s,patch) if patch.strip() else ({},None)
        ev=[];calls=[];pm={}
        for f,cs in s['files']:
            ro=role(f)
            if ro=='main':pm.update(phase_map(f))
            for c in cs:calls.append((ts(c['ts']),cost(c),ro,c))
            if ro!='main':
                if ro=='subagent':
                    for l in open(f):
                        try:o=json.loads(l)
                        except:continue
                        for b in ((o.get('message') or {}).get('content') or []) if o.get('type')=='assistant' else []:
                            if b.get('type')=='tool_use' and 'command' in (b.get('input') or {}) and MUT.search(b['input']['command']):ev.append((ts(o['timestamp']),'subbash',b['input']['command'],None))
                continue
            for l in open(f):
                try:o=json.loads(l)
                except:continue
                if o.get('type')=='assistant':
                    for b in (o['message'].get('content') or []):
                        if b.get('type')=='tool_use' and 'command' in (b.get('input') or {}):ev.append((ts(o['timestamp']),'bash',b['input']['command'],None))
                r=o.get('toolUseResult')
                if o.get('type')=='user' and isinstance(r,dict) and 'filePath' in r and ('newString' in r or 'content' in r):
                    m=re.search(r'/sandbox/(.+)$',r['filePath'])
                    if m:ev.append((ts(o['timestamp']),'edit',m[1],r))
        ev.sort(key=lambda e:e[0]);calls.sort(key=lambda c:c[0])
        state={p:(v[0]) for p,v in (fin or {}).items()};hist=[]
        if fin is not None:
            def ok():return all(state.get(p)==v[1] for p,v in fin.items()) and not any(p for p in extra)
            extra=set();cur=ok();hist=[(calls[0][0],cur)]
            for t,k,a,r in ev:
                if k!='edit' or not is_code(a):continue
                if 'newString' in r:
                    o=r.get('originalFile');b=o.encode() if o is not None else state.get(a)
                    if b is None:state[a]=None;hist.append((t,False));continue
                    os_,ns=r['oldString'].encode(),r['newString'].encode()
                    if os_ not in b:hist.append((t,None));continue
                    n=b.replace(os_,ns) if r.get('replaceAll') else b.replace(os_,ns,1)
                else:n=r['content'].encode()
                state[a]=n;hist.append((t,ok()))
        exact=bool(hist) and hist[-1][1] is True
        out.append(dict(run=s['run'],rep=s['rep'],arm=s['arm'],inst=s['inst'],solved=bool(s['solved']),wall=s['wall'],patch=patch,fin=fin,err=err,ev=ev,calls=[(t,c,ro,pm.get(x['id'],ro),[n for n,_ in x['tools']],x['out']) for t,c,ro,x in calls],hist=hist,exact=exact,state=state))
    pickle.dump(out,open(M+'replay.pkl','wb'));return out
if __name__=='__main__':
    o=run()
    for a in('baseline','flowai'):
        q=[x for x in o if x['arm']==a]
        print(a,len(q),'empty code patch',sum(not x['fin'] for x in q),'apply err',sum(x['err'] is not None for x in q),'exact replay',sum(x['exact'] and bool(x['fin']) for x in q))
    for x in o:
        if x['fin'] and not x['exact']:
            mis=[p for p,v in x['fin'].items() if x['state'].get(p)!=v[1]]
            print(x['run'][20:],x['rep'],x['inst'],'solved',x['solved'],'mismatch',mis[:4],'| code edits',sum(e[1]=='edit' and is_code(e[2]) for e in x['ev']),'mut',sum(e[1]=='bash' and bool(MUT.search(e[2])) for e in x['ev']))
        if x['err']:print('ERR',x['inst'],x['err'])
