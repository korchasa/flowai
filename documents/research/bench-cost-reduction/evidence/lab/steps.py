"""Staged plan of README.md: python3 steps.py [effort multiplier of the main agent]."""
import sys,io,contextlib
e=float(sys.argv[1]) if len(sys.argv)>1 else 0.83
with contextlib.redirect_stdout(io.StringIO()):
    from combine import total
T=total();k={}
for n,d in (('emulator without cache',dict(emu=1)),('+ prompt diet',dict(prefix=1)),('+ real medium effort',dict(eff=e)),('+ stop after repetition 2',dict(rep2=1)),('+ no review',dict(noreview=1)),('+ 5-minute cache, simulated',dict(ttl5=1))):
    k.update(d);v=total(**k);print(f'{n:30} ${v:7.2f} saved ${T-v:6.2f} {100*(T-v)/T:3.0f}%')
