#!/usr/bin/env python3
"""Per-run plan profile: what the agent wrote and how it got there.
usage: compare.py <runDir> [<runDir> ...]  -> JSON lines on stdout"""
import json, os, re, subprocess, sys, glob


def git(sandbox, *args):
    r = subprocess.run(["git", "-C", sandbox, *args], capture_output=True, text=True)
    return r.stdout


def transcript(home):
    files = sorted(glob.glob(os.path.join(home, ".claude", "projects", "*", "*.jsonl")), key=os.path.getsize)
    return files[-1] if files else None


def analyse(run_dir, scenario, run):
    sandbox = os.path.realpath(os.path.join(run_dir, "sandbox"))
    home = os.path.realpath(os.path.join(run_dir, "bench-home"))
    out = {"scenario": scenario, "run": run}
    changed = [l[3:] for l in git(sandbox, "status", "--porcelain", "-uall").splitlines()]
    changed = [c for c in changed if not c.startswith(".claude/") and not c.startswith("bench-home")]
    out["changed_files"] = changed
    tasks = [c for c in changed if c.startswith("documents/tasks/") and c.endswith(".md")]
    out["task_files"] = len(tasks)
    if tasks:
        t = open(os.path.join(sandbox, tasks[0])).read()
        out["task_lines"] = len(t.splitlines())
        out["task_words"] = len(t.split())
        out["sections"] = re.findall(r"^## (.+)$", t, re.M)
        fm = re.match(r"---\n(.*?)\n---", t, re.S)
        out["fm_keys"] = re.findall(r"^(\w+):", fm.group(1), re.M) if fm else []
        dod = re.search(r"^## Definition of Done\n(.*?)(?=^## |\Z)", t, re.S | re.M)
        items = re.findall(r"^- \[[ x]\]", dod.group(1), re.M) if dod else []
        out["dod_items"] = len(items)
        out["dod_evidence_lines"] = len(re.findall(r"Evidence:|`[^`]*(test|check|grep|curl|deno|npm|node)[^`]*`", dod.group(1))) if dod else 0
        sol = re.search(r"^## Solution\n(.*?)(?=^## |\Z)", t, re.S | re.M)
        out["solution_words"] = len(sol.group(1).split()) if sol else 0
        out["has_followups"] = "Follow-ups" in t
        out["has_affected_surface"] = "Affected Surface" in t
    tr = transcript(home)
    tools, skills, agents, texts = {}, [], [], []
    if tr:
        for line in open(tr):
            try:
                m = json.loads(line)
            except Exception:
                continue
            c = (m.get("message") or {}).get("content")
            if m.get("type") == "assistant" and isinstance(c, list):
                for b in c:
                    if b.get("type") == "tool_use":
                        tools[b["name"]] = tools.get(b["name"], 0) + 1
                        if b["name"] == "Skill":
                            skills.append(b["input"].get("skill"))
                        if b["name"] in ("Agent", "Task"):
                            agents.append(b["input"].get("subagent_type"))
                    if b.get("type") == "text":
                        texts.append(b["text"])
    out["tools"] = tools
    out["skills"] = skills
    out["subagents"] = agents
    chat = "\n".join(texts)
    out["chat_words"] = len(chat.split())
    out["options"] = len(re.findall(r"^\s*(?:\*\*|#+\s*)?(?:Option |Variant )?[A-E][.)]\s", chat, re.M))
    out["essence_lines"] = len(re.findall(r"\*\*(Essence|Суть):\*\*", chat))
    out["tradeoffs"] = bool(re.search(r"Trade-?offs", chat, re.I))
    out["critique_words"] = bool(re.search(r"\bcritique|\bdiscard\b|\bdefer\b", chat, re.I))
    return out


for rd in sys.argv[1:]:
    for scen in sorted(os.listdir(rd)):
        sd = os.path.join(rd, scen)
        if not os.path.isdir(sd):
            continue
        for run in sorted(os.listdir(sd)):
            if run.startswith("run-"):
                try:
                    print(json.dumps(analyse(os.path.join(sd, run), scen, run), ensure_ascii=False))
                except Exception as e:
                    print(json.dumps({"scenario": scen, "run": run, "error": str(e)}))
