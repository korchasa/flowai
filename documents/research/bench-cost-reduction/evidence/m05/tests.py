"""Classify test commands. tests() -> list of dicts (one per shell command that runs tests or waits for one)."""
import json,re,collections
X=json.load(open('/private/tmp/claude-501/s/019009806038/scratchpad/m05/cmds.json'))
RUN=re.compile(r'(?:python[\d.]*\s+(?:-\w+\s+)*-m\s+pytest|(?<![\w/.-])(?:\S*/)?(?:pytest|py\.test)(?=\s|$)|-m\s+unittest|(?<![\w.-])(?:tox|nox)(?=\s)|runtests\.py|make\s+test|hatch\s+(?:run\s+)?test)')
STRIPQ=re.compile(r"<<-?\s*'?\"?(\w+)'?\"?.*?\n\1",re.S)
def clean(c):
    c=STRIPQ.sub('<<H',c)
    c=re.sub(r'\\\n',' ',c)
    return c
def segs(c):
    """each pytest invocation: text up to a pipe / separator"""
    out=[]
    c=clean(c)
    for m in RUN.finditer(c):
        pre=c[max(0,m.start()-60):m.start()]
        if re.search(r'(pgrep|pkill|grep|echo|pip install|which|command -v|ls|cat|show)\b[^;&|\n]*$',pre):continue
        tail=re.split(r'(?:\s2?>&?1?\s*\S*|\||;|&&|\n|\)|`)',c[m.end():],maxsplit=1)[0]
        if re.match(r'\s*--(version|help)',tail) :continue
        out.append(tail.strip())
    return out
def scope(tail):
    """full = no path / only the test root; module = file or subdir; node = :: or -k ; collect"""
    if '--collect-only' in tail or '--co ' in tail:return 'collect'
    t=re.sub(r'''(-k|-m|-p|-n|-W|-o|-c|--timeout|--ignore|--deselect|--durations|--maxfail|--tb|--rootdir|--confcutdir)[ =]("[^"]*"|'[^']*'|\S+)''',lambda m:' -k ' if m[1]=='-k' else ' ',tail)
    pos=[p for p in t.split() if not p.startswith('-') and not p.startswith('$') and '=' not in p]
    if '::' in tail or ' -k ' in ' '+t+' ':return 'node'
    if not pos:return 'full' if '$' not in tail else 'module'
    if all(re.fullmatch(r'(\./)?(tests?|src|\.|[\w.-]+/tests?|tests?/unit|tests/)/?',p) for p in pos):return 'full'
    if any(p.endswith('.py') for p in pos):return 'module'
    return 'dir'
PARENT=re.compile(r'git\s+(?:-C\s+\S+\s+)?(?:stash|worktree|archive)|baseline|parent|/tmp/\S*(?:base|parent|head|orig)',re.I)
WAIT=re.compile(r'(while|until)\s.*(pgrep|grep|sleep|test|\[)|sleep\s+\d+',re.S)
MUT=re.compile(r"(sed\s+-i|>\s*(?!/tmp|/dev|&|/private/tmp|\"?\$)[\w./-]+\.(py|toml|cfg|md|txt)|git\s+(stash|checkout|apply|restore|reset)|write\(|write_text|patch\s+-p|ruff\s+(format|check --fix)|black\s|\bmv\b|\brm\b|\bcp\b)")
def tests():
    out=[]
    for xi,x in enumerate(X):
        state=0
        for i,u in enumerate(x['uses']):
            if u['name'] in('Edit','Write','NotebookEdit'):
                p=(u['input'].get('file_path')or'')
                if '/documents/' not in p: state+=1
                continue
            if u['name'] not in('Bash','bash'):continue
            c=u['input'].get('command','');sg=segs(c);w=bool(WAIT.search(clean(c)))
            mut=bool(MUT.search(c))
            if sg or w:
                out.append(dict(xi=xi,i=i,run=x['run'][20:],rep=x['rep'],inst=x['inst'],arm=x['arm'],role=x['role'],phase=u['phase'],t0=u['t0'],dur=u['t1']-u['t0'] if 't1' in u else None,out=len(u.get('out','')),cmd=c,segs=sg,scopes=[scope(s) for s in sg],wait=w,parent=bool(PARENT.search(c)),state=state,mut=mut,bg=u.get('bg') or u['input'].get('run_in_background'),mid=u['mid'],session=x['solved'],wall=x['wall'],file=x['file'],tail=u.get('out','')[-400:]))
            if mut:state+=1
    return out
