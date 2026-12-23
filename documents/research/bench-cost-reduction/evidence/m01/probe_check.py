"""probe_check.py <claude-projects dir> [...] : verdict on TTL, expiry and warm-gap behaviour of probe transcripts."""
from common import *
import glob
ok=True
for root in sys.argv[1:]:
    for f in sorted(glob.glob(root+'/**/*.jsonl',recursive=True)):
        cs=usage_calls(f)
        if not cs:continue
        T=timed(f,cs);w1=sum(c['w1'] for c in cs);w5=sum(c['w5'] for c in cs)
        txt=open(f).read();var='5m-text' if 'default 5-minute Anthropic' in txt else '1h-text' if 'use a 1-hour Anthropic' in txt else '-'
        good=w1==0;ok&=good
        print('PASS' if good else 'FAIL','ttl',f[-60:],'calls',len(cs),'w5',w5,'w1',w1,'first read',cs[0]['r'],'ScheduleWakeup',var)
        for a,b in zip(T,T[1:]):
            g=b['start']-a['start'];q=b['r']/max(1,a['r']+a['w1']+a['w5'])
            if g>=300:
                print('   gap %4.0f s read ratio %.2f read %d'%(g,q,b['r']),'expired, prefix kept' if q<.5 and b['r']>0 else 'expired, prefix lost' if b['r']==0 else 'SURVIVED')
            elif g>=120 and q<.95:ok=False;print('FAIL gap %4.0f s lost the cache, ratio %.2f'%(g,q))
print('OVERALL','PASS' if ok else 'FAIL')
