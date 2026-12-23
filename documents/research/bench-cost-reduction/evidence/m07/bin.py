import re,sys
b=open('/Users/korchasa/www/flowai/flowai/.acp-bridges/agentclientprotocol__claude-agent-acp@0.81.0/node_modules/@anthropic-ai/claude-agent-sdk-darwin-arm64/claude','rb').read()
import collections
print(collections.Counter(re.findall(rb'claude-haiku-[0-9][0-9a-z-]*',b)).most_common(20));print(collections.Counter(re.findall(rb'claude-sonnet-5[0-9a-z-]*',b)).most_common(10))
print(collections.Counter(re.findall(rb'claude-(?:opus|fable)-5[0-9a-z-]*',b)).most_common(10))
seen=0
for m in re.finditer(rb'DISABLE_PROMPT_CACHING\b',b):
    s=b[max(0,m.start()-250):m.end()+450]
    if b'function' in s or b'return' in s:
        print('\n@@',m.start(),s.decode('latin1'));seen+=1
        if seen>4:break
