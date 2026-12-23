import json,collections,statistics as st,glob,os,re
C=json.load(open('calls.json'))
CAMP={'pool2-claude-sonnet-flowai','pool2-claude-sonnet-baseline'}
K=[c for c in C if c['run'] in CAMP]
S=dict(inp=2,w5=2.5,w1=4,r=.1,out=10);H=dict(inp=.1,w5=.125,w1=.2,r=.01,out=.5)
def price(c,p,ttl='w1',out=1.0,trim=0):
    u=c['u'];pre=max(0,u['w1']+u['w5']-trim)
    return (u['inp']*p['inp']+pre*p[ttl]+u['r']*p['r']+u['out']*out*p['out'])/1e6
for arm in('flowai','baseline'):
    a=[c for c in K if c['arm']==arm];cur=sum(price(c,S) for c in a)
    print(arm,len(a),'recorded $%.3f'%cur)
    for n,args in dict(sonnet_nocache=(S,'inp'),sonnet_5m=(S,'w5'),haiku_1h=(H,'w1'),haiku_nocache=(H,'inp'),haiku_nocache_2xout=(H,'inp',2),haiku_nocache_4xout=(H,'inp',4)).items():
        v=sum(price(c,*args) for c in a);print('   %-22s $%.3f saves $%.3f = %.2f%% of 118.61'%(n,v,cur-v,(cur-v)/1.1861))
    print('   prompt tok median/max',st.median(c['u']['w1'] for c in a),max(c['u']['w1'] for c in a),'out med/max',st.median(c['u']['out'] for c in a),max(c['u']['out'] for c in a))
# by decision
g=collections.defaultdict(list)
for c in K:g[c['arm'],c['decision']].append(c)
for k,v in sorted(g.items()):print(k,len(v),'$%.3f'%sum(price(c,S) for c in v),'nocache $%.3f'%sum(price(c,S,'inp') for c in v),'out',sum(c['u']['out'] for c in v))
