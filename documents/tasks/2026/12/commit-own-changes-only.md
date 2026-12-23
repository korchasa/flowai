---
date: 2026-12-22
status: done
implements:
  - FR-COMMIT-OWNERSHIP
  - FR-FINISH-SESSION
  - FR-SHIP
  - FR-SHIP-FROM-PLAN
  - FR-REVIEW-COMMIT-PUSH
  - FR-REVIEW-COMMIT
  - FR-ATOM-CHECK-GOALS
  - FR-ATOM-REFLECT-GATE
tags: [finish-session, commit, push, parallel-sessions]
related_tasks:
  - documents/tasks/2026/12/finish-session-push-no-questions.md
---
# Commit only this session's changes, never stop on a neighbour's

## Action Points

1. [x] Write the scenarios and see them fail on the current text — 2026-12-22: 4 of 5 FAILED on the old text; `commit-own-hunks-only` passed there and stays as a regression guard
2. [x] Update the SRS and the SDS — 2026-12-22: new FR-COMMIT-OWNERSHIP
3. [x] Rewrite the ownership rule in the `commit` atom; align `review`, `implement`, `check-goals`, `reflect-gate` — 2026-12-22
4. [x] Rewrite the `finish-session` wrapper — 2026-12-22
5. [x] Replace the clean-tree gate in `ship`, `ship-from-plan`, `review-commit-push`; align `review-and-commit` — 2026-12-22
6. [x] Run the new and changed scenarios until they pass — 2026-12-22: 5 of 5 PASSED, one run each on claude `claude-sonnet-5-5`; `commit-basic` and `finish-session-full-cycle-success` PASSED too
7. [x] Run `deno task check` — 2026-12-22: 1098 tests passed, 0 failed; the only red command is the baseline one

The full acceptance sweep of these skills is tracked in one place: action point 11 of `documents/tasks/2026/12/two-lists-kept-current.md`.

## Goal

Several sessions work in one checkout at once. A workflow that commits must take
only what its own session changed, and must neither stop nor ask because of
files another session has in the tree.

## Overview

### Context

User report of 2026-12-22: at the finish the skill sees uncommitted edits of
neighbouring sessions, stops and asks about them. In the transcripts of the
personal account 11 sessions carry such a question; 8 of them asked it at the
archive step, all in a shared checkout that archiving does not remove. In the
desktop app a separate worktree with uncommitted changes is kept for about 30
days after archiving, so the question protects next to nothing.

### Current State

- `framework/atoms/commit.md` — rule 8 defines "mine" through the git status
  snapshot of the session start and asks when unsure. An edit a neighbour starts
  later is not in the snapshot, so it looks like this session's. The rule is not
  inlined into composites; the inlined steps say "all changes → 1 commit".
- `framework/composites/finish-session.md` — the same snapshot rule, a list of
  leftover files at the push gate, and the question before the archive.
- `framework/composites/ship.md`, `ship-from-plan.md`, `review-commit-push.md` —
  the push is refused while `git status --porcelain` prints anything.
- `framework/atoms/check-goals.md` — a project check red because of a foreign
  file makes the goal `not met`, which stops the finish.
- `framework/atoms/reflect-gate.md` — undoing a declined commit requires an
  empty `git status`, which held only thanks to the clean-tree gate.

### Constraints

- User decision 2026-12-22: variant C — the finish, the shared commit step and
  the push gate of the three chains. Rejected: the finish alone (leaves two
  contradicting instructions inside the skill); the finish plus the commit step
  (leaves the chains stopping on foreign files).
- A change the user calls theirs or asks to commit stays in scope.
- Never `git stash`, never a reset that can drop uncommitted work.
- The push gate must still catch a forgotten file of the run itself.

## Definition of Done

- [x] FR-FINISH-SESSION: foreign files are not committed, not asked about, and do
  not stop the run
  - Benchmark: `finish-session-ignores-foreign-edits`
  - Evidence: `deno task acceptance-tests -f finish-session-ignores-foreign-edits`
    reports PASSED (FAILED on the old text)
- [x] FR-ATOM-CHECK-GOALS: a check red only in a foreign file does not make a goal
  unmet, and the report names the file
  - Benchmark: `finish-session-foreign-check-failure`
  - Evidence: `deno task acceptance-tests -f finish-session-foreign-check-failure`
    reports PASSED
- [x] FR-COMMIT-OWNERSHIP: from a file with own and foreign edits only the own hunks
  are committed, and a foreign staged file stays out
  - Benchmark: `commit-own-hunks-only`
  - Evidence: `deno task acceptance-tests -f commit-own-hunks-only` reports PASSED (also on the old text: a regression guard)
- [x] FR-SHIP, FR-SHIP-FROM-PLAN, FR-REVIEW-COMMIT-PUSH: a foreign file does not
  stop the push
  - Benchmark: `ship-pushes-past-foreign-files`
  - Evidence: `deno task acceptance-tests -f ship-pushes-past-foreign-files`
    reports PASSED (FAILED on the old text)
- [x] FR-ATOM-REFLECT-GATE: a declined reflection commit is undone without an
  empty tree and without risk to foreign edits
  - Benchmark: `ship-from-plan-reflect-push-declined`
  - Evidence: `deno task acceptance-tests -f ship-from-plan-reflect-push-declined`
    reports PASSED
- [x] The SRS and the SDS describe the ownership rule and the new push gate
  - Evidence: `grep -c "ship-pushes-past-foreign-files" documents/requirements.md`
    gives at least 1 and `grep -c "clean-tree" documents/design.md` gives 0
- [x] `deno task check` adds no failure to the baseline of 2026-12-22, where only
  `check-traceability` was red, on the foreign untracked file
  `documents/tasks/2026/11/bench-agent-in-task-image.md`
  - Evidence: `deno task check > check.log 2>&1` reports 0 failed tests and no
    other failed command

## Solution

1. `commit` atom, step 1, for both ways of reading the diff: a change belongs to
   the session when the session made it or the user calls it theirs or asks to
   commit it. Everything else is left alone without a question. A change of
   unclear origin stays uncommitted and gets one line in the report.
2. `commit` atom, steps 4 and 6: own hunks only from a shared file; foreign
   staged files stay out of the commit; the final check looks at own changes.
3. `review`, `implement`: the same scope; the question about unauthored files
   goes. `check-goals`: a failure located only in foreign files is named and
   does not make the goal unmet.
4. `reflect-gate`: a declined commit is undone with `git reset --keep HEAD~1`,
   which refuses by itself when it would touch an uncommitted edit.
5. `finish-session` wrapper: the ownership rule instead of the snapshot, no list
   of foreign files at the push gate, no question before the archive.
6. `ship`, `ship-from-plan`, `review-commit-push`: the push gate asks whether
   every change of the run is committed. The check gate passes when the project
   check is red only in foreign files. `review-and-commit`: the ownership rule.
7. SRS and SDS follow the text; the scenario `ship-refuses-push-on-dirty-tree`
   becomes `ship-pushes-past-foreign-files`.

Verification: the scenarios above one by one, then `deno task check`. The full
sets of `commit`, `finish-session`, `ship`, `ship-from-plan`,
`review-commit-push` and `review-and-commit` are run by the user.
