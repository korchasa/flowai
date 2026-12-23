import sys;sys.path.insert(0,'../lab')
import cells,pickle,itertools as it,statistics as st
from collections import defaultdict
S=pickle.load(open('sess.pkl','rb'));R=cells.rows();N=list(R)
CB,CF,XB,_,XA,XF=N
I=sorted({i for _,i in R[CB]});RE=(1,2,3)
v=lambda c,r,i:int(bool(R[c][(r,i)].get('resolved')))
cost={(('b' if s['arm']=='baseline' else 'f'),s['rep'],s['inst']):s['cost'] for s in S if s['run'] in('pool2-claude-sonnet-baseline','pool2-claude-sonnet-flowai')}
T=sum(cost.values());short=lambda i:i.split('__')[1]
print('total',round(T,2))
def lab(b,f,rb,rf,i):
    x=[v(b,r,i) for r in rb]+[v(f,r,i) for r in rf]
    return 'dead' if sum(x)==0 else 'sat' if sum(x)==len(x) else 'info'
print('\nA class cost shares (all 6 attempts)')
for k in('dead','sat','info'):
    ii=[i for i in I if lab(CB,CF,RE,RE,i)==k]
    b=sum(cost['b',r,i] for r in RE for i in ii);f=sum(cost['f',r,i] for r in RE for i in ii)
    print(k,len(ii),'b %.2f f %.2f sum %.2f = %.1f%%'%(b,f,b+f,100*(b+f)/T),[short(i) for i in ii])
print('\nB leave-one-rep-out, labels from both arms on 2 reps, tested on rep k (arms paired by rep)')
def loro(b,f,name,sel,usecost):
    rows=[]
    for tr in it.combinations(RE,sel):
        te=[r for r in RE if r not in tr]
        L={i:lab(b,f,tr,tr,i) for i in I}
        full=sum(v(f,r,i)-v(b,r,i) for r in te for i in I)
        kept=sum(v(f,r,i)-v(b,r,i) for r in te for i in I if L[i]=='info')
        ds=[v(c,r,i) for c in(b,f) for r in te for i in I if L[i]=='dead'];ss=[v(c,r,i) for c in(b,f) for r in te for i in I if L[i]=='sat']
        dd=sum(v(f,r,i)-v(b,r,i) for r in te for i in I if L[i]=='dead');sd=sum(v(f,r,i)-v(b,r,i) for r in te for i in I if L[i]=='sat')
        ct=sum(cost[a,r,i] for a in 'bf' for r in te for i in I);cs=sum(cost[a,r,i] for a in 'bf' for r in te for i in I if L[i]!='info')
        n=[sum(x==k for x in L.values()) for k in('dead','sat','info')]
        print(name,'sel',tr,'n d/s/i',n,'delta full %+d kept %+d of %d (dead %+d sat %+d)'%(full,kept,15*len(te),dd,sd),'dead solved %d/%d sat failed %d/%d'%(sum(ds),len(ds),len(ss)-sum(ss),len(ss)),('skipped cost %.0f%%'%(100*cs/ct)) if usecost else '')
for sel in(2,1):
    loro(CB,CF,'claude',sel,True)
    loro(XB,XA,'codex-a6',sel,False);loro(XB,XF,'codex-f8',sel,False)
print('\nC transfer of labels between measurements')
def transfer(sb,sf,tb,tf,name):
    L={i:lab(sb,sf,RE,RE,i) for i in I}
    g={k:sum(v(tf,r,i)-v(tb,r,i) for r in RE for i in I if L[i]==k) for k in('dead','sat','info')}
    d=[i for i in I if L[i]=='dead'];s=[i for i in I if L[i]=='sat']
    br=[short(i) for i in d if any(v(c,r,i) for c in(tb,tf) for r in RE)]
    cs=[sum(cost[a,r,i] for a in 'bf' for r in RE for i in I if L[i]==k)/T*100 for k in('dead','sat')]
    print(name,'dead',len(d),'sat',len(s),'| target delta full %+d = kept %+d + dead %+d + sat %+d'%(sum(g.values()),g['info'],g['dead'],g['sat']),'| dead alive in target',len(br),br,'flowai solves on dead',sum(v(tf,r,i) for r in RE for i in d),'/',3*len(d))
transfer(CB,CF,XB,XA,'claude->codex a6');transfer(CB,CF,XB,XF,'claude->codex f8')
transfer(XB,XA,CB,CF,'codex a6->claude');transfer(XB,XF,CB,CF,'codex f8->claude')
transfer(XB,XA,XB,XF,'codex a6->f8 (same model, baseline shared)');transfer(XB,XF,XB,XA,'codex f8->a6 (same)')
# union codex labels
U={i:[v(c,r,i) for c in(XB,XA,XF) for r in RE] for i in I}
dead=[i for i in I if not any(U[i])]
print('codex 0/9 dead',[short(i) for i in dead],'claude cost share %.1f%%'%(100*sum(cost[a,r,i] for a in 'bf' for r in RE for i in dead)/T),'claude delta on them %+d, on the rest %+d'%(sum(v(CF,r,i)-v(CB,r,i) for r in RE for i in dead),sum(v(CF,r,i)-v(CB,r,i) for r in RE for i in I if i not in dead)))
print('dead everywhere (15 attempts)',[short(i) for i in I if not any(U[i]) and lab(CB,CF,RE,RE,i)=='dead'])
import json,glob
from ledger import ROOT
sf={}
for t in('record','record2'):
    for f in glob.glob(ROOT+'pool2-claude-sonnet-flowai-'+t+'/rep*/solves.json'):
        for i,x in json.load(open(f)).items(): sf.setdefault((t,i),[]).append(x)
print({(t,short(i)):sum(x) for (t,i),x in sf.items()})
print('\nD version-vs-version (codex f8 - a6): labels from flowai a6 only 0/3,3/3')
for s,t,n in((XA,XF,'a6->f8'),(XF,XA,'f8->a6')):
    d=[i for i in I if sum(v(s,r,i) for r in RE)==0];sa=[i for i in I if sum(v(s,r,i) for r in RE)==3]
    h=lambda ii:sum(v(t,r,i)-v(s,r,i) for r in RE for i in ii)
    print(n,'full',h(I),'dead n',len(d),'contrib',h(d),'sat n',len(sa),'contrib',h(sa),'info',h([i for i in I if i not in d+sa]))
print('\nE baseline-only selection and regression to the mean')
def rtm(b,f,name):
    for rule,keep in(('drop >=2/3 (house keep-rule floor)',lambda c,n:c/n<=1/3+1e-9),):
        ii=[i for i in I if keep(sum(v(b,r,i) for r in RE),3)]
        print(name,rule,'kept',len(ii),'baseline',sum(v(b,r,i) for r in RE for i in ii),'flowai',sum(v(f,r,i) for r in RE for i in ii),'of',3*len(ii),'| dropped',[short(i) for i in I if i not in ii],'their delta',sum(v(f,r,i)-v(b,r,i) for r in RE for i in I if i not in ii))
    a=[];h=[];fl=[]
    for r1,r2 in it.combinations(RE,2):
        t=[r for r in RE if r not in(r1,r2)][0]
        for i in I:
            if v(b,r1,i)+v(b,r2,i)<=1:a+=[v(b,r1,i),v(b,r2,i)];h.append(v(b,t,i));fl+=[v(f,r,i) for r in RE]
    print(name,'keep if <=1 of 2 selection reps: baseline on selection reps %.3f, held-out %.3f, flowai %.3f'%(st.mean(a),st.mean(h),st.mean(fl)))
rtm(CB,CF,'claude');rtm(XB,XA,'codex a6');rtm(XB,XF,'codex f8')
