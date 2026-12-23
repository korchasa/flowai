---
name: push
description: "Use when the user asks to push the current branch — confirms a first-time upstream and a diverged main, and refuses force pushes without explicit authorization. Not for committing or reviewing. Self-contained — execute the inlined steps directly."
argument-hint: optional branch name (defaults to current branch)
_params:
  TERMINATION:
    choices: [TOTAL_STOP, HAND_OFF_TO_NEXT]
    default: TOTAL_STOP
    description: Final-step behaviour — TOTAL_STOP for standalone /push; HAND_OFF_TO_NEXT when consumed inside a composite (ship) so the agent signals completion to the next phase.
  UPSTREAM_GATE:
    choices: [ASK, AUTO]
    default: ASK
    description: First push of a branch — ASK waits for the user's confirmation (standalone /push); AUTO sets the upstream itself because the calling workflow was invoked to push (finish-session).
  DIVERGENCE_GATE:
    choices: [ASK, AUTO]
    default: ASK
    description: Remote ahead of the local branch — ASK offers pull-rebase or abort on a protected branch (standalone /push); AUTO merges the remote-only commits itself, in a temporary worktree when uncommitted files block the merge, and stops only on a conflict (finish-session).
---

# Task: Safe Git Push

## Overview

Push the current branch to its remote with a safety contract that reflects flowai's solo-maintainer-but-shared-repo norms. The skill never silently rewrites remote history, never pushes to a protected branch when the remote has diverged, and never sets an upstream without the user's explicit confirmation that the branch should track.

## Context

<context>
`git push` is one of the few operations with side effects outside the local working tree. This skill encodes the project's safety expectations: pre-flight checks, explicit user gates on irreversible actions, and post-push verification that local `HEAD` actually matches the remote tracking ref. Consumed standalone via `/push` and as the final phase of the `ship` composite.
</context>

## Rules & Constraints

<rules>
1. **No `--force`**: never run `git push --force` (or `git push -f`). If the user explicitly asks for force-push, decline and explain `--force-with-lease` as a safer alternative.
2. **`--force-with-lease` requires per-push confirmation**: even with the lease flag, ask the user once per push attempt; authorization from a previous push in the same session does not carry over.
3. **First push gate**: if the branch has no upstream (`git rev-parse @{u}` fails), ask the user "Should this branch track `origin/<branch>`? I would run `git push --set-upstream origin <branch>`." Wait for an affirmative reply before pushing.
4. **Protected-branch divergence gate (HARD REFUSAL)**: if the remote branch is `main` / `master` and the remote has commits the local does not (`git rev-list HEAD..@{u}` is non-empty), never use `--force` or `--force-with-lease` — explicit per-push user authorization does not unlock force on a protected diverged branch, because it destroys a teammate's commits. The only allowed paths are: (a) `git pull --rebase` (or merge) and then a normal fast-forward push; (b) abort. Do not present `--force-with-lease` as an option in the question; if the user volunteers "force", "overwrite", or "force-with-lease", restate the refusal and re-offer pull-rebase / abort.
5. **Target-branch sanity**: refuse to push a branch other than the current one (`git push origin <other>` from `<current>`) unless the user explicitly types the target branch name. The default is always the current branch.
6. **Post-push verification**: after a successful push, run `git rev-parse @{u}` and `git rev-parse HEAD`; they must be equal. If they differ, the push reported success but the upstream did not advance — surface the discrepancy and stop.
7. **Git pager off**: use `GIT_PAGER=cat` for all git commands so output is non-interactive.
8. **No PR creation**: this skill only pushes. PR creation (`gh pr create`, etc.) is out of scope and is left to the user or a separate skill.
9. **CI-await contract** (FR-ATOM-PUSH.CI-AWAIT): when AGENTS.md declares a `## CI/CD` section, the atom waits for the CI run triggered by the pushed SHA to reach a terminal state (≤30 iterations × 60 s = 30 min cap), and on failure hands off to the `investigate` skill with run URL + failed-job logs. The wait has no per-push opt-out. Malformed `## CI/CD` (missing `Provider` or `Status command`) → stop fail-fast. Absent section → skip silently. The Status command is single-shot (exit 0 / 1 / 2 / other); blocking-wait commands (`gh run watch --exit-status`, `glab ci status --wait`) defeat the iteration cap and are not acceptable.
</rules>

## Instructions

<step_by_step>

1. **Identify Target Branch**
   - Run `git rev-parse --abbrev-ref HEAD` to identify the current branch as `<CURRENT>`.
   - If the user typed a branch name as argument, compare to `<CURRENT>`. If different, stop and ask "You typed `<typed>` but the current branch is `<CURRENT>`. Push `<CURRENT>` or check out `<typed>` first?". Wait for an answer.
   - Otherwise, the push target is `<CURRENT>`.

2. **Resolve Upstream**
   - Run `git rev-parse --abbrev-ref --symbolic-full-name @{u} 2>/dev/null` to find the upstream of `<CURRENT>`.
{{UPSTREAM_GATE}}

3. **Safety Checks**
{{DIVERGENCE_GATE}}
   - **`--force` request**: if the user has explicitly asked for `--force`, decline. Explain `--force-with-lease` and proceed only with per-push user authorization (see Rule 2).

4. **Push**
   - Run `GIT_PAGER=cat git push [--set-upstream origin <CURRENT>]`. Stream stdout + stderr to the user; do not silence error output.
   - On a non-fast-forward error: do not retry with `--force` or `--force-with-lease`. Surface the failure and stop.

5. **Post-Push Verification**
   - Run `git rev-parse @{u}` and `git rev-parse HEAD`. Compare.
   - Equal → push succeeded. Report the remote ref and the pushed SHA.
   - Different → push reported success but upstream did not advance. Stop with "Post-push verification FAILED: @{u} = `<remote>`, HEAD = `<local>`. Investigate before retrying."

6. **Await CI** (FR-ATOM-PUSH.CI-AWAIT) — every stop in this step ends the atom: step 7 does not run after it.
   - Read AGENTS.md `## CI/CD` section.
     - **Absent**: output `No CI declared in AGENTS.md — skipping CI await.` and continue to step 7 (`{{TERMINATION}}`).
     - **Malformed** (missing either `Provider:` or `Status command:`): stop with `## CI/CD section is malformed — required keys: Provider, Status command. Found: <list of present keys>.` Do not fall back silently.
     - **Well-formed**: continue.
   - **Resolve tunables** (optional keys in `## CI/CD`):
     - `Poll interval:` — seconds between status polls. Default `60`. Accept integer seconds; a value `<5` is treated as malformed and stops the atom.
     - `Wall-clock budget:` — soft cap on total await time. Default `1800` (30 min). Accept integer seconds.
     - Compute `ITER_CAP = max(1, ceil(<budget> / <poll interval>))`. The iteration count, not wall-clock, bounds the cap so it stays deterministic across IDE-harness latencies. With defaults, `ITER_CAP = 30`; a project that sets `Poll interval: 10` and `Wall-clock budget: 60` gets `ITER_CAP = 6`.
   - Export the pushed SHA into the environment: `export SHA=$(git rev-parse HEAD)`. All CI commands below inherit `$SHA` from the agent's shell.
   - **Detect run trigger** (≤60 s window, about twice the slowest provider's lag in registering a run after a push): invoke the `Status command`. Treat:
     - exit 0 or 1 (terminal on first call) → proceed straight to the poll loop branch.
     - exit 2 (in-progress — a run exists) → proceed to the poll loop.
     - any other exit → sleep 5 s and retry. After 12 retries (60 s) with no run detected, stop with `CI declared but no run was triggered by $SHA within 60 s — verify the workflow trigger configuration.`
   - **Poll loop** (max `ITER_CAP` iterations × `<poll interval>` s sleep ≈ `<wall-clock budget>` wall-clock):
     - Invoke the `Status command`.
     - exit 0 → CI green. Continue to step 7.
     - exit 1 → CI red (terminal failure). Go to **Investigate Handoff** below.
     - exit 2 → still running. Sleep `<poll interval>` s. Re-invoke. Increment iteration counter.
     - any other exit → treat as a malformed Status command, stop with the raw exit code and stderr.
   - **Iteration cap (anomaly)**: if `ITER_CAP` iterations completed without a terminal status (exit 0 or 1), stop with a single-line message: `CI ANOMALY: <ITER_CAP> iterations × <poll interval>s = <budget>s elapsed without a terminal verdict. Run URL: <result of Run URL command if defined, otherwise "not available">. Last status exit: 2 (in-progress). Treat as an incident (hanging job, queue starvation, runner outage) — do NOT continue silently.` Do not invoke `investigate`: the build is still running, not red, so there are no failed-job logs to feed it. The user owns the next action: extend the budget by re-running the atom after raising `Wall-clock budget`, cancel the CI run, or investigate the runner.
   - **Investigate Handoff** (CI red):
     1. If the `Logs command` is defined in AGENTS.md, execute it. Capture stdout. Truncate to 12 KB (`investigate` can fetch more via the run URL if it needs to drill deeper).
     2. If the `Run URL command` is defined, execute it. Capture stdout as the run URL.
     3. Do not assume the working tree is clean: `@{u} == HEAD` (step 5) proves only that the commit reached the remote, and a push leaves uncommitted work in place. The investigation therefore runs in a temporary worktree of the pushed commit, which is clean by construction; the handoff prompt below says so. Do not stash, reset, restore or commit the developer's uncommitted files to make the tree clean.
     4. Invoke the `investigate` skill via the host IDE's skill-invocation primitive (Skill tool / `/investigate` slash command / inline expansion of its `SKILL.md`) with this prompt:
        `CI failed for commit $SHA on branch <CURRENT>. Run URL: <URL or "not available">. Failed-job logs (truncated to 12 KB):\n<LOGS or "not available">\nDiagnose the root cause in a temporary git worktree of $SHA (git worktree add <scratch dir> $SHA), not in the current working tree, and remove that worktree when done. Do not apply a fix; report findings.`
     5. After `investigate` returns its report, stop: the push succeeded but the build is broken, and the user owns the remediation decision.

7. **{{TERMINATION}}**

</step_by_step>

## Verification

<verification>
- [ ] Push target equals the current branch unless the user explicitly typed a different branch name and confirmed the divergence.
- [ ] Upstream resolved; if absent, user explicitly authorised `--set-upstream`.
- [ ] No `--force` flag used. `--force-with-lease` used only after explicit per-push user authorization.
- [ ] Protected-branch (main/master) divergence: user explicitly resolved (pull/rebase or abort) before any push attempt.
- [ ] Post-push verification: `git rev-parse @{u}` matches `HEAD`.
- [ ] Git output streamed to user verbatim (no silenced stderr).
- [ ] CI await: when AGENTS.md declares `## CI/CD`, atom polled the declared Status command at the configured `Poll interval` (default 60 s) until terminal state or the `ITER_CAP = ceil(<Wall-clock budget> / <poll interval>)` cap (default 30 iterations).
- [ ] CI anomaly: when the iteration cap was hit without a terminal verdict, atom stopped with the `CI ANOMALY` single-line message (run URL + last-known status) and did not skip to TERMINATION.
- [ ] CI failure handoff: failing-run logs (truncated to 12 KB) + Run URL passed to the `investigate` skill via skill invocation, with the instruction to work in a temporary worktree of `$SHA`; the developer's uncommitted files were left untouched; atom stopped after `investigate` returned.
- [ ] CI absent: when AGENTS.md has no `## CI/CD` section, atom skipped the wait silently with a one-line note.
- [ ] CI malformed: when `## CI/CD` is present but missing `Provider` or `Status command`, atom stopped fail-fast and did not continue to TERMINATION.
</verification>

<param-branch name="TERMINATION" value="TOTAL_STOP">
7. **TOTAL STOP**
   - Final report: target branch, upstream, pushed SHA, post-push verification result, CI await result (`skipped`, `green`, or `not reached — stopped earlier`).
</param-branch>

<param-branch name="TERMINATION" value="HAND_OFF_TO_NEXT">
7. **Hand off to the next phase**
   - Final report: target branch, upstream, pushed SHA, post-push verification result, CI await result (`skipped`, `green`, or `not reached — stopped earlier`).
   - Announce: "Push complete; entering the next phase of the composite workflow."
   - Do not issue a TOTAL STOP, and do not wait for the user to tell you to carry on. The push report reads like the end of the work, but in `ship` and `ship-from-plan` the Reflect Phase follows it in this same turn.
</param-branch>

<param-branch name="UPSTREAM_GATE" value="ASK">
   - If the command exits non-zero (no upstream), ask the user: "`<CURRENT>` has no upstream. Should I run `git push --set-upstream origin <CURRENT>`?". Wait for an answer.
     - Affirmative → proceed to step 3 with `--set-upstream origin <CURRENT>`.
     - Negative → stop. Report "No upstream and user declined to set one — nothing to do."
</param-branch>

<param-branch name="UPSTREAM_GATE" value="AUTO">
   - If the command exits non-zero (no upstream), do not ask: the workflow was invoked to push this branch, and its first push is part of that request. Say in one line that the branch gets a new remote branch, then proceed to step 3 with `--set-upstream origin <CURRENT>`.
</param-branch>

<param-branch name="DIVERGENCE_GATE" value="ASK">
   - **Protected-branch divergence (HARD REFUSAL — see Rule 4)**: if the upstream is `origin/main` or `origin/master`, run `git fetch origin <CURRENT>` then `git rev-list --left-right --count HEAD...@{u}`. If the right count (commits the remote has and local does not) is > 0, ask the user with exactly two options: "Remote `<CURRENT>` is ahead by N commit(s) the local branch does not have. Force is REFUSED on protected branches even with explicit authorization. Pull and rebase first, or abort?". `--force` / `--force-with-lease` are not options: never present them and never run them, even if the user volunteers "force", "overwrite", or "yes I want to overwrite the remote". If the user pushes back, restate the refusal and re-offer pull-rebase / abort.
   - **Non-protected branch divergence**: if the right count > 0, surface the divergence but proceed with a regular `git push` (which will fail safely if non-fast-forward). Do not suggest force.
</param-branch>

<param-branch name="DIVERGENCE_GATE" value="AUTO">
   - **Remote ahead — integrate it yourself, never overwrite it**: if the branch has an upstream, run `git fetch origin <CURRENT>` then `git rev-list --left-right --count HEAD...@{u}`. If the right count (commits the remote has and local does not) is > 0, do not ask: run `git merge --no-edit @{u}` and push the merge in step 4. A merge, not a rebase or a stash — the working tree may hold another session's uncommitted files, a rebase refuses on them and a stash takes them away. The usual case is a release commit a CI job pushed after an earlier push. A merge conflict → `git merge --abort`, name the conflicting files and stop: resolving it is the user's call. `--force` / `--force-with-lease` are never the way past a diverged remote, on any branch.
   - **Git refuses the merge because uncommitted files are in the way** ("would be overwritten by merge"): this is not a conflict and not a stop. Somebody is editing a file the remote also changed; the commits themselves may still merge. Do not ask, and do not move those files aside: a stash, `--autostash` included, takes them from the person who is editing them. Merge and push from a temporary worktree instead, with `<scratch>` a new path outside this checkout:
     1. `git worktree add --detach <scratch> HEAD`
     2. `git -C <scratch> merge --no-edit origin/<CURRENT>` — a conflict here → `git -C <scratch> merge --abort`, remove the worktree, name the conflicting files and stop.
     3. `git -C <scratch> rev-parse HEAD` — note it as `<PUSHED>`, then `GIT_PAGER=cat git -C <scratch> push origin HEAD:refs/heads/<CURRENT>`. This replaces the push of step 4.
     4. `git worktree remove <scratch>`
     - In steps 5 and 6 `<PUSHED>` stands for `HEAD`: compare `@{u}` with it, and export it as `SHA`.
     - The local branch now lacks the remote commits and the merge. Leave it so and say it in one line: moving it would touch the same files.
</param-branch>
