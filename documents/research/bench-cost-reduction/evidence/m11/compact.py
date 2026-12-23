from base import *
n=0;ph=collections.Counter();pre=[]
for s in S:
    k=0;cur='?'
    for l in open(s['main']):
        o=json.loads(l)
        if o.get('type')=='user':
            m=re.search(r'<command-name>/?([\w:-]+)',json.dumps(o.get('message')))
            if m:cur=m[1]
        if o.get('type')=='system' and o.get('subtype')=='compact_boundary':
            k+=1;ph[cur]+=1;pre.append((o.get('compactMetadata')or{}).get('preTokens'))
    n+=k>0
print('sessions with a real compaction',n,'of',len(S),dict(ph),'preTokens',sorted(x for x in pre if x)[:3],sorted(x for x in pre if x)[-3:])
