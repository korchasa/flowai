"""Completeness check of the writer list. For every review-turn call list write targets that are repo source (not tests, documents/, /tmp, scratch var)."""
import re,os,ast
from prod import cmds,R
W=re.compile(r"""\.write\(|write_text|write_bytes|\bsed\b[^|;\n]*\s-i|\bperl\b[^|;\n]*-[a-z]*i|\bpatch\b|git\s+(?:-C\s+\S+\s+)?(?:checkout|stash|restore|reset|apply|rm|mv|clean|revert|am|merge|rebase)|\b(?:ruff|black|isort|prettier|deno|cargo)\s+(?:fmt|format)(?![^;&|\n]*--(?:check|diff))|--fix\b|\brm\s|\bmv\s|\bcp\s|\btee\b|(?<![<0-9&=\->])>{1,2}\s*(?![&=>])\S+|\btruncate|\bed\s""")
for f in sorted(os.listdir(R)):
    out=[]
    for who,ts,tool,body,res in cmds(f):
        if tool in('Edit','Write','NotebookEdit'):
            p=re.search(r'"file_path": "([^"]+)"',body);p=p[1] if p else body[:80];out.append((who,ts[11:19],tool,p.split('/sandbox/')[-1]));continue
        if tool.lower()!='bash':continue
        hits=[]
        for m in W.finditer(body):
            h=body[m.start():m.start()+110].replace('\n','\\n')
            if re.match(r'>{1,2}\s*(/dev/null|"?\$|/tmp|/private/tmp|&)',h):continue
            hits.append(h)
        if hits:
            opens=re.findall(r"""(?:open|Path)\(\s*['"]([^'"]+)['"]|\bp\s*=\s*['"]([^'"]+)['"]|edit\(\s*['"]([^'"]+)['"]""",body)
            out.append((who,ts[11:19],'Bash',sorted({x for t in opens for x in t if x}),hits[:7]))
    print('==',f)
    for o in out:print('  ',*o)
