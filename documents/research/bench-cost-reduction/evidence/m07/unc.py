import json,re,sys
C=json.load(open('calls.json'))
A=[o for o in C if o['decision']=='AUTHORIZE'];A.sort(key=lambda o:(o['run'],o['inst'],o['rep'],o['seq']))
for i in map(int,sys.argv[1:]):
    o=A[i];m=o['msg'];print(f"\n===== #{i} {o['inst']} r{o['rep']}")
    # second half of the message, from question 2 on
    k=re.search(r'\n\W*2\. |\*\*2\.|Question 2',m)
    print('MSG Q2+:',m[k.start():][:2300] if k else m[-900:]);print('REPLY:',o['reply'][:900])
