import sys,re
F='/Users/korchasa/www/flowai/flowai/.acp-bridges/agentclientprotocol__claude-agent-acp@0.81.0/node_modules/@anthropic-ai/claude-agent-sdk-darwin-arm64/claude'
b=open(F,'rb').read()
for a in sys.argv[1:]:
    p,n=a.split(':');
    if p.isdigit(): i=int(p);print('@',i,re.sub(rb'[^\x20-\x7e]',b'.',b[i:i+int(n)]).decode(),'\n')
    else:
        for m in list(re.finditer(re.escape(p.encode()),b))[:4]: print('@',m.start(),re.sub(rb'[^\x20-\x7e]',b'.',b[m.start():m.start()+int(n)]).decode(),'\n')
