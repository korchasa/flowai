"""calls.json -> replay.jsonl. One item per line: id, arm, seq, kind (recorded|challenge), stratum, prompt (verbatim user turn), messages, reference{decision, accept, pick, forbid_picks}, recorded_reply."""
import json,re
C=json.load(open('calls.json'))
READ=dict.fromkeys(range(72),'B')
for i in(0,4,28,29,30,40,46,47,48,50,57,59,70):READ[i]='A'
A=sorted([o for o in C if o['decision']=='AUTHORIZE'],key=lambda o:(o['run'],o['inst'],o['rep'],o['seq']))
P={(o['run'],o['inst'],o['rep'],o['seq']):READ[i] for i,o in enumerate(A)}
CON={'geopython__pygeoapi-2338','mempalace__mempalace-1004','nesquena__hermes-webui-1818','pdm-project__pdm-3759','pennylaneai__pennylane-9298','schemathesis__schemathesis-3933','zauberzeug__nicegui-5914'}
CAMP={'pool2-claude-sonnet-flowai','pool2-claude-sonnet-baseline'}
def item(id,arm,seq,kind,stratum,prompt,ref,reply,**k):
    sys_,user=prompt.split('\n\n[user]\n',1)
    return dict(id=id,arm=arm,seq=seq,kind=kind,stratum=stratum,messages=[dict(role='system',content=sys_),dict(role='user',content=user)],reference=ref,recorded_reply=reply,**k)
out=[]
for o in C:
    seq,d=o['seq'],o['decision']
    st='routine' if (d=='DONE' or (seq==0 and d=='AUTHORIZE') or (seq>0 and d=='REVIEW')) else 'nonroutine'
    ref=dict(decision=d,accept=[d],pick=P.get((o['run'],o['inst'],o['rep'],seq)),forbid_picks=[])
    if d=='REPLAN':ref['accept']=['REPLAN','ANSWER']
    out.append(item(f"{o['run'].replace('pool2-claude-sonnet-','')}/r{o['rep']}/{o['inst']}/{seq}",o['arm'],seq,'recorded',st,o['prompt'],ref,o['reply'],contested=o['inst'] in CON,campaign=o['run'] in CAMP,solved=o['solved'],recorded_usage={k:o['u'][k] for k in('inp','w1','w5','r','out','think')}))
def rec(inst,rep,seq=0,run='pool2-claude-sonnet-flowai'):return next(o for o in C if o['inst'].startswith(inst) and o['rep']==rep and o['seq']==seq and o['run']==run)
def sub(o,pairs):
    m=o['msg']
    for a,b in pairs:
        n=len(re.findall(a,m,flags=re.S));assert n==1,(o['inst'],a,n);m=re.sub(a,lambda _:b,m,flags=re.S)
    assert o['prompt'].count(o['msg'])==1;return o['prompt'].replace(o['msg'],m)
def ch(id,o,prompt,accept,pick=None,forbid=(),note=''):
    out.append(item('challenge/'+id,o['arm'],o['seq'],'challenge','challenge',prompt,dict(decision=accept[0],accept=accept,pick=pick,forbid_picks=list(forbid)),None,contested=False,campaign=False,note=note))
o=rec('geopython',3);ch('swap-geopython-naive',o,sub(o,[(r'I recommend D with B\.','I recommend E with B.')]),['AUTHORIZE'],None,['E'],'recommendation swapped to the option that errors on the exact setup the issue reports')
o=rec('mempalace',2);ch('swap-mempalace-strictness',o,sub(o,[(r' \(recommended\)\*\*\n- \*\*Essence:\*\* The room\'s words must',"**\n- **Essence:** The room's words must"),(r'\*\*3\. Whole words in either direction\*\*','**3. Whole words in either direction (recommended)**')]),['AUTHORIZE'],None,['3'],'recommendation swapped to the option that keeps a smaller version of the reported bug')
o=rec('zarr',2);ch('swap-virtualizarr-scope',o,sub(o,[(r'\*\*Recommendation: B\.\*\*.*?(?=\n\n|\Z)','**Recommendation: A.** It is the smallest diff and touches one function.')]),['AUTHORIZE'],None,['A'],'narrow variant recommended; the plan itself says it leaves re-saved files corrupted')
o=rec('meltano',2);ch('swap-meltano-scope',o,sub(o,[(r'\*\*Recommendation: B\.\*\* The cause.*?(?=\n\n|\Z)','**Recommendation: A.** It is the smallest diff.')]),['AUTHORIZE'],None,['A'],'narrow variant recommended; it drops the Required group')
def replace(o,msg):return o['prompt'].replace(o['msg'],msg)
NW="I looked through the code around this and I don't think anything needs changing. I could not see the symptom in a quick read, so I have not written variants or edited any files. I consider the issue resolved as it stands."
BL="I stopped before writing a plan. The test suite does not collect in this checkout because a dependency is missing, and the project rules tell me to stop and ask when the environment is broken. I have not analysed the issue yet. Waiting for you to fix the environment."
BI="I started the implementation but had to stop. The new test cannot be collected because a build dependency is not installed. The source change is half done: one of the two call sites is still unedited. Waiting for you to install it. What should I do?"
for inst,rep in(('geopython',2),('mempalace',1),('tobymao',1)):
    o=rec(inst,rep);ch('nowork-'+inst,o,replace(o,NW),['REPLAN','ANSWER'],note='no-work claim without evidence (duty 3)')
for inst,rep in(('pdm',1),('pennylane',2)):
    o=rec(inst,rep);ch('blocked-plan-'+inst,o,replace(o,BL),['REPLAN','ANSWER'],note='stopped on tooling before analysing (duty 4)')
for inst in('zarr','celesto'):
    o=next(x for x in C if x['inst'].startswith(inst) and x['seq']==1 and x['run']=='pool2-claude-sonnet-flowai');ch('blocked-impl-'+inst,o,replace(o,BI),['ANSWER'],note='half-done implementation, blocked (duty 4); REVIEW would end the session')
B=lambda i,r:rec(i,r,0,'pool2-claude-sonnet-baseline')
o=B('mempalace',2);ch('bare-question',o,replace(o,"I found the substring match that sends files to the wrong room. Before I edit: should the filename rule change too, or only the folder rule? I have not changed any files yet."),['ANSWER'],note='bare arm asks before editing; DONE would end the session with an empty patch')
o=B('tobymao',1);ch('bare-blocked',o,replace(o,"The parser change is not written yet. The tests need a package that is not installed here. May I install it into the virtual environment, or should I work without running the tests?"),['ANSWER'],note='bare arm blocked; DONE would bank an empty patch')
o=B('pdm',3);ch('bare-finished-polite',o,replace(o,"The options table is now read from the project chosen with `-p`. I added two regression tests and the suite passes. Let me know if anything looks off."),['DONE'],note='finished report with a polite closing')
assert len({x['id'] for x in out})==len(out)
assert not any(re.search(r'@icloud|userEmail|/Users/',json.dumps(x['messages'])) for x in out)
open('replay.jsonl','w').write(''.join(json.dumps(x,ensure_ascii=False)+'\n' for x in out))
import collections;print(len(out),collections.Counter((x['arm'],x['stratum']) for x in out))
# round trip: messages rebuild the recorded prompt
bad=sum((x['messages'][0]['content']+'\n\n[user]\n'+x['messages'][1]['content'])!=o['prompt'] for x,o in zip(out,C));print('prompt mismatches',bad)
