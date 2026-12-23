import re
b=open('/Users/korchasa/www/flowai/flowai/.acp-bridges/agentclientprotocol__claude-agent-acp@0.81.0/node_modules/@anthropic-ai/claude-agent-sdk-darwin-arm64/claude','rb').read()
n=0
for m in re.finditer(rb'includes\("(?:claude-)?haiku[^"]*"\)',b):
    print('@@',m.start(),b[max(0,m.start()-260):m.end()+200].decode('latin1').replace('\n',' '));print();n+=1
    if n>12:break
