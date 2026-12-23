"""Real case: -record and -record2 kept the October plan text and changed implement (record: also review). What a fork at the end of plan would have saved."""
import io,contextlib
with contextlib.redirect_stdout(io.StringIO()):
    import cost as K
    from base import *
for run in('pool2-claude-sonnet-flowai-record','pool2-claude-sonnet-flowai-record2'):
    t=collections.Counter();d=[]
    for s in S:
        if s['run']!=run:continue
        o=s['order'];i=[p for p,_ in o].index('implement');cs=[c for _,x in o[:i] for c in x];n=o[i][1][0];t0=T(n['ts'])
        side=sum(cost(c) for f,x in s['files'] if role(f)!='main' for c in x if T(c['ts'])<t0)
        t['plan']+=sum(map(cost,cs))+side;t['cold']+=(n['r']-min(o[0][1][0]['r'],n['r']))*3.9/1e6;t['all']+=s['cost'];d.append(cs[0]['ts'][:10])
    print(run,min(d),max(d),{k:round(v,2) for k,v in t.items()},'net cold %.2f = %.0f%%'%(t['plan']-t['cold'],100*(t['plan']-t['cold'])/t['all']))
