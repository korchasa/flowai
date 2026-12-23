"""Classify each commit since 2026-06-01 (atoms exist) by the earliest benchmark phase its shipped core change can reach. Read-only git."""
import subprocess,re,collections
R='/Users/korchasa/www/flowai/flowai'
def g(*a):return subprocess.run(['git','-C',R,*a],capture_output=True,text=True,check=True).stdout
def phase(p):
    if '/acceptance-tests/' in p or p.endswith('_test.ts') or not p.startswith('framework/'):return None
    m=re.match(r'framework/atoms/([\w-]+)\.md',p) or re.match(r'framework/core/(?:skills|commands)/([\w-]+)/',p)
    if m:
        n=m[1].replace('flowai-','')
        if n in('plan','write-gods-tasks'):return 0
        if n=='implement':return 1
        if n=='review':return 2
        return 3
    m=re.match(r'framework/core/agents/([\w-]+)\.md',p)
    if m:
        n=m[1].replace('flowai-','')
        return {'surface-scout':0,'plan-critic':1,'console-expert':2,'diff-specialist':2}.get(n,3)
    if p.startswith('framework/core/assets/') or p.startswith('framework/core/hooks/') or p.startswith('framework/core/scripts/'):return 0
    if p.startswith('framework/composites'):return 3
    return None
def fm(rev,p):
    r=subprocess.run(['git','-C',R,'show',f'{rev}:{p}'],capture_output=True,text=True)
    if r.returncode:return None
    m=re.match(r'---\n(.*?)\n---',r.stdout,re.S);t=m[1] if m else ''
    d=re.search(r'(?ms)^(?:name|description):.*?(?=^\w[\w-]*:|\Z)',t);return ''.join(re.findall(r'(?ms)^(?:name|description):.*?(?=^\w[\w-]*:|\Z)',t))
NAMES={0:'plan or session start',1:'implement or later',2:'review only',3:'not used by the benchmark'}
def classify(a,b):
    files=[l.split('\t')[-1] for l in g('diff','--name-only',a,b,'--','framework').splitlines()]
    ph=[(phase(f),f) for f in files];ph=[x for x in ph if x[0] is not None]
    if not ph:return None,None,[]
    len_=min(x[0] for x in ph)
    listing=any(f.endswith('.md') and ('SKILL.md' in f or '/agents/' in f or '/atoms/' in f or '/composites/' in f) and fm(a,f)!=fm(b,f) for _,f in ph)
    return len_,(0 if listing else len_),sorted({f for _,f in ph})
if __name__=='__main__':
    L=collections.Counter();St=collections.Counter();det=[]
    for l in g('log','--no-merges','--since=2026-06-01','--format=%h|%ad|%s','--date=short','--','framework').splitlines():
        h,d,s=l.split('|',2);a,b,f=classify(h+'^',h)
        if a is None:continue
        L[a]+=1;St[b]+=1;det.append((d,h,a,b,s[:70]))
    n=sum(L.values());print('commits touching installed core content',n)
    for k in range(4):print(NAMES[k],'body-only rule',L[k],'%.0f%%'%(100*L[k]/n),'| strict (listing text counts as session start)',St[k],'%.0f%%'%(100*St[k]/n))
    for x in det:
        if x[2] in(1,2):print(*x)
    # batches: release tags
    tags=[t for t in g('tag','--sort=creatordate','--merged','HEAD').split() if re.match(r'v\d',t)]
    dates=dict(x.split('|') for x in g('for-each-ref','--format=%(refname:short)|%(creatordate:short)','refs/tags').splitlines())
    tags=[t for t in tags if dates[t]>='2026-06-01'];print('release tags',len(tags))
    for step in(1,3,5,10):
        c=collections.Counter();c2=collections.Counter()
        for i in range(0,len(tags)-step,step):
            a,b,f=classify(tags[i],tags[i+step])
            if a is not None:c[a]+=1;c2[b]+=1
        print('every',step,'release(s): body-only',dict(sorted(c.items())),'strict',dict(sorted(c2.items())))
    for a,b in(('9fb8be3e','afd82707'),('afd82707','eb678bba'),('eb678bba','HEAD')):
        x,y,f=classify(a,b);print('campaign step',a,b,'earliest phase',NAMES.get(x),'strict',NAMES.get(y),len(f),'files')
