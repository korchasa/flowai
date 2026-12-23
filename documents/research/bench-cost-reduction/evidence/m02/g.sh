BIN="/Users/korchasa/www/flowai/flowai/.acp-bridges/agentclientprotocol__claude-agent-acp@0.81.0/node_modules/@anthropic-ai/claude-agent-sdk-darwin-arm64/claude"
python3 - "$BIN" "$1" "${2:-250}" "${3:-4}" <<'P'
import sys,re
b=open(sys.argv[1],'rb').read();k=sys.argv[2].encode();w=int(sys.argv[3]);n=int(sys.argv[4]);seen=set()
i=0;c=0
while c<n:
    i=b.find(k,i)
    if i<0:break
    t=b[max(0,i-w):i+w].decode('utf8','replace')
    t=''.join(ch if ch.isprintable() else '.' for ch in t)
    if t[w-60:w+60] not in seen:
        seen.add(t[w-60:w+60]);print('--@',i,t);c+=1
    i+=len(k)
P
