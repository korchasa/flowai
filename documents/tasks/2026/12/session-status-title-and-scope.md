---
date: 2026-12-20
status: in progress
implements:
  - FR-SWARM.REPORT
tags: [session-status, tasks]
related_tasks: [session-status-updates-task]
---
# session-status: title, found work, status where the project keeps it

## Goal

The status button of the user's desktop task mod runs `session-status`, so one
call must leave the session fully current: its title, the task's lists, and the
task's recorded status in the project's own form.

## Overview

### Context

The mod's button sent a hand-written ask: rename the session, tick action
points, add new points, update a status line. The skill did none of the
renaming, counted progress by the Definition of Done only, and always wrote a
frontmatter `status:` — a field some projects forbid (one keeps the phase as the
task file's folder).

### Current State

- `framework/core/skills/session-status/SKILL.md` — status header derived from
  the DoD count, always as frontmatter; report counts DoD items only; no title.

### Constraints

- User decisions 2026-12-20: progress = Definition of Done + action points;
  found in-task work → action points, out-of-task → `## Follow-ups`; the skill
  changes the status itself, never asks the operator to; it is told to compare,
  not how to compare — goals, not a fixed procedure.
- The acceptance host has no tool to set a session title: renaming is checked
  by hand in the desktop app.

## Definition of Done

- [x] FR-SWARM.REPORT: work found in the session lands in the task file, in-task
  as open action points, out-of-task under `## Follow-ups`
  - Benchmark: `session-status-records-new-work`
  - Evidence: `deno task acceptance-tests -f session-status-records-new-work`
    reports PASSED
- [x] FR-SWARM.REPORT: the skill changes the recorded status where the project
  keeps it and adds no field the project forbids
  - Benchmark: `session-status-project-status-place`
  - Evidence: `deno task acceptance-tests -f session-status-project-status-place`
    reports PASSED
- [x] FR-SWARM.REPORT: the header rule still holds where the project has no
  rules of its own
  - Benchmark: `session-status-updates-task-header`
  - Evidence: `deno task acceptance-tests -f session-status-updates-task-header`
    reports PASSED
- [ ] FR-SWARM.REPORT: the skill names the session, or refines the task title
  the session title is built from
  - Evidence: manual — operator, press «Статус» in the desktop app
- [x] FR-SWARM.REPORT: the SRS clause describes the new behaviour and lists the
  new scenarios
  - Evidence: `grep -c "session-status-project-status-place" documents/requirements.md`
    gives 1

## Solution

1. RED: scenarios `records-new-work` and `project-status-place`.
2. GREEN: `SKILL.md` — new-work fact, status by project rules, title step,
   report counts DoD + action points.
3. SRS FR-SWARM.REPORT text and acceptance list.
