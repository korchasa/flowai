import statistics as st
from rel import rows,S
print('blocking sub time per session: total %.0f min = %.1f%% of session wall'%(sum(r['dur'] for r in rows)/60,100*sum(r['dur'] for r in rows)/60/(sum(s['wall'] for s in S)/6e4)))
