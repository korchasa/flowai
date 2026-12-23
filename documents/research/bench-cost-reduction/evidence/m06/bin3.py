import mmap
f=open('/Users/korchasa/www/flowai/flowai/.acp-bridges/agentclientprotocol__claude-agent-acp@0.81.0/node_modules/@anthropic-ai/claude-agent-sdk-darwin-arm64/claude','rb')
m=mmap.mmap(f.fileno(),0,access=mmap.ACCESS_READ)
def show(p,n,a=500,b=600,lo=170000000):
    i=lo;k=0
    while k<n:
        i=m.find(p,i)
        if i<0:break
        print('##',p,i,m[max(0,i-a):i+b].decode('utf8','replace').replace('\0','.'),'\n');k+=1;i+=b
show(b'type:"adaptive"',3,900,300)
show(b'SUBAGENT_MODEL_FORCE',12,300,500)
