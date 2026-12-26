import re, pathlib, sys
src=pathlib.Path('<repo-root>/framework/core/skills/review-commit-push/SKILL.md').read_text()
out=pathlib.Path('<work-dir>/arms')
def one(t,a,b):
    assert t.count(a)==1,(t.count(a),a[:60]); return t.replace(a,b)
PH=['Review','Commit','Push','Reflect']
NEXT={'Review':'the Verdict Gate section','Commit':'the "Commit → Push Gate" section','Push':'the "Push → Reflect Gate" section','Reflect':'the Final Combined Report section'}
def arm(ext):
    t=src; files={}
    if not ext: return t,files
    t=one(t,'all phases are inlined in full below; execute the steps directly.','the steps of every phase are in this text or in the phase files it names; execute them directly.')
    t=one(t,'Each phase is inlined in full below; the Push','The steps of each phase are below or in the phase file its section names; the Push')
    t=one(t,'\n</rules>','\n10. **Phase files**: a phase whose section below names a file keeps its steps in that file. Read the file in full on entering the phase, before the first action of the phase, and execute its steps in order; never run a phase from memory. When the conversation was compacted since you read it, read it again.\n11. **The run ends with the Final Combined Report**: when the conversation was compacted in the middle of the run, the run is not over. Find the first phase whose result is not reported yet and continue with it by this text.\n</rules>')
    for i,p in enumerate(PH,1):
        if p not in ext: continue
        m=re.search(r'### %s Phase\n\n(<step_by_step>[\s\S]*?</step_by_step>)'%p,t); assert m
        fn=f'phases/{i}-{p.lower()}.md'
        files[fn]=f'# {p} Phase\n\n{m[1]}\n\nWhen the steps are done, return to SKILL.md: {NEXT[p]} decides what follows.\n'
        t=t[:m.start(1)]+f"The steps of this phase are in `{fn}`, in this skill's base directory (the directory SKILL.md lies in). Read that file in full now and execute its steps in order."+t[m.end(1):]
    return t,files
for name,ext in {'A0':[], 'B':['Push','Reflect'], 'C':PH}.items():
    t,files=arm(ext); d=out/name; (d/'phases').mkdir(parents=True,exist_ok=True) if files else d.mkdir(parents=True,exist_ok=True)
    (d/'SKILL.md').write_text(t)
    for k,v in files.items(): (d/k).write_text(v)
    print(name,len(t),{k:len(v) for k,v in files.items()})
