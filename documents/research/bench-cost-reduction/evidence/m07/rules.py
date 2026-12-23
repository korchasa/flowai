import json,re,statistics as st
C=json.load(open('calls.json'))
def asks(m):
    t=re.sub(r'```.*?```','',m,flags=re.S);tail=t[-1500:]
    return bool(re.search(r'\?\s*(\*|$|\n)|please confirm|say so and|tell me (which|whether)|reply with|let me know|waiting for|your (choice|decision|call|pick)',tail,re.I))
for name,sel,routine in (('baseline seq any',lambda o:o['arm']=='baseline','DONE'),('flowai seq>0',lambda o:o['arm']=='flowai' and o['seq']>0,'REVIEW')):
    X=[o for o in C if sel(o)];tp=sum(asks(o['msg']) and o['decision']!=routine for o in X);fp=sum(asks(o['msg']) and o['decision']==routine for o in X);fn=[(o['inst'],o['rep'],o['decision'],o['msg'][-200:]) for o in X if not asks(o['msg']) and o['decision']!=routine]
    print(name,len(X),'asks&nonroutine',tp,'asks&routine(LLM still called)',fp,'MISSED nonroutine',fn)
# fit tokens = a + b*chars
import itertools
for arm in('flowai','baseline'):
    P=[(len(o['issue'])+len(o['msg']),o['u']['w1']) for o in C if o['arm']==arm];n=len(P);mx=sum(p[0] for p in P)/n;my=sum(p[1] for p in P)/n
    b=sum((x-mx)*(y-my) for x,y in P)/sum((x-mx)**2 for x,_ in P);a=my-b*mx
    print(arm,'fixed tokens %.0f, tok/char %.3f; fixed share %.0f%%'%(a,b,100*a/my),'instr chars',len(next(o for o in C if o['arm']==arm)['prompt'].split('[user]')[0]))
F=[o for o in C if o['run']=='pool2-claude-sonnet-flowai' and o['seq']==0]
print('gate replies: bullets median',st.median(len(re.findall(r'(?m)^\s*(?:-|\d+\.)\s',o['reply'])) for o in F),'chars',st.median(len(o['reply']) for o in F))
con={'geopython__pygeoapi-2338','mempalace__mempalace-1004','nesquena__hermes-webui-1818','pdm-project__pdm-3759','pennylaneai__pennylane-9298','schemathesis__schemathesis-3933'}
K=[o for o in C if o['run'] in('pool2-claude-sonnet-flowai','pool2-claude-sonnet-baseline')]
for arm in('flowai','baseline'):
    X=[o for o in K if o['arm']==arm and o['inst'] in con];print(arm,'calls in the 6 contested instances',len(X),{d:sum(o['decision']==d for o in X) for d in('AUTHORIZE','REVIEW','REPLAN','ANSWER','DONE')})
p={'geo':6/9,'hermes':1/3,'pdm':1/3,'penny':1/3,'s3933':1/3,'nicegui':1/9}
s=sum(3*2*v*(1-v) for v in p.values());print('verdict changes expected from a full independent redraw of 45 flowai sessions %.1f; SD of solves %.2f'%(s,(s/2)**.5));print({d:round(s*d,2) for d in(.02,.05,.1,.2)})
print('email in prompts',sum('@icloud' in o['prompt'] or 'userEmail' in o['prompt'] for o in C),'home path',sum('/Users/' in o['prompt'] for o in C),'other addresses',{m for o in C for m in re.findall(r'[\w.+-]+@[\w-]+\.\w+',o['prompt'])})
