from results import *
CPT=2.5
pct=lambda v,p:sorted(v)[min(len(v)-1,int(p*len(v)))]
D=collections.defaultdict(list)
for s,f,r,ev in sessions():
    for k,e in ev:
        if k=='res':D[(s['arm'],r,e['tool'])].append(e)
for k,v in sorted(D.items(),key=lambda z:-sum(e['chars'] for e in z[1]))[:16]:
    c=[e['chars'] for e in v];print(k,len(v),'sum kch',sum(c)//1000,'p50/p90/p99/max',pct(c,.5),pct(c,.9),pct(c,.99),max(c),'err',sum(e['err'] for e in v))
b=[e for k,v in D.items() if k[2]=='Bash' for e in v]
print('Bash results by size, share of chars')
T=sum(e['chars'] for e in b)
for lo,hi in((0,1e3),(1e3,2e3),(2e3,4e3),(4e3,8e3),(8e3,16e3),(16e3,1e9)):
    x=[e for e in b if lo<=e['chars']<hi];print(int(lo),len(x),round(sum(e['chars'] for e in x)/T,3),'err',sum(e['err'] for e in x))
print('persisted',sum('persisted-output' in e['text'] for e in b),'trunc',sum('truncated' in e['text'][-6000:] and e['err'] for e in b))
def kind(cmd):
    c=cmd
    if re.search(r'\bpytest\b|\bunittest\b|runtests|\btox\b|\bnox\b',c):return 'test'
    if re.search(r'\bpip\b|\buv\b (pip|sync|add)|poetry|npm ',c):return 'install'
    if re.search(r'git (diff|show|log)',c):return 'git'
    if re.search(r'\b(cat|sed -n|head|tail|nl)\b',c):return 'file-view'
    if re.search(r'\b(grep|rg|find|ls)\b',c):return 'search'
    if re.search(r'python',c):return 'python'
    return 'other'
K=collections.defaultdict(list)
for e in b:K[kind(e['input'].get('command',''))].append(e['chars'])
for k,v in sorted(K.items(),key=lambda z:-sum(z[1])):print(k,len(v),round(sum(v)/T,3),'p50/p90/max',pct(v,.5),pct(v,.9),max(v))
print('self-limited (head/tail/sed range/-q) share of test calls',sum(kind(e['input'].get('command',''))=='test' and bool(re.search(r'tail|head|-q',e['input'].get('command',''))) for e in b)/max(1,len(K['test'])))
