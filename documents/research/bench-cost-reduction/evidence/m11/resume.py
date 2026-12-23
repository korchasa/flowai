"""First main call after a process restart (SessionStart:resume) in this project's own interactive transcripts.
Prints only counters: gap, version before/after, cache read / write share. Numbers only, no text."""
import json,glob,os,datetime,statistics as st
T=lambda x:datetime.datetime.fromisoformat(x.replace('Z','+00:00')).timestamp()
rows=[]
for f in glob.glob(os.path.expanduser('~/.claude/projects/-Users-korchasa-www-flowai-flowai*/*.jsonl')):
    prev=None;pend=False;seen=set();compact=False;ver=None;model=None
    for l in open(f):
        try:o=json.loads(l)
        except:continue
        if 'SessionStart:resume' in l:pend=True
        if o.get('subtype')=='compact_boundary' or o.get('isCompactSummary'):compact=True
        m=o.get('message') or {}
        if o.get('type')=='assistant' and not o.get('isSidechain') and m.get('usage') and m.get('model')!='<synthetic>' and m['id'] not in seen:
            seen.add(m['id']);u=m['usage'];r=u.get('cache_read_input_tokens',0);w=u.get('cache_creation_input_tokens',0);i=u.get('input_tokens',0)
            t=T(o['timestamp'])
            if pend and prev:
                rows.append(dict(gap=(t-prev[0])/60,prevctx=prev[1],r=r,w=w,i=i,ver=(ver,o.get('version')),same=ver==o.get('version'),model=(model==m.get('model')),compact=compact,w1=(u.get('cache_creation')or{}).get('ephemeral_1h_input_tokens',0)))
            pend=False;compact=False
            prev=(t,r+w+i);ver=o.get('version');model=m.get('model')
print(len(rows))
ok=[x for x in rows if x['model'] and not x['compact']]
for name,sel in [('gap<55min same ver',lambda x:x['gap']<55 and x['same']),('gap<55min other ver',lambda x:x['gap']<55 and not x['same']),('gap>65min same ver',lambda x:x['gap']>65 and x['same']),('gap>65min other ver',lambda x:x['gap']>65 and not x['same'])]:
    q=[x for x in ok if sel(x)]
    if not q:print(name,0);continue
    s=[x['r']/(x['r']+x['w']+x['i']) for x in q]
    print(name,len(q),'read share median %.2f min %.2f max %.2f'%(st.median(s),min(s),max(s)),'median read',st.median(x['r'] for x in q),'write',st.median(x['w'] for x in q))
for x in sorted(ok,key=lambda x:x['gap'])[:30]:print({k:(round(v,1) if isinstance(v,float) else v) for k,v in x.items()})
print('=== deduped, by version, gap<55')
seen={}
for x in ok:seen[(round(x['gap'],2),x['prevctx'])]=x
by={}
for x in seen.values():
    if x['gap']<55:by.setdefault(x['ver'][1],[]).append((round(x['gap'],1),round(x['r']/(x['r']+x['w']+x['i']),2)))
for v in sorted(by,key=lambda v:[int(a) for a in v.split('.')]):print(v,sorted(by[v]))
u=[x for x in seen.values()]
print('unique',len(u),'gap>65',sum(x['gap']>65 for x in u))
q=[x for x in u if x['gap']>65];print('after expiry: written/prev context median %.2f'%st.median(x['w']/x['prevctx'] for x in q if x['prevctx']>0),'read tokens range',min(x['r'] for x in q),max(x['r'] for x in q))
