import json
from price import rows
def text(c):
    return c if isinstance(c,str) else '\n'.join(b.get('text','') for b in c or [] if b.get('type')=='text')
def prompt(f):
    for l in open(f):
        o=json.loads(l)
        if o.get('type')=='user':return text(o['message']['content'])
def report(f):
    last=''
    for l in open(f):
        o=json.loads(l)
        if o.get('type')=='assistant':
            t=text(o['message'].get('content'))
            if t.strip():last=t
    return last
if __name__=='__main__':
    import sys
    t=sys.argv[1];a,b=int(sys.argv[2]),int(sys.argv[3])
    for r in [r for r in rows if r['t']==t][a:b]:
        print('=====',r['s']['inst'],r['s']['rep'],r['f'][-24:],'calls',r['n']);print('PROMPT:',prompt(r['f'])[:1500]);print('REPORT:',report(r['f'])[:3500])
