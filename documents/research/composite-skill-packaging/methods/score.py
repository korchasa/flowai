import json,subprocess,sys,pathlib,collections
from concurrent.futures import ThreadPoolExecutor
S=pathlib.Path(__file__).parent; res=S/sys.argv[1]
def one(d):
    i=json.loads((d/'info.json').read_text()); 
    if not (d/'transcript.jsonl').exists(): return d.name,i,None
    p=subprocess.run([sys.executable,str(S/'kit/check.py'),str(d)],capture_output=True,text=True)
    return d.name,i,(json.loads(p.stdout)['checks'] if p.returncode==0 else p.stderr[-300:])
with ThreadPoolExecutor(6) as ex: R=list(ex.map(one,sorted(x for x in res.iterdir() if (x/'info.json').exists())))
json.dump([(n,i.get('seconds'),c) for n,i,c in R],open(S/(sys.argv[1]+'-scores.json'),'w'),ensure_ascii=False,indent=1)
for n,i,c in R:
    r=i.get('result') or {}
    if not isinstance(c,dict): print(n,'NO SCORE',i.get('error') or i.get('invalid'),c); continue
    red=[k for k,v in c.items() if v['pass'] is False]; nul=[k for k,v in c.items() if v['pass'] is None]
    print(f"{n:14} green {sum(v['pass'] is True for v in c.values())}/22 {i['seconds']}s ${r.get('total_cost_usd',0):.2f} err={r.get('is_error')} red={red} null={nul}")
