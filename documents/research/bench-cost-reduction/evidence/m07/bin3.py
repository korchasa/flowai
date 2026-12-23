import re
b=open('/Users/korchasa/www/flowai/flowai/.acp-bridges/agentclientprotocol__claude-agent-acp@0.81.0/node_modules/@anthropic-ai/claude-agent-sdk-darwin-arm64/claude','rb').read()
for pat in (rb'Mm\(\w+,"(?:effort|adaptive_thinking|thinking|interleaved_thinking)"',rb'CLAUDE_CODE_ALWAYS_ENABLE_EFFORT'):
    for i,m in enumerate(re.finditer(pat,b)):
        if i>3:break
        print('@@',pat,m.start(),b[max(0,m.start()-200):m.end()+650].decode('latin1').replace('\n',' '));print()
