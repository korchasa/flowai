from inv import *
def mainf(s): return [(f,cs) for f,cs in s['files'] if role(f)=='main']
def head(f):
    """entries up to the first assistant"""
    out=[]
    for l in open(f):
        o=json.loads(l)
        if o['type']=='assistant':break
        out.append(o)
    return out
if __name__=='__main__':
    for arm in('flowai','baseline'):
        s=[x for x in S if x['arm']==arm and x['run'].endswith('sonnet-'+arm)][0]
        f=mainf(s)[0][0]
        for o in head(f):
            a=o.get('attachment')
            if a:
                print('=====',arm,a['type'],{k:(len(json.dumps(v))) for k,v in a.items()})
                if a['type'] in('environment','session_context','date','remote_session_change','deferred_tools_delta','command_permissions','model','total_tokens_reminder'):print(json.dumps(a)[:3000])
                if a['type']=='instructions':
                    for x in a['files']:print({k:(v if len(str(v))<200 else len(v)) for k,v in x.items()})
                    print({k:str(v)[:300] for k,v in a.items() if k!='files'})
                if a['type']=='skill_listing':print(a['content'][:12000] if arm=='flowai' else '')
            elif o['type']=='user':
                c=o['message']['content'];print('USER',len(c) if isinstance(c,str) else [len(b.get('text','')) for b in c])
        n=0
        for l in open(f):
            o=json.loads(l);a=o.get('attachment') or {}
            if a.get('type')=='prompt_snapshot':
                n+=1
                if n<3:
                    print('SNAP',[len(x) if isinstance(x,str) else x for x in a['systemPrompt']],{k:len(json.dumps(v)) for k,v in a.items()})
                    for t in a.get('tools') or []:print('  tool',t.get('name'),len(json.dumps(t)),t.get('defer_loading'))
                    if n==1 and arm=='flowai':print('\n<<<BLOCK>>>\n'.join(a['systemPrompt']))
