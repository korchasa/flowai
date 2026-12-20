"""Collect per-run metrics from experiment logs + run dirs.

Output: one JSON line per run to stdout, plus an aggregate table to stderr-free text.
"""
import json, os, re, glob, sys, statistics
from collections import Counter, defaultdict

S = os.path.dirname(os.path.abspath(__file__))
LOGS = os.path.join(S, "logs")
CHECK_RE = re.compile(r"\b(deno (task (check|test)|test|lint|fmt)|npm (test|run)|pytest|make check|go test)\b")


def parse_log(path):
    txt = open(path, errors="replace").read()
    m = re.search(r"Report: file://(\S+)/report\.html", txt)
    rundir = m.group(1) if m else None
    blocks = re.split(r"\n(?=Running scenario: )", txt)
    runs = []
    for b in blocks:
        if not b.startswith("Running scenario"):
            continue
        sb = re.search(r"Sandbox created: (\S+)/sandbox", b)
        res = re.search(r"Result: (PASSED|FAILED)", b)
        tok = re.search(r"Tokens \(agent\): ([\d,]+) total \(fresh in ([\d,]+), cached in ([\d,]+), cache write ([\d,]+), out ([\d,]+)", b)
        items = re.findall(r"^\s+\[( |x)\] (\w+)", b, re.M)
        runs.append({
            "workdir": sb.group(1) if sb else None,
            "result": res.group(1) if res else "NONE",
            "agent_tokens": int(tok.group(1).replace(",", "")) if tok else None,
            "agent_out": int(tok.group(5).replace(",", "")) if tok else None,
            "cache_write": int(tok.group(4).replace(",", "")) if tok else None,
            "failed_items": [i for f, i in items if f == " "],
        })
    durs = re.findall(r"^\S+\s+\|\s+\S+\s+\|.*?\|\s+([\d.]+)\s+\|\s+[\d ]+\s+\|", txt, re.M)
    return rundir, runs, txt


def transcript_stats(workdir):
    home = os.path.join(workdir, "bench-home", ".claude", "projects")
    files = glob.glob(os.path.join(home, "*", "*.jsonl"))
    subs = glob.glob(os.path.join(home, "*", "*", "subagents", "*.jsonl"))
    tools = Counter()
    bash_checks = 0
    ts = []
    phase1 = True  # until the first persona reply
    p1_tools = 0
    p1_sub = 0
    p1_out = {}
    p1_ts = []
    after_writes = 0  # Edit/Write/Skill/git commit after the first persona reply
    for f in files:
        for line in open(f, errors="replace"):
            try:
                o = json.loads(line)
            except Exception:
                continue
            if o.get("timestamp"):
                ts.append(o["timestamp"])
                if phase1:
                    p1_ts.append(o["timestamp"])
            msg = o.get("message") or {}
            c = msg.get("content")
            if o.get("type") == "user" and isinstance(c, list) and not o.get("isMeta"):
                for x in c:
                    if x.get("type") == "text":
                        tx = x.get("text", "").strip()
                        if len(tx) > 20 and not tx.startswith(("<", "Base directory", "[Request interrupted")):
                            phase1 = False
            if o.get("type") == "assistant" and phase1:
                u = msg.get("usage") or {}
                p1_out[msg.get("id")] = u.get("output_tokens", 0)
            if isinstance(c, list):
                for x in c:
                    if x.get("type") == "tool_use":
                        tools[x["name"]] += 1
                        cmd = x.get("input", {}).get("command", "") if x["name"] == "Bash" else ""
                        if x["name"] == "Bash" and CHECK_RE.search(cmd):
                            bash_checks += 1
                        if phase1:
                            p1_tools += 1
                            if x["name"] in ("Task", "Agent"):
                                p1_sub += 1
                        elif x["name"] in ("Edit", "Write", "Skill") or "git commit" in cmd:
                            after_writes += 1
    sub_tools = 0
    for f in subs:
        for line in open(f, errors="replace"):
            if '"tool_use"' in line:
                sub_tools += line.count('"type":"tool_use"')
    dur = None
    if len(ts) >= 2:
        from datetime import datetime
        p = lambda s: datetime.fromisoformat(s.replace("Z", "+00:00"))
        dur = (p(max(ts)) - p(min(ts))).total_seconds()
    p1_wall = None
    if len(p1_ts) >= 2:
        from datetime import datetime
        q = lambda s: datetime.fromisoformat(s.replace("Z", "+00:00"))
        p1_wall = (q(max(p1_ts)) - q(min(p1_ts))).total_seconds()
    return {
        "p1_tools": p1_tools,
        "p1_sub": p1_sub,
        "p1_out": sum(p1_out.values()),
        "p1_wall": p1_wall,
        "after_writes": after_writes,
        "tools_total": sum(tools.values()),
        "subagents": tools.get("Task", 0) + tools.get("Agent", 0),
        "asks": tools.get("AskUserQuestion", 0),
        "bash": tools.get("Bash", 0),
        "check_cmds": bash_checks,
        "sub_tool_calls": sub_tools,
        "sub_transcripts": len(subs),
        "wall_s": dur,
        "tools": dict(tools),
        "transcripts": len(files),
    }


def main():
    rows = []
    for log in sorted(glob.glob(os.path.join(LOGS, "*.log"))):
        name = os.path.basename(log)[:-4]
        m = re.match(r"(base|soft)-(claude-[a-z0-9-]+?-\d-\d)-(.+)", name)
        if not m:
            continue
        variant, model, scen = m.groups()
        rundir, runs, _ = parse_log(log)
        for i, r in enumerate(runs, 1):
            if r["result"] == "NONE":
                continue
            st = transcript_stats(r["workdir"]) if r["workdir"] and os.path.isdir(r["workdir"]) else {}
            rows.append({"variant": variant, "model": model, "scenario": scen, "run": i, **r, **st})
    with open(os.path.join(S, "metrics.jsonl"), "w") as f:
        for r in rows:
            f.write(json.dumps(r) + "\n")
    g = defaultdict(list)
    for r in rows:
        g[(r["scenario"], r["model"], r["variant"])].append(r)
    def med(xs):
        xs = [x for x in xs if x is not None]
        return statistics.median(xs) if xs else float("nan")
    def mean(xs):
        xs = [x for x in xs if x is not None]
        return statistics.mean(xs) if xs else float("nan")
    # p1* = first answer, before the persona's first reply; aft = runs that edited/committed/ran a skill after it
    print(f"{'scenario':32} {'model':17} {'var':4} {'pass':5} {'tokMed':>6} {'tokAvg':>6} {'p1out':>6} {'p1tl':>5} {'p1sub':>5} {'p1s':>5} {'chk':>4} {'ask':>4} {'aft':>3}  failed items")
    for k in sorted(g):
        rs = g[k]
        p = sum(r["result"] == "PASSED" for r in rs)
        fi = Counter(i for r in rs for i in r["failed_items"])
        aft = sum(1 for r in rs if (r.get("after_writes") or 0) > 0)
        print(f"{k[0]:32} {k[1]:17} {k[2]:4} {p}/{len(rs):<3} {med([r['agent_tokens'] for r in rs])/1000:6.0f} {mean([r['agent_tokens'] for r in rs])/1000:6.0f} {med([r.get('p1_out') for r in rs]):6.0f} {mean([r.get('p1_tools') for r in rs]):5.1f} {mean([r.get('p1_sub') for r in rs]):5.1f} {med([r.get('p1_wall') for r in rs]):5.0f} {mean([r.get('check_cmds') for r in rs]):4.1f} {mean([r.get('asks') for r in rs]):4.1f} {aft:>3}  {dict(fi) if fi else ''}")


main()
