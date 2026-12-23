import re,json,collections,statistics as st
import rel
from rel import rows,S
from rogue import Q
from ledger import *
from phases import role
print("=======MORE")
# carry cost of reports in main context
car=0;tok=0
for r in rows:
    n=len(r['returned'])/3.0  # chars/token approx for newer tokenizer
    calls=len({o['message']['id'] for o in r['after'] if o.get('type')=='assistant'})
    c=n*(4+0.1*max(0,calls-1))/1e6;car+=c;tok+=n;r['carry']=c
print('report tokens',tok,'carry $%.2f'%car,{t:round(sum(r['carry'] for r in rows if r['t']==t),2) for t in('surface-scout','plan-critic','console-expert')})
# scout block persisted in task file
n=0
for r in Q:
    a=json.dumps([o.get('message') for o in r['after']],ensure_ascii=False)
    r['pers']='Affected Surface' in a;n+=r['pers']
print('scouts followed by an Affected Surface section',n,'of',len(Q))
# console task kinds
C=collections.Counter()
for r in rows:
    if r['t']!='console-expert':continue
    k='suite' if re.search(r'pytest|unittest|test suite|run_?tests|make test|tox',r['prompt'],re.I) else 'hygiene'
    if re.search(r'hygiene|TODO',r['prompt'],re.I): k='hygiene' if k=='hygiene' else 'suite+hygiene' if len(re.findall('pytest',r['prompt']))>0 and 'TODO' in r['prompt'] else k
    re_run=any(b.get('type')=='tool_use' and b['name']=='Bash' and re.search(r'pytest',b['input'].get('command','')) for o in r['after'] if o.get('type')=='assistant' for b in o['message']['content'])
    C[(k,'main ran pytest after',re_run)]+=1
print(C)
# main calls right after rogue that check/undo
# source files first surfaced by scout
ss=[r for r in Q if r.get('sn')]
print('sessions with >=1 source file of the patch first named by scout',len(ss),'files',sum(len(r['sn']) for r in ss),'of source files in patches',)
# noise floor
def se(run):
    g=collections.defaultdict(list)
    for s in load():
        if s['run']==run:g[s['inst']].append(int(bool(s['solved'])))
    v=sum((len(x)/(len(x)-1))*(sum(x)/len(x))*(1-sum(x)/len(x))/len(x) for x in g.values() if len(x)>1)/len(g)**2
    return {k:v for k,v in g.items()},v**.5
g,e=se('pool2-claude-sonnet-flowai');print('flowai SE of resolve rate',round(e,3),'MDE 80%% two runs %.3f'%(2.8*2**.5*e),'tasks of 45: %.1f'%(45*2.8*2**.5*e));print({k:sum(v) for k,v in g.items()})
for run in('pool2-claude-sonnet-flowai-record','pool2-claude-sonnet-flowai-record2'):
    g,e=se(run);print(run,{k:v for k,v in g.items()},round(e,3))
R=[s for s in load() if s['run'].startswith('pool2-claude-sonnet-flowai-record')]
for run in sorted({s['run'] for s in R}):
    x=[(f,cs) for s in R if s['run']==run for f,cs in s['files'] if role(f)=='subagent' and cs]
    print(run,'subagents',len(x),'$%.2f'%sum(cost(c) for f,cs in x for c in cs),collections.Counter(json.load(open(f[:-6]+'.meta.json'))['agentType'] for f,_ in x))
    import rep
    y=[f for f,cs in x if json.load(open(f[:-6]+'.meta.json'))['agentType']=='surface-scout'];print('  scouts without Surface section',sum('## Surface' not in rep.report(f) for f in y),len(y))
print('sessions at budget with subagent time share',)
