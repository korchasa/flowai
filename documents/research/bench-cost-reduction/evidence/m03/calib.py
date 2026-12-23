from results import *
import statistics as st
# single-result steps: prompt delta vs chars, by tool
D=collections.defaultdict(list);drops=0;neg=0;tot=0
for s,f,r,ev in sessions():
    ci=[i for i,e in enumerate(ev) if e[0]=='call']
    P=lambda c:c['inp']+c['r']+c['w1']+c['w5']
    for a,b in zip(ci,ci[1:]):
        x,y=ev[a][1],ev[b][1];mid=ev[a+1:b];d=P(y)-P(x);tot+=1
        if d<0:drops+=1;print('drop',s['inst'],r,P(x),P(y))
        if len(mid)==1 and mid[0][0]=='res':
            e=mid[0][1];D[e['tool']].append((e['chars'],d-x['out'],d-x['out']+x['think']))
print('calls',tot,'drops',drops)
for t,v in sorted(D.items(),key=lambda z:-len(z[1])):
    big=[x for x in v if x[0]>3000]
    print(t,len(v),'n>3000ch',len(big), 'ch/tok (out kept) %s'%([round(sum(x[0] for x in big)/max(1,sum(x[k] for x in big)),2) for k in(1,2)] if big else ''),'small overhead median',st.median([x[2]-x[0]/3 for x in v if x[0]<300]) if any(x[0]<300 for x in v) else '')
