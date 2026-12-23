import sys,json,glob,os,collections,statistics as st,math
sys.path.insert(0,'/private/tmp/claude-501/s/019009806038/scratchpad/lab')
import live2
from ledger import *; from phases import role,phase_map
V=live2.live();res={}
import datetime as D
for (c,i,r),v in sorted(V.items()):
    if c!='sess-flowai': continue
    mains=[(f,cs) for f,cs in v['files'] if role(f)=='main' and cs]
    mains.sort(key=lambda x:x[1][0]['ts']);t0=mains[-1][1][0]['ts'];f,cs=mains[-1]
    fs=[(g,q) for g,q in v['files'] if q and live2.ts(q[0]['ts'])>=live2.ts(t0)-120]
    tot=sum(cost(q) for _,qs in fs for q in qs);res[i]=tot
    pm=phase_map(f);e={}
    for l in open(f):
        o=json.loads(l)
        if o.get('type')=='assistant': e[o['message']['id']]=o.get('effort')
    ph=collections.Counter()
    for q in cs: ph[pm[q['id']]]+=cost(q)
    print(i,'files kept',len(fs),'of',len(v['files']),'start',t0,'$%.2f'%tot,dict((k,round(x,2)) for k,x in ph.items()),'emu $%.3f'%sum(cost(q) for g,qs in fs if role(g)=='emulator' for q in qs))
    for k in range(1,len(cs)):
        a,b=cs[k-1],cs[k]
        if pm[a['id']]!=pm[b['id']]: print('   ',pm[a['id']],e[a['id']],'->',pm[b['id']],e[b['id']],'before',(a['r'],a['w5'],a['out']),'after r/w',(b['r'],b['w5']),'gap %.0f'%(live2.ts(b['ts'])-live2.ts(a['ts'])))
for c in('med-flowai','lean-flowai'):
    o={i:v['cost'] for (cc,i,r),v in V.items() if cc==c};k=[i for i in res if i in o];lg=[math.log(res[i]/o[i]) for i in k];m=st.mean(lg);se=st.stdev(lg)/2
    print('sess/',c,'sum %.2f / %.2f'%(sum(res.values()),sum(o.values())),'ratio %.2f CI %.2f-%.2f'%tuple(math.exp(m+z*3.18*se) for z in(0,-1,1)))
