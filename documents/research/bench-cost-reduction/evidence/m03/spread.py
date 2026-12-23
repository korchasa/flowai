import sys;sys.path.insert(0,'/private/tmp/claude-501/s/019009806038/scratchpad/lab')
from ledger import *
import statistics as st
g=collections.defaultdict(list)
for s in load():
    if s['run'] in('pool2-claude-sonnet-baseline','pool2-claude-sonnet-flowai'):g[(s['arm'],s['inst'])].append(s['cost'])
for a in('baseline','flowai'):
    v=[x for k,x in g.items() if k[0]==a];var=sum(st.variance(x) for x in v if len(x)>1);tot=sum(map(sum,v))
    print(a,'pooled within-instance sd $%.2f'%(var/len(v))**.5,'CV median %.2f'%st.median(st.stdev(x)/st.mean(x) for x in v),'sd of campaign total $%.2f (%.1f%%)'%((3*var)**.5,100*(3*var)**.5/tot))
