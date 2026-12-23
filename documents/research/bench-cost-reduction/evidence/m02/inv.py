import sys;sys.path.insert(0,'../lab')
from ledger import *;from phases import *
import pickle,os
if os.path.exists('S.pkl'):S=pickle.load(open('S.pkl','rb'))
else:
    S=load();pickle.dump(S,open('S.pkl','wb'))
if __name__=='__main__':
    print(len(S),collections.Counter((s['run'],s['arm']) for s in S))
    for arm in('flowai','baseline'):
        s=[x for x in S if x['arm']==arm and x['run'].endswith('sonnet-'+arm)][0]
        print(s['dir'],s['cost'])
        for f,cs in s['files']:
            print(role(f),f[len(STORE):],len(cs),cs[0] if cs else None)
        f=[f for f,cs in s['files'] if role(f)=='main'][0]
        for i,l in enumerate(open(f)):
            if i>40:break
            o=json.loads(l);m=o.get('message') or {}
            c=m.get('content');a=o.get('attachment')
            print(i,o['type'],o.get('version'),'sc' if o.get('isSidechain') else '', (a or {}).get('type'),len(l), (json.dumps(a) if a else json.dumps(c) if c else json.dumps(o))[:260])
