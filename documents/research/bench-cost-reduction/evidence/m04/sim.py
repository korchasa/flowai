"""Replay the 45 recorded flowai main transcripts under other compaction thresholds and fresh-session hand-offs.
List prices (USD/MTok): 1h write 4, read .1, out 10, input 2."""
import sys;sys.path.insert(0,'/private/tmp/claude-501/s/019009806038/scratchpad/lab')
from ledger import *;from phases import *
import pickle,statistics as st
S=pickle.load(open('S.pkl','rb'));RC=pickle.load(open('R.pkl','rb'))
ctx=lambda c:c['inp']+c['r']+c['w1']+c['w5']
FIX=29930                      # prefix still read from cache after a compaction (recorded median)
NW=sorted(r['nw'] for r in RC if r['nw']);W=st.median(NW)
def sess(run='pool2-claude-sonnet-flowai',arm='flowai'):
    for s in S:
        if s['run']!=run:continue
        for f,cs in s['files']:
            if role(f)=='main' and cs:yield s,f,cs
def steps(f,cs):
    """(growth before call i, out, phase, recorded_compaction_before_i)"""
    pm=phase_map(f);out=[];comp={}
    for r in RC:pass
    for i,c in enumerate(cs):
        if i==0:g=ctx(c);k=False
        else:
            g=ctx(c)-ctx(cs[i-1]);k=g<-5000
            if k:g=None
        out.append([g,c['out'],pm.get(c['id'],'?'),k])
    return out
PRE={}
for r in RC:PRE.setdefault((r['run'],r['inst'],r['rep']),[]).append(r)
def fill(s,cs,st_):
    rs=iter(PRE.get((s['run'],s['inst'],s['rep']),[]))
    for i,x in enumerate(st_):
        if x[3]:
            r=next(rs);x[0]=max(0,r['pre']-r['lastctx'])   # tokens that were pending when it compacted
    return st_
def sim(st_,T,S_out=5500,post=None,extra=1.0,cut=None,firstr=None,fresh=None,ttl=4.0,cap=True):
    """T compaction threshold; post = tokens rewritten after a compaction; extra = extra calls caused by one compaction.
    fresh=(set of phases that start a new session, prefix_read, prefix_write, handoff+reread tokens)."""
    c=0;cost=0;n=0;trip=0;since=99;rapid=0;tot=0;prev=None
    post=W if post is None else post
    for i,(g,o,ph,k) in enumerate(st_):
        newsess=fresh and prev is not None and ph!=prev and ph in fresh[0]
        prev=ph
        if i==0:
            r,w=firstr;cost+=(r*.1+w*ttl)/1e6;c=r+w
        elif newsess:
            _,pr,pw,h=fresh;w=pw+h+(g if ph=="review" or not cap else min(g,8000)) # the phase's own skill text/prompt still arrives
            cost+=(pr*.1+w*ttl)/1e6;c=pr+w;since=99
        elif c+g>=T:
            # summary request: reads the cached conversation, writes the tail, generates S_out
            cost+=(c*.1+g*2.0+S_out*10)/1e6;n+=1
            rapid=rapid+1 if since<3 else 0
            if rapid>=3:trip=1
            since=0
            cost+=(FIX*.1+post*ttl)/1e6;c=FIX+post
            cost+=extra*(c*.1+300*10+800*ttl)/1e6
        else:
            cost+=(c*.1+g*ttl)/1e6;c+=g;since+=1
        cost+=o*10/1e6;tot+=c
    return cost,n,trip
if __name__=='__main__':
    A=[(s,fill(s,cs,steps(f,cs)),(cs[0]['r'],cs[0]['w1']+cs[0]['w5']),cs) for s,f,cs in sess()]
    rec=sum(cost(c) for *_,cs in A for c in cs)
    nrec=sum(x[3] for _,t,_,_ in A for x in t)
    print('recorded main $%.2f, compactions %d, post-compaction write median %d (p10 %d, p90 %d)'%(rec,nrec,W,NW[len(NW)//10],NW[9*len(NW)//10]))
    base=[sim(t,167000,firstr=f,extra=0) for _,t,f,_ in A]
    print('model at the recorded threshold (visible part only + summaries): $%.2f, %d compactions; summaries alone $%.2f'%(sum(b[0] for b in base),sum(b[1] for b in base),nrec*(165000*.1+3000*2+5500*10)/1e6))
    def show(name,**kw):
        r=[sim(t,firstr=f,**kw) for _,t,f,_ in A];d=sum(x[0] for x in r)-B
        print('%-44s $%7.2f  delta %+6.2f (%+5.1f%% of 118.61)  compactions %3d  sessions tripping the thrash breaker %d'%(name,sum(x[0] for x in r),d,100*d/118.61,sum(x[1] for x in r),sum(x[2] for x in r)))
    for label,kw in(('central',dict(S_out=5500,extra=1.0)),('cheap compaction',dict(S_out=4200,post=NW[len(NW)//10],extra=0)),('dear compaction',dict(S_out=6600,post=NW[9*len(NW)//10],extra=3))):
        B=sum(sim(t,167000,firstr=f,**kw)[0] for _,t,f,_ in A);print('--',label,'reference (window 200k) $%.2f'%B)
        for w,T in((100,67000),(120,87000),(130,97000),(150,117000),(170,137000),(185,152000),(200,167000),(230,197000),(300,267000),(400,367000),(1000,967000)):show('window %dk -> fires at %dk'%(w,T/1000),T=T,**kw)
    kw=dict(S_out=5500,extra=1.0);B=sum(sim(t,167000,firstr=f,**kw)[0] for _,t,f,_ in A);print('-- fresh session at a boundary, reference $%.2f'%B)
    for nm,ph in(('implement',{'implement'}),('review',{'review'}),('both',{'implement','review'})):
        for lab,pr,pw,h in(('prefix cached, +5k plan, 0 re-reads',63800,0,5000),('prefix as after compaction, +5k plan, 0 re-reads',29930,33900,5000),('prefix as after compaction, +5k plan, 15k re-reads',29930,33900,20000)):
            for T in(167000,367000):show('%s: %s, T=%dk'%(nm,lab,T/1000),T=T,fresh=(ph,pr,pw,h),**kw)
