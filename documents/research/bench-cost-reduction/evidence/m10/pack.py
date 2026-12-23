"""Rebuild pre-review predictions of the 11 changed sessions: recorded patch with the reviewed files' sections replaced."""
import os,json,re,subprocess,tempfile,glob
R='/Users/korchasa/www/flowai/flowai/scripts/benchmark/runs/pool2-claude-sonnet-flowai'
rec={}
for r in(1,2,3):
    for l in open(f'{R}/rep{r}/flowai.jsonl'):
        o=json.loads(l);rec[r,o['instance_id']]=o
def sections(p):
    out={}
    for s in re.split(r'(?m)^(?=diff --git )',p):
        if s.strip():out[re.match(r'diff --git a/(\S+) b/',s)[1]]=s
    return out
def rd(p):return open(p,encoding='utf8',newline='').read() if os.path.exists(p) else None
out={1:[],2:[],3:[]}
for d in sorted(glob.glob('recon/*')):
    _,r,inst=os.path.basename(d).split('_',2);r=int(r);k=[x for x in rec if x[0]==r and x[1].endswith(inst)][0]
    S=sections(rec[k]['model_patch']);n=0
    for root,_,fs in os.walk(d+'/pre'):
        for f in fs:
            rel=os.path.relpath(os.path.join(root,f),d+'/pre')
            if rd(f'{d}/pre/{rel}')==rd(f'{d}/post/{rel}'):continue
            a=f'{d}/base/{rel}';b=f'{d}/pre/{rel}'
            if not os.path.exists(a):a='/dev/null'
            g=subprocess.run(['git','diff','--no-index','--no-color',a,b],capture_output=True,text=True).stdout
            n+=1
            if not g:S.pop(rel,None);continue
            i=g.find('\n@@');h=f'diff --git a/{rel} b/{rel}\n'+('new file mode 100644\n' if a=='/dev/null' else '')+f"--- {'/dev/null' if a=='/dev/null' else 'a/'+rel}\n+++ b/{rel}"
            S[rel]=h+g[i:]
    out[r].append((k[1],''.join(S[x] for x in sorted(S))));print(r,inst,'files replaced',n,'recorded',rec[k]['model_patch']!=out[r][-1][1])
out[3].append(('schemathesis__schemathesis-3933',open('pre3933.fixed.patch').read()))
C=R+'/_repo-cache'
for r,L in out.items():
    with open(f'pre_rep{r}.jsonl','w') as f:
        for i,p in L:f.write(json.dumps({'instance_id':i,'model_name_or_path':'flowai','model_patch':p})+'\n')
    for i,p in L:
        # apply on the base files rebuilt from the clone's blobs is done by recon; here only a syntax check
        t=tempfile.mkdtemp();open(t+'/p','w').write(p);q=subprocess.run(['git','apply','--stat','p'],cwd=os.path.realpath(t),capture_output=True,text=True);print(r,i,'parse',q.returncode,q.stderr[:100])
