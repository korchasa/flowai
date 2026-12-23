import re,sys
B='/Users/korchasa/www/flowai/flowai/.acp-bridges/agentclientprotocol__claude-agent-acp@0.81.0/node_modules/@anthropic-ai/claude-agent-sdk-darwin-arm64/claude'
d=open(B,'rb').read()
for a in sys.argv[1:]:
    pat,b,f=a.split('@@') if '@@' in a else (a,'60','200')
    seen=set();n=0
    for m in re.finditer(pat.encode(),d):
        t=d[max(0,m.start()-int(b)):m.end()+int(f)].decode('utf8','replace').replace('\n','\\n')
        if t in seen:continue
        seen.add(t);n+=1;print('##',pat,m.start(),':',t);
        if n>=5:break
