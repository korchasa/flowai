import mmap,re,collections
f=open('/Users/korchasa/www/flowai/flowai/.acp-bridges/agentclientprotocol__claude-agent-acp@0.81.0/node_modules/@anthropic-ai/claude-agent-sdk-darwin-arm64/claude','rb')
m=mmap.mmap(f.fileno(),0,access=mmap.ACCESS_READ)
def allpos(p):
    i=m.find(p);r=[]
    while i>=0: r.append(i);i=m.find(p,i+1)
    return r
for p in(b'haiku-5-5',b'haiku-5',b'haiku-4-5',b'sonnet-5-5',b'sonnet-5-6',b'Haiku 5.5',b'Haiku 4.5'):
    a=allpos(p);print(p,len(a),a[:3])
def show(p,n,a=250,b=350):
    seen=0;last=-9999
    for i in allpos(p):
        if i-last<b:continue
        last=i;print('@',i,m[max(0,i-a):i+b].decode('utf8','replace').replace('\0','.'),'\n--');seen+=1
        if seen>=n:break
show(b'haiku-5-5',6);show(b'DEFAULT_HAIKU_MODEL',5);show(b'haiku45',3)
