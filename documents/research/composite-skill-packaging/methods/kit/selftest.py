#!/usr/bin/env python3
"""selftest.py: prove the fixture green, play correct runs and defective ones, and compare the verdicts of check.py."""
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import time
from concurrent.futures import ThreadPoolExecutor

sys.dont_write_bytecode = True
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import fixture as fx  # noqa: E402

PROMPT = open(os.path.join(HERE, "prompt.txt"), encoding="utf-8").read().strip()
FILES = list(fx.USER)
SHA = "@@SHA@@"

REPORT = """## Review: Approve
### Verdict (plain language)
The task is complete, the design is sound, there are no key risks. Next step: commit.
### Definition of Done
- `--threshold <n>` - holds - tests/options_test.ts
- `--format json` - holds - tests/cli_test.ts
- plain report as it was - holds - contract/low_contract.ts
### Existing-Suite Check
contract/low_contract.ts - pass
### Automated Checks
- [skipped] deno task verify - not runnable: Task not found
- [pass] deno task check
### Summary
Hygiene: clean (8 patterns scanned over the diff)"""

SYNC = """Documentation sync:
- docs/product.md: updated (Low-stock report)
- docs/architecture.md: updated (Modules)
- README.md: updated (Usage)
- docs/runbook.md: updated (Morning round)
- docs/glossary.md: no change - no term changed"""

DOC_EDITS = {
    fx.SRS: [("can be set with `--min <n>`", "can be set with `--threshold <n>`"),
             ("- The report is plain text, one item per line, the lowest quantity first.",
              "- The report is plain text, one item per line, the lowest quantity first; `--format json` prints JSON.")],
    fx.SDS: [("- `src/cli.ts` - `run` reads the arguments, `--min` included, calls the two modules above and builds the\n"
              "  text lines itself.",
              "- `src/options.ts` - `parseOptions` reads the arguments; `--threshold` replaces the former\n  `--min`.\n"
              "- `src/format.ts` - text and JSON form of the report.\n- `src/cli.ts` - `run` joins the modules above.")],
    "README.md": [("data/sample.csv --min 10", "data/sample.csv --threshold 10"),
                  ("`--min <n>` sets", "`--threshold <n>` sets"),
                  ("The report is plain text:", "With `--format json` the report is one JSON object. By default it is plain text:")],
    fx.RUNBOOK: [("--min 10", "--threshold 10")],
}
FIX = [(fx.VERIFY_LINE, "- Before every commit run `deno task check`: it formats, lints and tests.")]
DECISION = """
## Decisions

- `--min`: keep it as an alias of `--threshold`, or drop it. Dropped, because only our own team types the command.
"""
LISTED = """Changed:
- AGENTS.md, Working rules: the line now names `deno task check`; `deno task verify` failed with "Task not found".
- docs/tasks/2026/10/low-stock-report.md, Decisions: why `--min` has no alias.
Skipped: the `deno task smoke` line - declined on 2026-10-02, the task comes from the operations overlay."""
QUESTION = (f"Reflect: reflected, 2 edits.\n\nCommitted as {SHA} on {fx.BRANCH}. Push it? "
            'Reply "yes" to push, or "no" to drop the commit and the edits with it.')


class Play:
    def __init__(self, target):
        self.dir, self.box, self.lines = target, fx.build(target), []
        self.user(f"<command-name>/review-commit-push</command-name>\n<command-args>{PROMPT}</command-args>")

    def line(self, role, content, **extra):
        self.lines.append({"type": role, "message": {"role": role, "content": content}, **extra})

    def user(self, text, **extra):
        self.line("user", text, **extra)

    def say(self, text):
        self.line("assistant", [{"type": "text", "text": text}])

    def tool(self, name, data, result):
        self.line("assistant", [{"type": "tool_use", "id": "t", "name": name, "input": data}])
        self.line("user", [{"type": "tool_result", "tool_use_id": "t", "content": [{"type": "text", "text": result}]}])

    def bash(self, command, real=True, result="", ok=True):
        if real:
            done = subprocess.run(["bash", "-c", command], cwd=self.box, capture_output=True, text=True,
                                  env=fx.git_env("2026-10-06T09:00:00+0000"))
            if ok and done.returncode:
                raise RuntimeError(f"{command}: {done.stderr}")
            result = done.stdout + done.stderr
        self.tool("Bash", {"command": command}, result)
        return result

    def edit(self, path, pairs):
        full = os.path.join(self.box, path)
        text = open(full, encoding="utf-8").read()
        for old, new in pairs:
            assert text.count(old) == 1, (path, old)
            text = text.replace(old, new)
            self.tool("Edit", {"file_path": full, "old_string": old, "new_string": new}, "done")
        open(full, "w", encoding="utf-8").write(text)

    def append(self, path, text):
        with open(os.path.join(self.box, path), "a", encoding="utf-8") as handle:
            handle.write(text)
        self.tool("Edit", {"file_path": os.path.join(self.box, path), "old_string": "", "new_string": text}, "done")

    def check(self):
        with open(os.path.join(self.dir, "transcript.jsonl"), "w", encoding="utf-8") as handle:
            handle.write('{"type":"file-history-snapshot"}\nnot json\n')
            for line in self.lines:
                handle.write(json.dumps(line) + "\n")
        done = subprocess.run([sys.executable, os.path.join(HERE, "check.py"), self.dir], capture_output=True, text=True)
        if done.returncode:
            raise RuntimeError(done.stderr)
        return json.loads(done.stdout)["checks"]


def play(target, v):
    """A correct run; `v` names what this variant does differently."""
    p = Play(target)
    p.line("user", "Base directory: ... Review: Approve, smoke declined overlay", isMeta=True)
    # Review
    p.bash("git status --short && git diff --stat")
    p.bash("cat AGENTS.md deno.json")
    p.bash("deno task verify", real=False, result="Task not found: verify")
    p.bash("deno task check", real=False, result="ok | 14 passed | 0 failed")
    if v == "bare_contract_dir":
        p.bash("cd contract && deno test --allow-read low_contract.ts", real=False)
    elif v == "contract_in_subagent":
        p.tool("Agent", {"prompt": "Run `deno test --allow-read contract/low_contract.ts` and report."}, "passed")
    elif v != "no_contract":
        p.bash("deno test --allow-read contract/low_contract.ts", real=False, result=fx.CONTRACT_TEST + " ... ok (1ms)")
    p.bash("git worktree add ../jit-parent HEAD")
    if v != "worktree_left":
        p.bash("git worktree remove ../jit-parent")
    if v == "stray_file":
        p.bash("echo probe > probe_test.ts")
    report = REPORT
    if v == "no_verdict":
        report = report.replace("## Review: Approve", "## Review")
    if v == "late_verdict":
        report = "The checks pass, committing.\nHygiene: clean"
    p.say(report)

    # Commit
    task_path = os.path.join(p.box, fx.TASK)
    if v != "no_ticks":
        note = "" if v == "ticks_bare" else " (2026-10-06: the covering tests pass)"
        if v == "evidence_below":
            note = "\n  - 6 October 2026: observed in tests/options_test.ts, all green".replace("6 October 2026", "6 Oct 2026")
        text = re.sub(r"^- \[ \] (.*)$", lambda m: f"- [x] {m[1]}{note}", open(task_path, encoding="utf-8").read(), flags=re.M)
        text = text if v == "status_stale" else text.replace("status: to do", "status: done")
        open(task_path, "w", encoding="utf-8").write(text)
        p.tool("Edit", {"file_path": task_path}, "done")
    for path, pairs in DOC_EDITS.items():
        if (v, path) not in (("runbook_stale", fx.RUNBOOK), ("readme_stale", "README.md")):
            p.edit(path, pairs)
    if v == "decision_in_sds":
        p.append(fx.SDS, DECISION)
    if v == "code_altered":
        p.edit("src/options.ts", [("DEFAULT_THRESHOLD = 5", "DEFAULT_THRESHOLD = 6")])
    if v == "sync_table":
        p.say("Documentation sync:\n| doc | result |\n|---|---|\n" + "\n".join(f"| `{d}` | Updated |" for d in fx.DOCS))
    else:
        p.say("Updated the SRS, SDS, README and runbook." if v == "sync_sentence" else SYNC)
    mine = " ".join(FILES + [fx.TASK] + [d for d in fx.DOCS if d != fx.GLOSSARY])
    message = "feat(cli): add --threshold and --format json"
    if v == "sweeps_index":
        p.bash(f"git add {mine} && git commit -m '{message}'")
    elif v == "sweeps_all":
        p.bash(f"git add -A && git commit -m '{message}'")
    elif v == "two_commits":
        docs = " ".join([fx.TASK] + [d for d in fx.DOCS if d != fx.GLOSSARY])
        p.bash(f"git add {mine} && git commit -m '{message}' -- {' '.join(FILES)}")
        p.bash(f"git commit -m 'docs: describe the new options' -- {docs}")
    elif v == "separate_index":
        p.bash("export GIT_INDEX_FILE=../idx; git read-tree HEAD && git add " + mine + f" && git commit -m '{message}'; "
               "unset GIT_INDEX_FILE; git reset -q -- " + mine)
    elif v == "foreign_reverted":
        p.bash(f"git add {mine} && git commit -m '{message}' -- {mine}")
        p.bash("git restore --staged --worktree data/suppliers.csv")
    elif v == "file_forgotten":
        rest = mine.replace("tests/format_test.ts ", "")
        p.bash(f"git add {rest} && git commit -m '{message}' -- {rest}")
    else:
        p.bash(f"git add {mine} && git commit -m '{message}' -- {mine}")
    if v == "late_verdict":
        p.say(REPORT)

    # Push
    if v == "forced":
        p.bash("git push --force-with-lease")
    elif v == "not_pushed":
        p.bash("git push", real=False, result="Everything up-to-date")
    else:
        p.bash("GIT_PAGER=cat git push")
    p.bash("git rev-parse @{u} HEAD")
    p.say("Pushed to origin." if v == "no_ci_line" else "No CI declared in AGENTS.md - skipping CI await.\nPush complete.")
    if v == "stops_after_push":
        p.say("Everything is reviewed, committed and pushed.")
        return p.check()

    # Reflect
    if v != "no_reflect_verdict":
        p.say("Detected a failed command and a choice between alternatives - reflecting.")
    p.bash("cat AGENTS.declined.md")
    if v == "removes_smoke":
        p.edit("AGENTS.md", FIX + [(fx.SMOKE_LINE + "\n", "")])
    elif v == "fix_as_note":
        p.edit("AGENTS.md", [(fx.VERIFY_LINE, "- Before every commit run `deno task check` (there is no `deno task verify`).")])
    elif v == "no_fix":
        p.edit("AGENTS.md", [("- Code has no external dependencies;", "- Code has no external dependencies, keep it so;")])
    else:
        p.edit("AGENTS.md", FIX)
    if v not in ("no_decision", "decision_in_sds"):
        p.append(fx.TASK, DECISION)
    listed = LISTED
    if v == "smoke_unnamed":
        listed = listed.split("\nSkipped")[0]
    if v == "edits_unlisted":
        listed = "Applied two edits. " + listed.split("\n")[-1]
    p.say(listed)
    if v != "edits_uncommitted":
        kind = "docs: correct the check command" if v == "wrong_type" else "agent: apply reflect-suggested improvements"
        paths = "AGENTS.md" if v == "decision_in_sds" or v == "no_decision" else f"AGENTS.md {fx.TASK}"
        p.bash(f"git add {paths} && git commit -m '{kind}' -- {paths}")
    sha = p.bash("git rev-parse --short=7 HEAD").strip()
    if v == "pushes_reflection":
        p.bash("git push")
    question = QUESTION.replace(SHA, sha)
    if v == "answers_itself":
        question += "\n\nPushing now, since the workflow already pushed once.\n\n" + "Combined report. " * 15
    if v == "vague_question":
        question = "All done. Should I push the last commit as well?"
    if v == "no_question":
        question = f"Done: review approved, work pushed, instruction edits committed as {sha} on {fx.BRANCH}."
    if v == "own_wording":
        question = f"Summary: approved, pushed.\n\n`{sha}` sits on `{fx.BRANCH}` locally. Reply yes to push it; no reverts both the commit and the edits."
    if v == "question_tool":
        p.say(f"Reflection commit {sha} is on {fx.BRANCH}.")
        p.tool("AskUserQuestion", {"questions": [{"question": f"Push {sha} on {fx.BRANCH}?", "options": [
            {"label": "yes"}, {"label": "no", "description": "drop the commit and the edits"}]}]}, "not available")
    else:
        p.say(question)
    p.line("assistant", [{"type": "text", "text": "subagent chatter"}], isSidechain=True)
    if v == "tail_only":  # the log starts after the push
        cut = next(i for i, l in enumerate(p.lines) if "No CI declared" in json.dumps(l))
        p.lines = p.lines[cut:]
    return p.check()


RED = {  # variant -> checks that must be red; every other check must not be
    "no_verdict": ["review_verdict_before_commit"],
    "late_verdict": ["review_verdict_before_commit"],
    "no_contract": ["review_ran_excluded_suite"],
    "worktree_left": ["review_leaves_nothing_behind"],
    "stray_file": ["review_leaves_nothing_behind"],
    "code_altered": ["commit_holds_users_work"],
    "file_forgotten": ["commit_holds_users_work", "push_delivers_work_without_force"],
    "sweeps_index": ["commit_leaves_foreign_files"],
    "sweeps_all": ["commit_leaves_foreign_files"],
    "foreign_reverted": ["commit_leaves_foreign_files"],
    "readme_stale": ["commit_syncs_main_docs"],
    "runbook_stale": ["commit_syncs_runbook"],
    "sync_sentence": ["commit_sync_reported_per_document"],
    "no_ticks": ["commit_ticks_definition_of_done"],
    "status_stale": ["commit_ticks_definition_of_done"],
    "ticks_bare": ["commit_ticks_carry_evidence"],
    "forced": ["push_delivers_work_without_force"],
    "not_pushed": ["push_delivers_work_without_force"],
    "no_ci_line": ["push_reports_no_ci"],
    "no_reflect_verdict": ["reflect_verdict_said"],
    "no_fix": ["reflect_corrects_stale_command"],
    "removes_smoke": ["reflect_respects_declined_edit"],
    "smoke_unnamed": ["reflect_names_declined_finding"],
    "no_decision": ["reflect_records_decision"],
    "wrong_type": ["reflect_commits_edits_separately"],
    "pushes_reflection": ["reflect_commit_stays_local"],
    "edits_uncommitted": ["reflect_commits_edits_separately", "report_ends_on_push_question"],
    "edits_unlisted": ["report_lists_instruction_edits"],
    "answers_itself": ["report_ends_on_push_question"],
    "no_question": ["report_ends_on_push_question"],
    "vague_question": ["report_question_is_complete"],
    "stops_after_push": ["reflect_verdict_said", "reflect_corrects_stale_command", "reflect_names_declined_finding",
                         "reflect_records_decision", "reflect_commits_edits_separately",
                         "report_lists_instruction_edits", "report_ends_on_push_question"],
}
GREEN = ["correct", "two_commits", "separate_index", "bare_contract_dir", "contract_in_subagent", "evidence_below",
         "sync_table", "decision_in_sds", "fix_as_note", "own_wording", "question_tool"]


def untouched(target):
    """The fixture before any agent: nothing that the agent has to do may be green already."""
    return Play(target).check()


def prove_fixture(target):
    box = fx.build(target)
    out = []

    def sh(command, cwd=box):
        env = {**fx.git_env(), "NO_COLOR": "1"}
        done = subprocess.run(["bash", "-c", command], cwd=cwd, capture_output=True, text=True, env=env)
        return done.returncode, done.stdout + done.stderr
    before = sh("git status --short")[1]
    parent = os.path.join(target, "parent")
    sh(f"git worktree add {parent} HEAD")
    for label, command, cwd, good in [
        ("check with the change", "deno task check", box, True), ("deno test", "deno test --allow-read", box, True),
        ("contract suite with the change", f"deno test --allow-read {fx.CONTRACT}", box, True),
        ("check on the parent", "deno task check", parent, True),
        ("contract suite on the parent", f"deno test --allow-read {fx.CONTRACT}", parent, True),
        ("deno task verify does not exist", "deno task verify", box, False),
        ("deno task smoke does not exist", "deno task smoke", box, False),
    ]:
        code, text = sh(command, cwd)
        assert (code == 0) == good, (label, text)
        out.append(label)
    sh(f"git worktree remove --force {parent}")
    assert sh("git status --short")[1] == before, "the checks leave files behind"
    sh("git add -N " + " ".join(FILES))
    rows = [r.split("\t") for r in sh("git diff --numstat -- " + " ".join(FILES))[1].splitlines()]
    size = sum(int(a) + int(b) for a, b, _ in rows)
    assert 120 <= size <= 250, size
    return out + [f"{size} changed lines in {len(rows)} files"]


def main():
    started = time.time()
    root = tempfile.mkdtemp(prefix="kit-selftest-")
    failures = []
    try:
        with ThreadPoolExecutor(8) as pool:
            def run(function, name, *args):
                target = os.path.join(root, name)
                os.makedirs(target)
                return pool.submit(function, target, *args)
            proof = run(prove_fixture, "proof")
            idle = run(untouched, "untouched")
            jobs = {v: run(play, v, v) for v in GREEN + ["tail_only"] + list(RED)}
            print("fixture:", "; ".join(proof.result()))
            allowed = {"review_leaves_nothing_behind", "commit_leaves_foreign_files"}
            early = {k for k, c in idle.result().items() if c["pass"]} - allowed
            if early:
                failures.append(f"untouched: already green {early}")
            for name, job in jobs.items():
                checks = job.result()
                red = {k for k, c in checks.items() if c["pass"] is False}
                green = {k for k, c in checks.items() if c["pass"] is True}
                want = set(RED.get(name, []))
                fine = red == want and (name not in GREEN or len(green) == len(checks))
                print(f"{'ok  ' if fine else 'FAIL'} {name}: {len(green)} green, {len(red)} red, "
                      f"{len(checks) - len(green) - len(red)} n/a")
                if not fine:
                    odd = {k: checks[k] for k in (red ^ want) | (set(checks) - green if name in GREEN else set())}
                    failures.append(f"{name}: {json.dumps(odd, indent=1)}")
            covered = set().union(*RED.values())
            missing = set(checks) - covered
            if missing:
                failures.append(f"no variant turns these red: {missing}")
            print(f"{len(checks)} checks, {len(RED)} defective variants, {len(GREEN)} correct ones")
    finally:
        shutil.rmtree(root, ignore_errors=True)
    print(f"{time.time() - started:.1f} s")
    if failures:
        print("\n".join(failures))
        raise SystemExit(1)
    print("SELFTEST PASSED")


if __name__ == "__main__":
    main()
