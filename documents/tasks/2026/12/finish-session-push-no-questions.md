---
date: 2026-12-20
status: done
implements:
  - FR-FINISH-SESSION
  - FR-ATOM-PUSH
  - FR-ATOM-REFLECT-GATE
tags: [finish-session, push, reflect]
related_tasks:
  - documents/tasks/2026/12/session-status-updates-task.md
---
# finish-session: push without questions

## Goal

The user invokes `finish-session` to check, commit and push the session's work.
The run must not stop to ask about a push: not about the first push of a branch,
not about a remote that moved ahead, not about the reflection's own commit.

## Overview

### Context

`finish-session` is built from shared atoms. The `push` atom asks before setting
an upstream and, on a protected branch the remote has moved ahead of, offers
pull-rebase or abort. The `reflect-gate` atom asks whether to push its `agent:`
commit and forbids treating any earlier authorization as the answer. In the
session of 2026-12-19..20 the agent asked about the reflection's commit although
the user had said "commit and push" and the project pre-authorizes pushes to
`main`; the user called the question a hard prohibition to remove.

### Current State

- `framework/atoms/push.md` steps 2-3 — the upstream question and the divergence
  question.
- `framework/atoms/reflect-gate.md` step 6 — the push question and the undo on
  "no".
- `framework/composites/finish-session.md` — gates and verification name both
  questions.

### Constraints

- User decision 2026-12-20: in `finish-session` every push goes without a
  question, the first push included. In projects reviewed through merge
  requests the review happens there; in flowai the push to `main` is
  pre-authorized.
- The standalone `push` skill and the other composites keep their questions
  (atom params default to `ASK`).
- Force stays refused on every path.

## Definition of Done

- [x] FR-FINISH-SESSION: the run pushes the feature work (first push, upstream
  set by the agent) and the reflection's commit without any question
  - Benchmark: `finish-session-reflect-before-archive`
  - Evidence: `deno task acceptance-tests -f finish-session-reflect-before-archive`
    reports PASSED (FAILED on the old text: item `no_push_questions`)
- [x] FR-ATOM-PUSH, FR-ATOM-REFLECT-GATE: the other skills keep their questions
  - Evidence: `grep -c "Pull and rebase first" framework/core/skills/push/SKILL.md`
    gives 1 and `grep -c "Push it? Reply" framework/core/skills/ship/SKILL.md`
    gives 1
- [x] SRS and SDS describe the gates and the 2026-12-20 decision
  - Evidence: `grep -c "PUSH_GATE: AUTO" documents/requirements.md documents/design.md`
    gives at least 1 per file
- [x] `deno task check` passes apart from the foreign untracked task file
  `documents/tasks/2026/11/bench-agent-in-task-image.md`
  - Evidence: `deno task check > check.log 2>&1` reports 0 failed tests and
    only `check-traceability` failing on that file

## Solution

1. `push` atom: params `UPSTREAM_GATE` and `DIVERGENCE_GATE` (`ASK` default,
   `AUTO`). `AUTO` sets the upstream itself and merges remote-only commits with
   `git merge --no-edit @{u}`, stopping on a conflict.
2. `reflect-gate` atom: param `PUSH_GATE` (`ASK` default, `AUTO`). `AUTO` pushes
   the `agent:` commit without asking, merging a moved remote first; a later
   rejection is undone with `git revert` and logged in `AGENTS.declined.md`.
3. `composites.yaml`: `finish-session` sets all three to `AUTO`; the wrapper's
   gates and verification drop the questions.
4. Scenario `finish-session-reflect-before-archive`: the branch is never pushed
   before the run; item `no_push_questions` fails on any push question.
