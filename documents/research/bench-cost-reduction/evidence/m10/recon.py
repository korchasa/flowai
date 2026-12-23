"""Rebuild the pre-review production files: base blob + final patch -> post file (blob id must equal the patch's), then undo review edits newest first."""
import sys,re,os,json,subprocess,tempfile,ast,hashlib
from prod import patches,cmds,is_test,R
CACHE='/Users/korchasa/www/flowai/flowai/scripts/benchmark/runs/pool2-claude-sonnet-flowai/_repo-cache/'
REPO={'anyio-1134':'agronholm__anyio','smolvm-172':'CelestoAI__SmolVM','pygraphistry-1277':'graphistry__pygraphistry','hermes-webui-1818':'nesquena__hermes-webui','pdm-3759':'pdm-project__pdm','schemathesis-3778':'schemathesis__schemathesis','virtualizarr-979':'zarr-developers__VirtualiZarr'}
CH=[('flowai',3,'anyio-1134'),('flowai',1,'smolvm-172'),('flowai',3,'smolvm-172'),('flowai',1,'pygraphistry-1277'),('flowai',1,'hermes-webui-1818'),('flowai',2,'hermes-webui-1818'),('flowai',1,'pdm-3759'),('flowai',2,'schemathesis-3778'),('flowai',2,'virtualizarr-979'),('flowai',3,'virtualizarr-979')]
OUT='/private/tmp/claude-501/s/019009806038/scratchpad/m10/recon/'
blob=lambda b:hashlib.sha1(b'blob %d\0'%len(b)+b).hexdigest()
def pairs(code):
    """(path,old,new) for constant .replace / rep / edit calls in a heredoc, in order"""
    out=[]
    for body in re.findall(r"<<\s*'?(?:EOF|E)'?\n(.*?)\n(?:EOF|E)\b",code,re.S):
        try:t=ast.parse(body)
        except SyntaxError as e:print('   syntax',e);continue
        env={};cur=None
        val=lambda n:n.value if isinstance(n,ast.Constant) else env.get(n.id) if isinstance(n,ast.Name) else None
        nodes=[n for n in ast.walk(t) if isinstance(n,(ast.Assign,ast.Call))]
        for n in sorted(nodes,key=lambda n:(n.lineno,n.col_offset if isinstance(n,ast.Assign) else 1e6-n.col_offset)):
            if isinstance(n,ast.Assign) and isinstance(n.targets[0],ast.Name) and isinstance(n.value,ast.Constant):
                env[n.targets[0].id]=n.value.value
                if n.targets[0].id=='p':cur=n.value.value
            elif isinstance(n,ast.Call):
                f=n.func;a=n.args
                if isinstance(f,ast.Name) and f.id=='rep' and len(a)==2:out.append((cur,val(a[0]),val(a[1])))
                elif isinstance(f,ast.Name) and f.id=='edit' and len(a)==3:out.append((val(a[0]),val(a[1]),val(a[2])))
                elif isinstance(f,ast.Attribute) and f.attr=='replace' and len(a)>=2 and val(a[0]) is not None and val(a[1]) is not None:out.append((cur,val(a[0]),val(a[1])))
    return out
def git(repo,*a,**k):return subprocess.run(['git','-C',CACHE+repo,*a],capture_output=True,check=True,**k).stdout
def run():
    P=patches();res={}
    for key in CH:
        run_,rep,inst=key;repo=REPO[inst];patch=P[key];d=f'{OUT}{run_}_{rep}_{inst}/';os.makedirs(d,exist_ok=True)
        secs=[x for x in re.split(r'(?=^diff --git )',patch,flags=re.M) if x.strip()]
        post={};base={}
        with tempfile.TemporaryDirectory() as tmp:
            tmp=os.path.realpath(tmp)
            keep=[]
            for x in secs:
                f=re.match(r'diff --git a/\S+ b/(\S+)',x)[1]
                if is_test(f):continue
                old,new=re.search(r'^index (\w+)\.\.(\w+)',x,re.M).groups()
                if set(old)!={'0'}:
                    base[f]=git(repo,'cat-file','blob',old);os.makedirs(os.path.dirname(f'{tmp}/{f}') or tmp,exist_ok=True);open(f'{tmp}/{f}','wb').write(base[f])
                keep.append(x)
            pf=tmp+'/.p';open(pf,'w').write('\n'.join(k.rstrip('\n') for k in keep)+'\n')
            r=subprocess.run(['git','apply',pf],cwd=tmp,capture_output=True,text=True)
            if r.returncode:print(key,'APPLY FAIL',r.stderr[:300])
            for x in keep:
                f=re.match(r'diff --git a/\S+ b/(\S+)',x)[1];new=re.search(r'^index \w+\.\.(\w+)',x,re.M)[1];b=open(f'{tmp}/{f}','rb').read();post[f]=b
                if not blob(b).startswith(new[:7]):print(key,f,'POST HASH MISMATCH',blob(b)[:10],new)
        ed=[]
        for who,ts,tool,body,rs in cmds(f'{run_}_{rep}_{inst}.txt'):
            if who!='main':continue
            if tool=='Edit' and 'has been updated' in rs or tool=='Edit' and rs.strip()=='' :
                j=json.loads(body,strict=False);ed.append((j['file_path'].split('/sandbox/')[-1],j['old_string'],j['new_string']))
            elif tool=='Bash' and re.search(r'open\(|write',body):ed+=[(p,a,b) for p,a,b in pairs(body) if p]
        pre=dict(post);log=[]
        ed=[e for e in ed if e[2]!='    provisioning_flags']  # a rep(...) guarded by 'if False' in smolvm rep 1, never executed
        for p,a,b in reversed(ed):
            if p not in pre:continue
            t=pre[p].decode()
            if b=='':
                bt=base[p].decode();i=bt.find(a);nxt=bt[i+len(a):i+len(a)+90]
                if i>=0 and t.count(nxt)==1:pre[p]=t.replace(nxt,a+nxt,1).encode()
                else:log.append((p,'DELETION needs position',a[:60]))
                continue
            if t.count(b)<1:log.append((p,'not found',b[:70]));continue
            pre[p]=t.replace(b,a,1).encode()
        for f in post:
            if pre[f]!=post[f] or any(l[0]==f for l in log):
                print(key,f,'pre',blob(pre[f])[:9],'post',blob(post[f])[:9]);
            for n,c in(('base',base.get(f,b'')),('post',post[f]),('pre',pre[f])):
                q=f'{d}{n}/{f}';os.makedirs(os.path.dirname(q),exist_ok=True);open(q,'wb').write(c)
        for l in log:print('    !',l)
        res[key]=(base,pre,post)
    return res
if __name__=='__main__':run()
