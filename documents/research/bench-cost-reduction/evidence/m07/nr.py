import json
C=json.load(open('calls.json'))
nr={(o['dir']) for o in C if o['decision'] in('ANSWER','REPLAN') or (o['decision']=='AUTHORIZE' and o['seq']>0)}
for o in C:
    if o['dir'] in nr:
        print('#####',o['run'],o['rep'],o['inst'],'seq',o['seq'],o['decision'],'solved',o['solved'],o['dir'],'\n--MSG tail:',o['msg'][-1300:],'\n--REPLY:',o['reply'][:1500],'\n')
