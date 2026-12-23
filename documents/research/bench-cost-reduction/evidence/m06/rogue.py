import re,json,collections
import rel
from rel import rows,text
from ledger import cost
Q=[r for r in rows if r['t']=='surface-scout']
fp=lambda r:bool(re.search(r'Resolve the following GitHub issue by\s+editing',r['prompt']))
def srcwrite(r):
    out=[]
    for c in rel.bash(r['f']):
        if re.search(r"open\(p,\s*['\"]w|open\([^)]*['\"]w['\"]\)\.write|write_text|sed -i|cat >> ?tests",c) and not re.search(r"cat > /tmp[^\n]*\n(?!.*cd )",c[:200]):out.append(c)
    return out
C=collections.Counter()
for r in Q:
    surf='## Surface' in r['report'];sw=len(srcwrite(r));C[('fixprompt',fp(r),'surface-section',surf,'srcwrites',sw>0)]+=1
    r['rogue']=(not surf)
    if not surf or sw:
        # main reaction: first texts after
        t='';n=0
        for o in r['after']:
            if o.get('type')=='assistant':
                for b in o['message']['content']:
                    if b.get('type')=='text' and b['text'].strip():t+=b['text'][:500]+' // ';n+=1
                    if b.get('type')=='tool_use' and b['name']=='Bash' and re.search(r'git (checkout|restore|stash|diff|status)',b['input'].get('command','')) and n<3:t+='[$ '+b['input']['command'][:200]+'] '
            if n>=2:break
        print('---',r['s']['inst'],r['s']['rep'],'fp',fp(r),'surface',surf,'sw',sw,'calls',r['n'],'$%.2f'%r['son'],'solved',r['s']['solved']);print('   REP',r['report'][:260].replace('\n',' '));print('   MAIN',t[:900].replace('\n',' '))
for k,v in C.items():print(k,v)
g=[r for r in Q if r['rogue']];print('rogue cost',sum(r['son'] for r in g),len(g),'normal',sum(r['son'] for r in Q if not r['rogue']))
