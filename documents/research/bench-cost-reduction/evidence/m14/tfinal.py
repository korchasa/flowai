"""t_final bounds for sessions whose edits went through Bash. lines: every added line of the final code patch has been authored; touch: last write command naming a patched code file."""
import pickle,re
from replay import is_code,sections,M
W=re.compile(r'sed\s+(-E\s+|-n\s+)*-i|perl\s+-[a-z]*i|write_text|\.write\(|open\([^)]*[\'"][wa]|(^|[\s;&|(])(patch|mv|cp|rm|tee|install)\s|ruff\s+(format|check[^|;&]*--fix)|(^|\s)black\s|git\s+(checkout|restore|apply|stash\s+pop|reset|revert)|>\s*[\w./$"-]+',re.M)
def norm(l):return re.sub(r'\s+','',l).replace('\\','')
def analyse(x):
    code={p:t for p,t in sections(x['patch']).items() if is_code(p)}
    if not code:return None
    need={norm(l[1:]) for t in code.values() for l in t.split('\n') if l.startswith('+') and not l.startswith('+++')};need={n for n in need if len(n)>3}
    tot=len(need);tl=None;tt=None;tw=None;names=[p.split('/')[-1] for p in code]
    for t,k,a,r in x['ev']:
        if k=='edit':
            if not is_code(a):continue
            txt=r.get('newString') or r.get('content') or ''
            if a in code:tt=t
        else:
            txt=a
            nm=any(n in a for n in names)
            if W.search(a) and nm:tt=t
        if need:
            nt=norm(txt);b=len(need);need={n for n in need if n not in nt}
            if len(need)<b:tl=t;
    return dict(lines=tl,touch=tt,cover=1-len(need)/tot if tot else 1,n=tot)
if __name__=='__main__':
    X=pickle.load(open(M+'replay.pkl','rb'));import statistics as st
    for x in X:
        x['tf']=analyse(x)
        # exact time: start of the last uninterrupted run of True
        x['texact']=None
        if x['exact'] and x['fin']:
            h=x['hist'];i=len(h)-1
            while i>0 and h[i-1][1] is True:i-=1
            x['texact']=h[i][0]
    pickle.dump(X,open(M+'tf.pkl','wb'))
    v=[(x['tf']['lines']-x['texact'],x['tf']['touch']-x['texact'],x['tf']['cover'],x['inst'][:14]) for x in X if x['texact'] and x['tf']['lines'] and x['tf']['touch']]
    print('validation on exact replays n',len(v));[print('  lines-exact %.0fs touch-exact %.0fs cover %.2f %s'%q) for q in v]
    cv=[x['tf']['cover'] for x in X if x['tf']];print('coverage median',st.median(cv),'<0.9:',sum(c<.9 for c in cv),'of',len(cv))
    for x in X:
        if x['tf'] and (x['tf']['cover']<.9 or not x['tf']['touch']):print(x['run'][20:],x['rep'],x['inst'][:18],x['tf']['cover'],x['tf']['touch'] is None,x['tf']['n'])
    d=[(x['tf']['touch']-x['tf']['lines']) for x in X if x['tf'] and x['tf']['touch'] and x['tf']['lines']]
    print('touch-lines s: median',st.median(d),'neg',sum(q<0 for q in d),'>60',sum(q>60 for q in d))
