"""Recorded verdicts as int arrays [15 instances x 3 reps] and claude per-session cost arrays."""
import sys,json,os
sys.path.insert(0,'/private/tmp/claude-501/s/019009806038/scratchpad/lab')
import cells
R=cells.rows();K=list(R)
POOL=sorted({i for _,i in R[K[0]]})
def mat(d): return [[int(bool(R[d][(r,i)].get('resolved'))) for r in(1,2,3)] for i in POOL]
C={'cl_base':mat(K[0]),'cl_flow':mat(K[1]),'cx_base':mat(K[2]),'cx_flowA':mat(K[4]),'cx_flowB':mat(K[5])}
_c=os.path.join(os.path.dirname(os.path.abspath(__file__)),'costs.json')
if not os.path.exists(_c):
    import ledger
    out={a:[[None]*3 for _ in POOL] for a in('baseline','flowai')}; rec={}
    for s in ledger.load():
        k=s['run'].replace('pool2-claude-sonnet-','')
        if k in out: out[k][POOL.index(s['inst'])][s['rep']-1]=s['cost']
        else: rec.setdefault(k,{}).setdefault(s['inst'],{})[s['rep']]=(int(bool(s['solved'])),s['cost'])
    json.dump(dict(cost=out,rec=rec),open(_c,'w'))
J=json.load(open(_c));COST=J['cost'];REC=J['rec']
if __name__=='__main__':
    print({k:sum(map(sum,v)) for k,v in C.items()}, {k:round(sum(map(sum,v)),2) for k,v in COST.items()})
    print({k:{i[:14]:[x[r][0] for r in sorted(x)] for i,x in v.items()} for k,v in REC.items()})
