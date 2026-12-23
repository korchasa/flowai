"""Primary-variant agreement: planner's recommendation (from msg) vs authorized variant (from reply)."""
import json,re,collections
C=json.load(open('calls.json'))
A=[o for o in C if o['decision']=='AUTHORIZE'];A.sort(key=lambda o:(o['run'],o['inst'],o['rep'],o['seq']))
READ=dict.fromkeys(range(72),'B')
for i in(0,4,28,29,30,40,46,47,48,50,57,59,70):READ[i]='A'
def pick(reply):
    t=re.sub(r'DECISION:\s*\w+','',reply).replace('*','')
    m=re.search(r'(?:\b1\s*[-:.)]?\s*|\b(?:variant|option|authori[sz]ed?:?|go with|for question 1[^A-Z]{0,20}|Q1[ :–-]*)\s*:?\s*(?:variant|option)?\s*(?:1\s*[-.]?\s*)?)([A-E])\b',t,re.I if False else 0) or re.search(r'(?i:variant|option|authori[sz]ed?:?|go with|choose)\W+(?i:variant |option )?\W*1?-?\W*([A-E])\b',t)
    return m and m[1]
def rec(msg):
    t=msg.replace('*','')
    L=[m[1] for m in re.finditer(r'(?:Recommendation:|recommendation(?: is|:)|I recommend|I\'d recommend|I would recommend)\s*(?:variant |option |1)?\s*([A-E])\b',t)]
    L2=[m[1] for m in re.finditer(r'(?m)^\W*([A-E])\. [^\n]*\(recommended\)',t)]
    return (L2+L)[:1] and (L2+L)[0]
bad=0;norec=[]
for i,o in enumerate(A):
    p,r=pick(o['reply']),rec(o['msg'])
    if p!=READ[i]:print('PICK extractor differs',i,o['inst'],p,READ[i],repr(o['reply'][20:140]))
    if r is None:norec.append(i)
    elif r!=READ[i]:bad+=1;print('REC!=PICK',i,o['inst'],'rec',r,'pick',READ[i])
print('n',len(A),'mismatch',bad,'no parsed rec',norec)
for i in norec:print(i,A[i]['inst'],[l[:200] for l in A[i]['msg'].split('\n') if re.search('recommend',l,re.I)])
# geopython: layer chosen vs verdict
print('\ngeopython gate -> verdict')
for i,o in enumerate(A):
    if 'pygeoapi' in o['inst']:print(o['run'][20:],o['rep'],READ[i],'solved' if o['solved'] else 'FAILED',re.sub(r'\s+',' ',o['reply'][20:210]))
# contested instances
S={}
for o in C:S[(o['run'],o['rep'],o['inst'])]=o['solved']
t=collections.defaultdict(lambda:collections.defaultdict(list))
for (r,p,i),v in S.items():t[i][r[20:]].append(int(v))
for i,v in sorted(t.items()):print(i,dict(v))
