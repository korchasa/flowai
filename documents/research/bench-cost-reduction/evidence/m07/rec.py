import json,re,sys
C=json.load(open('calls.json'))
A=[o for o in C if o['decision']=='AUTHORIZE']
A.sort(key=lambda o:(o['run'],o['inst'],o['rep'],o['seq']))
lo,hi=int(sys.argv[1]),int(sys.argv[2])
for i,o in enumerate(A[lo:hi],lo):
    print(f"\n#{i} {o['run'][20:]} r{o['rep']} {o['inst']} s{o['seq']} solved={o['solved']}")
    for l in re.split(r'\n',o['msg']):
        if re.search(r'recommend|\?\*\*|^\s*(\d\.|###).*\?|go with|default',l,re.I):print('  M:',l.strip()[:330])
    ov=[l for l in o['reply'].split('\n') if re.search(r'authori[sz]e|not your|instead of|recommend|reject|go with|variant|^\W*(Q|question)?\s*\d',l,re.I)]
    for l in ov[1:9]:print('  R:',l.strip()[:260])
