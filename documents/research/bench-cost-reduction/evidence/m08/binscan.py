import re,sys
b=open('/Users/korchasa/www/flowai/flowai/.acp-bridges/agentclientprotocol__claude-agent-acp@0.81.0/node_modules/@anthropic-ai/claude-agent-sdk-darwin-arm64/claude','rb').read()
for p in sys.argv[1:]:
    seen=set();hits=[m.start() for m in re.finditer(p.encode(),b)]
    print('=====',p,len(hits))
    n=0
    for h in hits:
        s=b[max(0,h-250):h+350]
        s=bytes(c if 32<=c<127 else 32 for c in s).decode()
        if s[200:300] in seen: continue
        seen.add(s[200:300]);print('--',s);n+=1
        if n>=7:break
