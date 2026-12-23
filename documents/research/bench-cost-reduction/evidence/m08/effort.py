import sys,json,collections
sys.path.insert(0,'/private/tmp/claude-501/s/019009806038/scratchpad/lab')
from ledger import *;from phases import role,phase_map
def meta(f):
    m={}
    for l in open(f):
        try:o=json.loads(l)
        except:continue
        if o.get('type')=='assistant' and o.get('message',{}).get('id'):
            m[o['message']['id']]=(o.get('effort'),o.get('perTurnEffort'),o.get('attributionSkill'),o.get('version'),o.get('entrypoint'),o.get('attributionAgent'))
    return m
S=load()
if __name__=='__main__':
    for run in sorted({s['run'] for s in S}):
        T=collections.defaultdict(lambda:[0,0.,0,0,0.]);V=collections.Counter();n=0
        for s in S:
            if s['run']!=run:continue
            n+=1
            for f,cs in s['files']:
                r=role(f);mt=meta(f);pm=phase_map(f) if r=='main' else {}
                for c in cs:
                    e=mt.get(c['id'],(None,)*6);V[(e[3],e[4],s['arm'])]+=1
                    k=(r,pm.get(c['id'],'-') if r=='main' else (e[5] or '-'),e[2],e[0],str(e[1]),c['model'])
                    t=T[k];t[0]+=1;t[1]+=cost(c);t[2]+=c['out'];t[3]+=c['think'];t[4]+=c['out']*1e-5
        print('\n##',run,n,dict(V))
        for k,t in sorted(T.items(),key=lambda x:-x[1][1]):print(k,'calls',t[0],'$%.2f'%t[1],'out/call',round(t[2]/t[0]),'think/call',round(t[3]/t[0]),'out$ %.2f'%t[4])
