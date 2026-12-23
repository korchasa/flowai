from first import *
import statistics as st
A=[s for s in S if s['run'] in('pool2-claude-sonnet-baseline','pool2-claude-sonnet-flowai')]
for arm in('flowai','baseline'):
    r=collections.Counter();w=[];n=[];nf=0
    rew=0;rewT=0;ev=[];tot=0
    for s in A:
        if s['arm']!=arm:continue
        for f,cs in mainf(s):
            nf+=1
            if not cs: continue
            r[cs[0]['r']]+=1;w.append(cs[0]['w1']+cs[0]['w5']);n.append(len(cs))
            prev=None
            for i,c in enumerate(cs):
                tot+=c['w1']
                if prev is not None:
                    exp=prev['r']+prev['w1']+prev['w5']
                    if c['r']<exp-50:
                        ev.append((s['inst'],s['rep'],i,len(cs),exp,c['r'],c['w1'],c['ts'][11:19],prev['ts'][11:19]));rewT+=exp-c['r']
                prev=c
    print(arm,'files',nf,'first r',r.most_common(8),'w med/min/max',st.median(w),min(w),max(w),'calls',st.mean(n),sum(n))
    print(' total w1',tot,'rewritten',rewT,'$%.2f'%(rewT*3.9e-6),'events',len(ev))
    print(collections.Counter(e[5] for e in ev).most_common(12))
    for e in ev[:25]:print('  ',e)
sub=collections.Counter();sw=[];sn=[]
for s in A:
    for f,cs in s['files']:
        if role(f)=='subagent' and cs:sub[(s['arm'],cs[0]['r'])]+=1;sw.append(cs[0]['w5']);sn.append(len(cs))
print('sub first r',sub.most_common(20),'w5',st.median(sw),min(sw),max(sw),'calls',st.mean(sn),sum(sn))
