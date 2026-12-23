"""Split review-turn writer commands into: prod (names a production file of the final patch or a repo source path), other (test/doc/tmp)."""
import re,os,json
from mut import PAT,R
RUN='/Users/korchasa/www/flowai/flowai/scripts/benchmark/runs/'
def is_test(p):
    if re.search(r'(^|/)tests/',p):return True
    b=p.split('/')[-1];return bool(re.match(r'test_.*\.py$',b) or b.endswith('_test.py') or b=='conftest.py')
def patches():
    o={}
    for run in('flowai','flowai-record','flowai-record2'):
        for rep in(1,2,3):
            f=f'{RUN}pool2-claude-sonnet-{run}/rep{rep}/flowai.jsonl'
            if not os.path.exists(f):continue
            for l in open(f):
                j=json.loads(l);o[(run,rep,j['instance_id'].split('__')[1])]=j['model_patch']
    return o
def cmds(f):
    who='main'
    for part in re.split(r'\n(?=>>> |--- TEXT|######## SUBAGENT)',open(R+f).read()):
        if part.startswith('########'):who='sub'
        if part.startswith('>>> '):
            head,_,res=part.partition('\n<<< ');sp=head.split(' ',3)
            yield who,sp[1],sp[2],sp[3] if len(sp)>3 else '',res
if __name__=='__main__':
    P=patches();prod=open('prod.txt','w');oth=open('other.txt','w');tot={}
    for f in sorted(os.listdir(R)):
        run,rep,inst=f[:-4].split('_',2);p=P.get((run,int(rep),inst),'')
        files=re.findall(r'^diff --git a/.+? b/(.+)$',p,re.M);pf=[x for x in files if not is_test(x)]
        n=0
        prod.write(f'\n================ {f} files={files}\n');oth.write(f'\n================ {f}\n')
        for who,ts,tool,body,res in cmds(f):
            w=tool in('Edit','Write') or (tool.lower()=='bash' and PAT.search(body))
            if not w:continue
            hit=[x for x in pf if x in body or (tool!='Bash' and x.split('/')[-1] in body)]
            if hit:n+=1;prod.write(f'\n@@ {who} {ts} {tool} {hit}\n{body}\n<<< {res[:700]}\n')
            else:oth.write(f'\n@@ {who} {ts} {tool}\n{body[:900]}\n')
        tot[f]=(n,len(pf),len(files))
    for k,v in tot.items():print(k,v)
