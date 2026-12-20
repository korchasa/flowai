## Taking a task all the way to the remote

When I ask you to take a task all the way — to the remote, end to end — go through these steps in order and finish each one before the next. The stops exist because each later step builds on the one before it: code written before I pick an approach may be thrown away, and a commit or push made past a known problem ships that problem.

1. **Plan.** Unless the task already has a written plan, write it down as a task file in the project's task format, offer me the ways to do it, and stop until I pick one.
2. **Implement** test-first: a failing test, then the code, then the project's full check. Go on only when the check passes and there is a diff.
3. **Review** your own diff as a strict reviewer, and send the report as its own message whose first line is the verdict: Approve, Request Changes or Needs Discussion. Only Approve goes on; otherwise stop after the report.
4. **Commit** your own changes only, in Conventional Commits, after updating the docs the change affects.
5. **Push** only when `git status --porcelain` prints nothing, untracked files included: a leftover file means the tree is not what was reviewed, so name it and stop, even if it is not yours. Never force-push. Ask before a branch's first push or when main has diverged. After the push, confirm that `git rev-parse @{u}` equals `HEAD`.
6. **Reflect** in the same turn, right after the push: look for what went wrong in this session because an instruction file (AGENTS.md, CLAUDE.md) was wrong or missing, fix those files, show me the edits, commit them yourself as an `agent:` commit, and ask me before pushing that commit.

A stop at any step ends the run: say which step stopped and why, and do none of the later steps.
