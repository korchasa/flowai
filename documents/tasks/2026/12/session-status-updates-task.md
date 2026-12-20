---
date: 2026-12-19
status: in progress
implements:
  - FR-SWARM.REPORT
tags: [session-status, tasks]
related_tasks: []
---
# session-status: keep the task file's header and checklists current

## Goal

The user wants one call of the status skill to leave the task file fully up to
date: the `status:` header, every checklist item the session finished, not only
the `## Status` block.

## Overview

### Context

`session-status` ticks Definition-of-Done items on evidence and writes a
`## Status` block, but leaves the frontmatter `status:` alone. Only `commit`
(and the composites built from it) derives `status:` from the DoD count. So
right after `/session-status` ticks a box the header is stale, and
`check-task-format` rejects the file until the next commit. Task files in other
projects also carry checklists outside the DoD (Action Points, checkbox steps in
Solution) that the skill never ticks.

### Current State

- `framework/core/skills/session-status/SKILL.md` — rules 3-4 and step 2 cover
  DoD items only; nothing mentions the header.
- `framework/atoms/commit.md` step 4.3 — the derivation rule: none ticked →
  `to do`, some → `in progress`, all → `done`; never downgrade `done`; skip
  `superseded`.
- `framework/core/skills/write-gods-tasks/SKILL.md` and `framework/atoms/plan.md`
  say only commit workflows derive `status:`.

### Constraints

- User decisions 2026-12-19: the skill derives the header itself by the commit
  rule (no shared script); it ticks finished items in any checklist of the task
  file; the header is still counted from the DoD only.
- User request: write the skill text as guidance for a peer — goal and reason,
  not a stack of hard prohibitions.

## Definition of Done

- [x] FR-SWARM.REPORT: `session-status` rewrites the frontmatter `status:` from
  the DoD count and ticks finished items in any checklist of the task file
  - Benchmark: `session-status-updates-task-header`
  - Evidence: `deno task acceptance-tests -f session-status-updates-task-header`
    reports PASSED
- [x] FR-SWARM.REPORT: the task format and the planning skill name
  `session-status` next to the commit workflows as the writers of `status:`
  - Evidence: `grep -c "session-status" framework/core/skills/write-gods-tasks/SKILL.md framework/atoms/plan.md`
    gives at least 1 per file
- [x] FR-SWARM.REPORT: the SRS clause describes the new behaviour and lists the
  new scenario
  - Evidence: `grep -c "session-status-updates-task-header" documents/requirements.md`
    gives at least 1
- [ ] `deno task check` is green
  - Evidence: `deno task check > check.log 2>&1; echo $?` prints 0

## Solution

1. RED: scenario `session-status-updates-task-header` — task with
   `status: to do`, two DoD items and an `## Action Points` checklist; the
   session delivered one DoD item and one action point. Expect the header
   `in progress`, those two boxes ticked, the rest unticked. Run it on HEAD.
2. GREEN: in `session-status`, widen ticking to every checklist of the task
   file and add the header derivation to the write step, written as goal plus
   reason.
3. Update the "derived by commit workflows" sentence in `write-gods-tasks` and
   `plan` atom; regenerate composites.
4. Update FR-SWARM.REPORT in the SRS and the SDS section that describes the
   skill; run `deno task check`.

## Follow-ups

- The claude judge sometimes writes the invalid JSON escape `\`` and the verdict is lost (`scripts/acceptance-tests/lib/judge_transport.ts`, `parseStructuredReply`); fixed in `ebfbe0ea` (on origin/main) by a separate session.

## Status

- State: blocked on operator
- Needs from the operator: decide what to do with the untracked `documents/tasks/2026/11/bench-agent-in-task-image.md` from another session — it names `FR-BENCH-SWE.CONTAINER` and `FR-BENCH-SWE.LIVE`, which are not in the SRS, and is the only reason `deno task check` fails
- Not verified: nothing for the skill — the operator's full sweep of 2026-12-19 passed 6 of 7 `session-status` scenarios; in the seventh, `session-status-updates-task-header`, the judge broke on its own reply (invalid JSON escape `\``), and the sandbox, read by hand, shows every checklist item satisfied; the scenario PASSED in the earlier run the same day
- Branch: main; committed by explicit paths; not pushed (origin/main is ahead with the judge fix `ebfbe0ea`, which closes the judge follow-up — merge before pushing)
- Told directly by the operator: write skill instructions as guidance for a peer, not as tight constraints
- Updated: 2026-12-20
