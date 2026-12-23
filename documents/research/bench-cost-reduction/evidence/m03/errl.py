import caps
from caps import *
for c in(4000,8000):
    n=b=0
    for s,f,r,ev,i,e in R:
        if e['tool']=='Bash' and not e['err'] and e['chars']>c and ERR.search(e['text']) and kind(e['input'].get('command',''))=='test':
            n+=1;b+=not ERR.search(e['text'][:2000])
    print('VALID',c,n,b)
