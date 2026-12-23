import caps
from caps import *
t=native(8000);G=collections.defaultdict(lambda:[0,0,0.0]);cost_=collections.defaultdict(dict)
for s,f,r,ev,i,e in R:
    k=(s['arm'],s['inst']);cost_[k][s['dir']]=s['cost']
    if e['tool']=='Bash' and e['w'] and t(e):
        G[k][0]+=1;G[k][2]+=(e['chars']-2300)*TPC*(e['w']+e['rr'])/1e6
for k,v in sorted(G.items(),key=lambda z:-z[1][0]):
    if k[0]=='baseline':print(k,v[0],'cuts gross $%.2f'%v[2],'session cost',[round(x,2) for x in cost_[k].values()])
