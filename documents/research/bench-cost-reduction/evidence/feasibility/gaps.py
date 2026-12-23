"""Gaps over 300 s between main-agent calls: what ran in the gap, and what a 5m cache would have cost/saved."""
import sys,json,collections
sys.path.insert(0,'/private/tmp/claude-501/s/019009806038/scratchpad/lab')
import ledger; from ledger import *; from phases import role; import datetime as D
ts=lambda x:D.datetime.fromisoformat(x.replace('Z','+00:00')).timestamp()
why=collections.Counter();save=lose=0;n=0;ex=collections.Counter();per=[]
for s in ledger.load():
    if 'record' in s['run']: continue
    net=0
    for f,cs in s['files']:
        if role(f)!='main': continue
        for i,c in enumerate(cs):
            w=c['w1'];rw=0
            if i:
                g=ts(c['ts'])-ts(cs[i-1]['ts']);p=cs[i-1]
                if g>300:
                    rw=max(0,min(c['r'],p['r']+p['w1']+p['w5'])-0)
                    k=','.join(sorted({t for t,_ in p['tools']})) or 'end of turn'
                    why[(s['arm'],k)]+=1;ex[s['arm']]+=1
                    lose+=rw*(2.5-.1)/1e6;net-=rw*2.4/1e6
            save+=w*1.5/1e6;net+=w*1.5/1e6
    per.append((s['arm'],net))
print('cheaper writes $%.2f, rewrites after expiry $%.2f, net $%.2f'%(save,lose,save-lose));print(ex);print(why.most_common(12))
for a in('flowai','baseline'):print(a,'net $%.2f'%sum(x for b,x in per if b==a),'sessions losing',sum(x<0 for b,x in per if b==a))
