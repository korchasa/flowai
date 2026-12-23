import mmap,re
f=open('/Users/korchasa/www/flowai/flowai/.acp-bridges/agentclientprotocol__claude-agent-acp@0.81.0/node_modules/@anthropic-ai/claude-agent-sdk-darwin-arm64/claude','rb')
m=mmap.mmap(f.fileno(),0,access=mmap.ACCESS_READ)
def find(p,a,b,n):
    i=0;seen=set()
    while n:
        i=m.find(p,i)
        if i<0:break
        s=m[max(0,i-a):i+b]
        if s not in seen and b'\0' not in s: seen.add(s);print(i,s.decode('utf8','replace'),'\n--');n-=1
        i+=len(p)
find(b'CLAUDE_CODE_SUBAGENT_MODEL_FORCE',500,700,4)
find(b'CLAUDE_CODE_SUBAGENT_MODEL)',500,900,3)
find(b'claude-haiku-5-5',200,500,4)
