import rel,re
from rel import rows,S,patch
n=0;tot=0
for s in S:
    p=patch(s) or ''
    f={x for x in re.findall(r'^diff --git a/(\S+)',p,re.M)}
    src={x for x in f if not re.search(r'(^|/)(tests?|docs?)/|CHANGELOG|README|\.md$|\.rst$',x)};tot+=len(src)
print('source files in patches',tot,'sessions',len(S))
