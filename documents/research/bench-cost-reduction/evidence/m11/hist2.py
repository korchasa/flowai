from hist import *
c=collections.Counter();c1=collections.Counter()
for l in g('log','--no-merges','--since=2026-06-01','--format=%h','--','framework').split():
    a,b,f=classify(l+'^',l)
    if a==0:
        z=[x for x in f if phase(x)==0]
        ks=set('plan atom' if 'plan' in x and 'skills' in x or 'atoms/plan' in x else 'write-gods-tasks' if 'gods' in x else 'surface-scout' if 'scout' in x else 'AGENTS template/assets' if '/assets/' in x else 'hooks' if '/hooks/' in x else 'scripts' for x in z)
        c['+'.join(sorted(ks))]+=1
print(c)
