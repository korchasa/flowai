from results import *
def solve(X,Y):
    n=len(X[0]);A=[[sum(r[i]*r[j] for r in X) for j in range(n)]+[sum(r[i]*y for r,y in zip(X,Y))] for i in range(n)]
    for i in range(n):
        p=max(range(i,n),key=lambda k:abs(A[k][i]));A[i],A[p]=A[p],A[i]
        for k in range(n):
            if k!=i:
                f=A[k][i]/A[i][i];A[k]=[a-f*b for a,b in zip(A[k],A[i])]
    return [A[i][n]/A[i][i] for i in range(n)]
X=[];Y=[];TOT=0;TC=0
P=lambda c:c['inp']+c['r']+c['w1']+c['w5']
for s,f,r,ev in sessions():
    ci=[i for i,e in enumerate(ev) if e[0]=='call']
    for a,b in zip(ci,ci[1:]):
        x,y=ev[a][1],ev[b][1];mid=ev[a+1:b];d=P(y)-P(x)
        if d<0 or any(e[0]=='txt' for e in mid) or not mid:continue
        bash=sum(e[1]['chars'] for e in mid if e[1]['tool']!='Read');rd=sum(e[1]['chars'] for e in mid if e[1]['tool']=='Read')
        X.append([bash,rd,x['out']-x['think'],x['think'],len(mid),1]);Y.append(d)
c=solve(X,Y);print('n',len(X),'tok/char other,Read; out, think; per result; const',[round(v,4) for v in c]);print('chars/token',1/c[0],1/c[1])
m=sum(Y)/len(Y);res=sum((y-sum(a*b for a,b in zip(c,x)))**2 for x,y in zip(X,Y));print('R2',1-res/sum((y-m)**2 for y in Y))
