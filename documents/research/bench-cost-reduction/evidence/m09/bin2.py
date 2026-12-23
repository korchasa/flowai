import re,sys
f='/Users/korchasa/www/flowai/flowai/.acp-bridges/agentclientprotocol__claude-agent-acp@0.81.0/node_modules/@anthropic-ai/claude-agent-sdk-darwin-arm64/claude'
b=open(f,'rb').read()
for p,a,z in [(rb'function ac\(e',0,900),(rb'claude-haiku-4-5"\)return!1;let s=Mm',500,500),(rb'function wD\(',0,300),(rb'function Tf\(e',0,900),(rb'function Qyr\(',0,900),(rb'function ADn\(',0,700),(rb'includes\("haiku"\)',200,250),(rb'includes\("claude-haiku',200,250)]:
    ms=list(re.finditer(p,b));print('\n##',p,len(ms))
    for m in ms[:4]:print('  >>',b[max(0,m.start()-a):m.end()+z].decode('latin1').replace('\n',' '))
