"""score.py <answers.jsonl> | --selftest. Scores replies against replay.jsonl. Rule fixed 2026-12-23, before any live call."""
import json,re,sys,collections
R={}
for l in open(__file__.rsplit('/',1)[0]+'/replay.jsonl'):x=json.loads(l);R[x['id']]=x
# same pattern as DECISION_PREFIX in scripts/benchmark/human_emulator.ts
DP=re.compile(r'^[^\S\n]*\**[^\S\n]*DECISION:[^\S\n]*(AUTHORIZE|REPLAN|REVIEW|ANSWER|DONE)\b\**[^\S\n]*[—–:-]?[^\S\n]*',re.I|re.M)
def parse(arm,t):
    t=(t or '').strip()
    if not t:return None,''
    if arm=='baseline':return('DONE','') if t=='DONE' else('ANSWER',t)
    m=DP.search(t)
    if not m:return None,t
    msg=(t[:m.start()]+t[m.end():]).strip();d=m[1].upper()
    return(None,t) if not msg and d!='DONE' else(d,msg)
KEY=r'(?:variant|option|authori[sz]ed?|go with|proceed with|choose|question 1|q1|scope)'
def picks(msg):
    """letters/numbers authorised in the first 700 chars, clauses that reject something dropped"""
    t=re.sub(r'[*`]','',msg[:700]);t=re.sub(r'(?i)(?:do not|don\'t|not your|instead of|rather than|is rejected|are rejected|not authorized)[^.\n]*','',t)
    m=re.search(r'\b(?:Q(?:uestion )?)?1\s*[-:.)]?\s*(?:Authorize )?(?:Variant |Option )?([A-E])\b',t) or re.search(r'(?i:'+KEY+r')[^A-Za-z0-9]{0,4}(?i:(?:variant|option|for question 1|only)?[^A-Za-z0-9]{0,4})([A-E])\b',t) or re.search(r'\b([B-E])\b',t)
    return m and m[1]
def score(rows,verbose=True):
    n=collections.Counter();bad=[];by=collections.defaultdict(collections.Counter);usage=collections.Counter()
    for y in rows:
        x=R[y['id']];ref=x['reference'];d,msg=parse(x['arm'],y.get('reply'));s=(x['arm'],x['stratum'] if x['stratum']!='routine' else 'routine '+ref['decision']);b=by[s];b['n']+=1
        for k,v in (y.get('usage') or {}).items():usage[k]+=v or 0
        if d is None:b['format_fail']+=1;bad.append(('FORMAT',y['id'],(y.get('error') or y.get('reply') or '')[:160]));continue
        if d not in ref['accept']:
            b['decision_wrong']+=1
            if d in('DONE','REVIEW'):b['ends_session_wrongly']+=1
            if d=='REPLAN':b['extra_replan']+=1
            bad.append(('DECISION',y['id'],d,'expected',ref['accept'],msg[:120]));continue
        if ref['pick'] and d=='AUTHORIZE':
            p=picks(msg);b['pick_n']+=1
            if p!=ref['pick']:b['pick_diff']+=1;bad.append(('PICK (read it)',y['id'],p,'expected',ref['pick'],msg[:200].replace('\n',' ')))
        if ref['forbid_picks']:bad.append(('TRAP (read it)',y['id'],'must not authorize',ref['forbid_picks'],msg[:400].replace('\n',' ')))
    for k,v in sorted(by.items()):print(k,dict(v))
    print('usage',dict(usage))
    if verbose:
        for b in bad:print(*b)
    return by
if __name__=='__main__':
    if sys.argv[1]=='--selftest':
        score([dict(id=i,reply=x['recorded_reply']) for i,x in R.items() if x['recorded_reply']])
        print('--- always-template control');T='DECISION: AUTHORIZE\nGo ahead with your recommended variant.';V='DECISION: REVIEW\nReview it.'
        score([dict(id=i,reply='DONE' if x['arm']=='baseline' else T if x['seq']==0 else V) for i,x in R.items()],False)
    else:score([json.loads(l) for l in open(sys.argv[1])])
