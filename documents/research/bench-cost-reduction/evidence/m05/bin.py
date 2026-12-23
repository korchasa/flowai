import re,sys,mmap
f=open('/Users/korchasa/www/flowai/flowai/.acp-bridges/agentclientprotocol__claude-agent-acp@0.81.0/node_modules/@anthropic-ai/claude-agent-sdk-darwin-arm64/claude','rb')
m=mmap.mmap(f.fileno(),0,access=mmap.ACCESS_READ)
for k in sys.argv[2:]:
    n=0;last=-10**9
    for h in re.finditer(re.escape(k.encode()),m):
        a=m[max(0,h.start()-int(sys.argv[1])):h.end()+int(sys.argv[1])]
        if sum(b>127 or b<9 for b in a)>20 or h.start()-last<2000:continue
        last=h.start();n+=1;print('==',k,h.start());print(a.decode('utf8','replace'));
        if n>=4:break
