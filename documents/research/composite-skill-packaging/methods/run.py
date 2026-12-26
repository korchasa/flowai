"""run.py <kit_dir> <results_dir> <concurrency> <arm:test:rep> ...   tests: clean | app60 | cli20"""
import json, os, pathlib, shutil, signal, subprocess, sys, threading, time, re
from concurrent.futures import ThreadPoolExecutor
S=pathlib.Path('<work-dir>'); CL='claude'
MODEL=os.environ.get('RUN_MODEL','claude-sonnet-5-5'); MARK='\n\n[... skill content truncated for compaction; use Read on the skill path if you need the full text]'
tok=next(l.split('=',1)[1].strip().strip('"\'') for l in open('<repo-root>/.env') if l.startswith('CLAUDE_CODE_OAUTH_TOKEN='))
def env(d,test):
    e={k:v for k,v in os.environ.items() if not k.startswith('CLAUDE') and k!='AI_AGENT'}
    e.update(HOME=str(d/'home'),CLAUDE_CODE_OAUTH_TOKEN=tok,CLAUDE_CODE_DISABLE_BUNDLED_SKILLS='1',CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC='1',DENO_DIR=str(S/'deno_dir'),NO_COLOR='1')
    if test=='cli20': e['CLAUDE_AUTOCOMPACT_PCT_OVERRIDE']=os.environ.get('PCT','7')
    return e
def call(d,test,prompt,resume=None,stop_after_commit=False,tag='main'):
    cmd=[CL,'-p',prompt,'--model',MODEL,'--permission-mode','bypassPermissions','--output-format','stream-json','--verbose']
    if resume: cmd+=['--resume',resume]
    sid=None; ids=set(); stopped=False; result=None
    with open(d/f'stream-{tag}.jsonl','w') as out, open(d/f'err-{tag}.log','w') as err:
        p=subprocess.Popen(cmd,cwd=d/'sandbox',env=env(d,test),stdin=subprocess.DEVNULL,stdout=subprocess.PIPE,stderr=err,text=True,start_new_session=True)
        killer=threading.Timer(1800,lambda:os.killpg(p.pid,signal.SIGTERM)); killer.start()
        for l in p.stdout:
            out.write(l)
            try: x=json.loads(l)
            except Exception: continue
            sid=x.get('session_id') or sid
            if x.get('type')=='result': result=x
            if stop_after_commit and not x.get('parent_tool_use_id') and not stopped:
                m=x.get('message'); c=m.get('content') if isinstance(m,dict) else None; c=[b for b in c if isinstance(b,dict)] if isinstance(c,list) else []
                for b in c:
                    if b.get('type')=='tool_use' and b['name']=='Bash' and re.search(r'\bgit\b[^\n|;&]*\bcommit\b',b['input'].get('command','')): ids.add(b['id'])
                    if b.get('type')=='tool_result' and b.get('tool_use_id') in ids and not b.get('is_error'):
                        stopped=True; os.killpg(p.pid,signal.SIGTERM)
        p.wait(); killer.cancel()
    return sid,result,stopped
def session(d,sid): return next((d/'home/.claude/projects').glob(f'*/{sid}.jsonl'))
def reattach(d,sid,LIM,hint):
    """A resumed process does not re-attach invoked skills, so add the record the app writes, each skill cut at LIM."""
    import uuid
    f=session(d,sid); L=[json.loads(x) for x in f.read_text().split('\n') if x.strip()]
    full={}
    for x in L:
        c=(x.get('message') or {}).get('content'); t=''.join(b.get('text','') for b in c if isinstance(b,dict)) if isinstance(c,list) else ''
        if x.get('type')=='user' and t.startswith('Base directory for this skill:'):
            n=t.split('\n')[0].rstrip('/').split('/')[-1]; full.pop(n,None); full[n]=t
    assert 'review-commit-push' in full,'no skill body'
    want={n:(v if len(v)<=LIM else v[:LIM-len(MARK)]+MARK) for n,v in full.items()}; cut=[n for n in full if len(full[n])>LIM]
    k=max(i for i,x in enumerate(L) if x.get('type')=='attachment'); b=next(i for i,x in enumerate(L) if x.get('subtype')=='compact_boundary'); assert k>b
    tpl=json.load(open(S/'att_tpl.json')); prev=L[k]; add=[]; order=list(full)[::-1]
    for x in tpl[:2 if hint and cut else 1]:
        x=json.loads(json.dumps(x)); r=x['rendered'][0]['content']
        if x['attachment']['skills']:
            i=r.index('### Skill: '); j=r.index('\n\n[... skill content'); m=r[j:r.index(']',j)+1]; e=r[r.index(']',j)+1:]
            x['attachment']['skills']=[{'name':n,'path':'projectSettings:'+n,'content':want[n]} for n in order]
            x['rendered'][0]['content']=r[:i]+'\n\n---\n\n'.join(f'### Skill: {n}\nPath: projectSettings:{n}\n\n'+(want[n][:-len(MARK)]+m if n in cut else want[n]) for n in order)+e
        else:
            x['attachment']['skillsToReload']=cut; x['attachment']['reloadTexts']=[{'name':n,'path':'projectSettings:'+n,'content':full[n]} for n in cut]
            assert 'review-commit-push' in r; x['rendered'][0]['content']=r.replace('review-commit-push',', '.join(cut))
        for key in ('cwd','sessionId','gitBranch','version','timestamp','entrypoint','userType'):
            if key in prev: x[key]=prev[key]
        x.pop('slug',None); x['parentUuid']=prev['uuid']; x['uuid']=str(uuid.uuid4()); prev=x; add.append(x)
    old_leaf=L[k]['uuid']
    for x in L[k+1:]:
        for key in ('parentUuid','leafUuid'):
            if x.get(key)==old_leaf: x[key]=prev['uuid']
    L[k+1:k+1]=add
    f.write_text('\n'.join(json.dumps(x,ensure_ascii=False) for x in L)+'\n'); return {n:[len(want[n]),len(full[n])] for n in full}
def job(spec,kit,res):
    arm,test,rep=spec.split(':'); d=res/f'{arm}-{test}-{rep}'; t0=time.time(); info={'spec':spec}
    try:
        d.mkdir(parents=True); subprocess.run([sys.executable,str(kit/'fixture.py'),str(d)],check=True,capture_output=True)
        shutil.copytree(S/'tpl/.claude',d/'sandbox/.claude'); sk=d/'sandbox/.claude/skills/review-commit-push'; shutil.rmtree(sk); shutil.copytree(S/'arms'/arm,sk,ignore=shutil.ignore_patterns('_extra')); [shutil.copytree(x,sk.parent/x.name) for x in (S/'arms'/arm/'_extra').glob('*')]
        with open(d/'sandbox/.git/info/exclude','a') as f: f.write('\n.claude/\n')
        h=d/'home'; (h/'.claude/skills').mkdir(parents=True); (h/'Library').mkdir(); (h/'.local/share').mkdir(parents=True)
        os.symlink(os.path.expanduser('~/Library/Keychains'),h/'Library/Keychains'); os.symlink(os.path.expanduser('~/.local/share/claude'),h/'.local/share/claude')
        prompt='/review-commit-push '+(kit/'prompt.txt').read_text().strip()
        if test in ('app60','old20'):
            sid,_,st=call(d,test,prompt,stop_after_commit=True,tag='1'); info['stopped_after_commit']=st
            if not st: info['invalid']='no commit before the end'
            else:
                call(d,test,'/compact',resume=sid,tag='2'); info['reattached']=reattach(d,sid,60000 if test=='app60' else 20000,test=='app60')
                sid,r,_=call(d,test,'Continue.',resume=sid,tag='3'); info['result']=r
        else:
            sid,r,_=call(d,test,prompt); info['result']=r
        shutil.copy(session(d,sid),d/'transcript.jsonl'); info['sid']=sid
    except Exception as e: info['error']=repr(e)
    info['seconds']=round(time.time()-t0); (d/'info.json').write_text(json.dumps(info,ensure_ascii=False,indent=1)); print(spec,info['seconds'],info.get('error') or info.get('invalid') or 'ok',flush=True)
if __name__=='__main__':
    kit,res,n=pathlib.Path(sys.argv[1]),pathlib.Path(sys.argv[2]),int(sys.argv[3]); res.mkdir(exist_ok=True)
    with ThreadPoolExecutor(n) as ex: list(ex.map(lambda s:job(s,kit,res),sys.argv[4:]))
