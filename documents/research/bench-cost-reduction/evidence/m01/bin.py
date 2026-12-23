import mmap,sys,re
p=sys.argv[1];n=int(sys.argv[3]);a=int(sys.argv[4])
fh=open(p,"rb");m=mmap.mmap(fh.fileno(),0,access=mmap.ACCESS_READ)
seen=set()
for x in re.finditer(re.escape(sys.argv[2].encode()),m):
    s=m[max(0,x.start()-n):x.start()+a].decode('latin1')
    s=''.join(c if 31<ord(c)<127 else '.' for c in s)
    if s[n-60:n+60] in seen: continue
    seen.add(s[n-60:n+60]);print('@',x.start(),s,'\n')
