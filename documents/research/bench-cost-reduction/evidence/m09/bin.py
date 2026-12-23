import re,glob,sys
fs=glob.glob('/Users/korchasa/www/flowai/flowai/.acp-bridges/*/node_modules/@anthropic-ai/claude-agent-sdk-*/claude')
for f in fs:
    b=open(f,'rb').read();print(f.split('.acp-bridges/')[1],len(b))
    for k in ['haiku-5-5','haiku-5','sonnet-5-5','sonnet-5','haiku-4-5','opus-5-5','Haiku 5.5','Sonnet 5.5']:
        print(' ',k,len(re.findall(re.escape(k.encode()),b)),'utf16',len(re.findall(re.escape(k.encode('utf-16le')),b)))
    def show(p,a=150,z=350,n=3):
        for m in list(re.finditer(p,b))[:n]:print('   >>',b[max(0,m.start()-a):m.end()+z].decode('latin1').replace('\n',' '))
    for p in sys.argv[1:]:print(p);show(p.encode())
