"""Combined saving of compatible methods on the October campaign, without double counting."""
import ledger,sys
from phases import role,phase_map
import datetime as D
S=[s for s in ledger.load() if 'record' not in s['run']]
ts=lambda x:D.datetime.fromisoformat(x.replace('Z','+00:00')).timestamp()
effort=float(sys.argv[1]) if len(sys.argv)>1 else 1.0   # cost multiplier of real medium for the main agent
dead={'agronholm__anyio-1134','celestoai__smolvm-172','graphistry__pygraphistry-1277','meltano__meltano-9929','pyinfra-dev__pyinfra-1665'};sat={'schemathesis__schemathesis-3778','tobymao__sqlglot-7457','zarr-developers__virtualizarr-979'}
PM={}
def total(ttl5=0,emu=0,prefix=0,eff=1,rep2=0,noreview=0,sentinel=0):
    t=0
    for s in S:
        if rep2 and s['arm']=='flowai' and s['rep']==3:continue
        if sentinel and s['inst'] in dead|sat and s['rep']>1:continue
        for f,cs in s['files']:
            r=role(f)
            if noreview and s['arm']=='flowai' and r=='main':
                pm=PM.setdefault(f,phase_map(f));cs=[c for c in cs if pm.get(c['id'])!='review']
            sub=0
            for i,c in enumerate(cs):
                w1,w5,rd=c['w1'],c['w5'],c['r']
                if prefix and r=='main':   # 8.5k schema tokens (Workflow) read + 4.1k memory text written
                    rd=max(0,rd-(12600 if i else 8500))
                    if i==0:w1=max(0,w1-4100)
                if emu and r=='emulator':x=(c['inp']+w1)*2+c['out']*10
                else:
                    if ttl5 and r!='subagent':
                        if i and ts(c['ts'])-ts(cs[i-1]['ts'])>300:
                            k=max(0,rd-24625);rd-=k;w5+=k
                        w5+=w1;w1=0
                    x=c['inp']*2+w1*4+w5*2.5+rd*.1+c['out']*10
                sub+=x/1e6
            t+=sub*(eff if r=='main' else 1)
    return t
T=total();print('base %.2f'%T)
sets={'1 cache 5m + emulator no cache':dict(ttl5=1,emu=1),'+ prefix diet':dict(ttl5=1,emu=1,prefix=1),'+ real medium':dict(ttl5=1,emu=1,prefix=1,eff=effort),'+ stop after rep 2 (M13)':dict(ttl5=1,emu=1,prefix=1,eff=effort,rep2=1),'+ no review (M10)':dict(ttl5=1,emu=1,prefix=1,eff=effort,rep2=1,noreview=1),'alt: sentinel (M12) instead of M13':dict(ttl5=1,emu=1,prefix=1,eff=effort,sentinel=1),'M13 alone':dict(rep2=1),'M10 main only':dict(noreview=1),'M12 alone':dict(sentinel=1),'prefix alone':dict(prefix=1)}
for n,k in sets.items():
    v=total(**k);print(f'{n:42} ${v:7.2f} saved ${T-v:6.2f} {100*(T-v)/T:4.0f}%')
