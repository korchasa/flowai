import sys,re
F='/Users/korchasa/www/flowai/flowai/.acp-bridges/agentclientprotocol__claude-agent-acp@0.81.0/node_modules/@anthropic-ai/claude-agent-sdk-darwin-arm64/claude'
b=open(F,'rb').read();pre,post,mx=map(int,sys.argv[1:4])
for t in sys.argv[4:]:
    seen=set();n=0
    for m in re.finditer(re.escape(t.encode()),b):
        s=b[max(0,m.start()-pre):m.end()+post]
        s=re.sub(rb'[^\x20-\x7e]',b'.',s).decode()
        if s in seen: continue
        seen.add(s);n+=1
        if n>mx:break
        print('##',t,m.start());print(s);print()
