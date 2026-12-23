import re,os
R='/private/tmp/claude-501/s/019009806038/scratchpad/m10/rev/'
PAT=re.compile(r"write_text|open\([^)]*['\"][wa]\+?['\"]|sed -i|\bcat\s*>+|(?<![<2&\d=-])>>?\s*(?!/dev/null|&|/tmp|/private/tmp|=)[\w./$\"]+|\btee\b|git (checkout|stash|restore|reset|apply|rm|mv|clean)|\brm |\bmv |\bcp |patch -|ruff (format|check --fix)|--fix|black |perl -|\btouch|cargo fmt|ln -s")
for f in sorted(os.listdir(R)) if __name__=="__main__" else []:
    t=open(R+f).read();out=[];who='main'
    for part in re.split(r'\n(?=>>> |--- TEXT|######## SUBAGENT)',t):
        if part.startswith('########'):who='sub'
        if not part.startswith('>>> '):continue
        head=part.split('\n<<< ')[0];tool=head.split(' ')[2];body=head.split(' ',3)[3] if head.count(' ')>=3 else ''
        if tool in('Edit','Write','MultiEdit') or (tool.lower()=='bash' and PAT.search(body)):
            hit=PAT.search(body);out.append((who,tool,hit.group(0) if hit else '',head))
    print('=====',f,len(out))
    for w,t_,h,x in out:print('  *',w,t_,repr(h),'|',x[:int(os.environ.get('W','260'))].replace('\n','\n      '))
