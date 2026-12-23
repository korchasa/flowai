import io,contextlib
with contextlib.redirect_stdout(io.StringIO()):
    from design import *
L0={i:lab(CB,CF,RE,RE,i) for i in I}
ber=lambda p:int(random.random()<p)
def run(P,des,L=L0):
    """returns estimate (mean rate diff over 15), cost"""
    e=0;co=0
    for i in I:
        for m,sg in(('b',-1),('f',1)):
            p=P[m,i]
            if des[0]=='u':n=des[1]
            elif L[i]=='info':n=des[1]
            else:n=des[2]
            x=[ber(p) for _ in range(n)]
            if des[0]=='esc' and L[i]!='info':
                exp=0 if L[i]=='dead' else 1
                if x[0]!=exp:x+=[ber(p),ber(p)]
            r=sum(x)/len(x) if x else (0 if L[i]=='dead' else 1)
            e+=sg*r;co+=c(m,i)*len(x)
    return e/15,co
DS={'full 15x3':('u',3),'uniform x2':('u',2),'uniform x1':('u',1),'strat 3/2':('s',3,2),'strat 3/1':('s',3,1),'strat 4/1':('s',4,1),'esc 3/1->3':('esc',3,1),'esc 2/1->3':('esc',2,1),'esc 5/1->3':('esc',5,1),'drop 3/0':('s',3,0)}
M=12000
for pr,(pa,pb) in(('claude prior',(a,b)),('codex prior (weaker labels)',(xa,xb))):
  for sc in('same','logit+1','logit-1','wake2','break2'):
    E={k:[] for k in DS};C={k:0 for k in DS};hit={k:0 for k in DS}
    for _ in range(M):
        P={}
        for (m,i),k in K.items():
            p=random.betavariate(pa+k,pb+3-k)
            if m=='f' and sc.startswith('logit'):
                p=min(max(p,1e-6),1-1e-6);p=1/(1+math.exp(-(math.log(p/(1-p))+(1 if '+' in sc else -1))))
            P[m,i]=p
        if sc=='wake2':
            for i in random.sample([i for i in I if L0[i]=='dead'],2):P['f',i]=.6
        if sc=='break2':
            for i in random.sample([i for i in I if L0[i]=='sat'],2):P['f',i]=.4
        tr=sum(P['f',i]-P['b',i] for i in I)/15
        for k,d in DS.items():
            e,co=run(P,d);E[k].append(e-tr);C[k]+=co
    print(pr,sc)
    for k in DS:
        rm=math.sqrt(st.mean(x*x for x in E[k]));cc=C[k]/M
        print('   %-12s $%.1f save %.0f%% bias %+.1f rmse %.1f  mse*cost %.0f'%(k,cc,100*(1-cc/T),100*st.mean(E[k]),100*rm,1e4*rm*rm*cc))
print('\nescalating sentinel replayed on real verdicts: every choice of sentinel rep')
def replay(L,tb,tf,name):
    full=sum(v(tf,r,i)-v(tb,r,i) for r in RE for i in I);x=[];n=[]
    for _ in range(20000):
        d=0;ns=0
        for i in I:
            for m,sg in((tb,-1),(tf,1)):
                k=sum(v(m,r,i) for r in RE)
                if L[i]=='info':d+=sg*k;ns+=3
                else:
                    y=v(m,random.choice(RE),i);ex=0 if L[i]=='dead' else 1
                    if y!=ex:d+=sg*k;ns+=3
                    else:d+=sg*3*ex;ns+=1
        x.append(d);n.append(ns)
    x.sort();print(name,'full %+d est mean %+.2f sd %.2f p5..p95 %+d..%+d sessions %.1f of 90'%(full,st.mean(x),st.pstdev(x),x[1000],x[-1000],st.mean(n)))
lb2=lambda x,y:{i:lab(x,y,RE,RE,i) for i in I}
replay(lb2(XB,XA),XB,XF,'codex a6->f8');replay(lb2(XB,XF),XB,XA,'codex f8->a6');replay(lb2(CB,CF),XB,XF,'WRONG claude->codex f8');replay(lb2(XB,XA),CB,CF,'WRONG codex->claude')
ex=[(short(i),r,R[CF][(r,i)].get('exitCode'),R[CF][(r,i)].get('wallClockMs')) for r in RE for i in I if R[CF][(r,i)].get('exitCode') or R[CF][(r,i)].get('wallClockMs',0)>2.3e6];print(len(ex),ex)
