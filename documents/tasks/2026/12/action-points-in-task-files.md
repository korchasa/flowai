---
date: "2026-12-20"
status: done
implements:
  - FR-DOC-TASK-ACTION-POINTS
tags: [task-format, write-gods-tasks, plan, implement]
related_tasks: []
---

# Action points in task files

## Action Points

1. [x] Add FR-DOC-TASK-ACTION-POINTS to the SRS and the task-format paragraph of the SDS — 2026-12-20, also a row in `documents/index.md`
2. [x] Write the three acceptance scenarios and see each fail on the current skill text — 2026-12-20, all three FAILED on the action-point items
3. [x] Add the `## Action Points` section and its requirements to `write-gods-tasks` — 2026-12-20, template section plus a requirements block
4. [x] State the requirements in the `plan` and `implement` atoms and regenerate the composite skills — 2026-12-20; the `plan` line is short because `plan` sits at the 10000-token limit
5. [x] Re-run the three scenarios until they pass; run `deno task check` — 2026-12-20, write-gods-tasks and implement scenarios PASSED, plan PASSED 3 of 3; `deno task check` fails only on `check-traceability` for another session's untracked `bench-agent-in-task-image.md`

The full acceptance sweep of these skills is tracked in one place: action point 11 of `documents/tasks/2026/12/two-lists-kept-current.md`.

## Goal

Whoever opens a flowai task file sees at once which actions are done and which are left, and the session title in the desktop app shows real progress of the work, as it already does for OpsBrain tasks.

## Overview

### Context

The operator's OpsBrain keeps a `## Action Points` section in every task file: a numbered checkbox list near the top; a closed item carries the date and what closed it; an item carried by someone else names who. The operator's desktop-app mod `tasks` counts the top-level checkboxes of `## Action Points`, or of `## Solution` when the first has none, for the progress counter in the session title, and the operator's global session-list rule mirrors Action Points first.

Operator decision 2026-12-20: action points go through the whole task cycle (written by the planner, kept current by whoever works on the task), and the skills state only the requirements — the list exists, covers the work, stays current — not a fixed procedure for how items map to Solution steps.

### Current State

- `write-gods-tasks` (`framework/core/skills/write-gods-tasks/SKILL.md`) defines the task template: Goal, Overview, Definition of Done, Solution. No action points.
- `plan` (`framework/atoms/plan.md`) writes the Solution in prose or a numbered list without checkboxes; `implement` (`framework/atoms/implement.md`) reads only `## Solution` and never writes the task file.
- `session-status` already ticks items of "any checklist in the task file (Definition of Done, action points, checkbox steps)" on observed evidence.
- `status:` is derived from `## Definition of Done` checkboxes only (`scripts/check-task-format.ts`, FR-DOC-TASK-LIFECYCLE), so a new checkbox section elsewhere does not change status derivation.

### Constraints

- No rigid procedure in the skills: no "one action point per Solution step", no fixed item grammar. Requirements only.
- `status:` stays derived from the DoD.
- No bulk backfill of existing task files; a file without the section gets it when a session next works on it.
- `plan` and `implement` SKILL.md are generated from atoms (FR-SKILL-COMPOSE): edit the atoms, regenerate.

## Definition of Done

- [x] FR-DOC-TASK-ACTION-POINTS: a task written in the accepted format carries `## Action Points` — a numbered checkbox list of the concrete actions that lead to the DoD.
  - Test: `Benchmark: write-gods-tasks-action-points`
  - Evidence: `deno task acceptance-tests -f write-gods-tasks-action-points`
- [x] FR-DOC-TASK-ACTION-POINTS: `plan` fills the action points for the chosen variant, unticked, consistent with its Solution.
  - Test: `Benchmark: plan-writes-action-points`
  - Evidence: `deno task acceptance-tests -f plan-writes-action-points`
- [x] FR-DOC-TASK-ACTION-POINTS: `implement` keeps the action points current — ticks what it finished with a note of what closed it, leaves someone else's action open.
  - Test: `Benchmark: implement-keeps-action-points-current`
  - Evidence: `deno task acceptance-tests -f implement-keeps-action-points-current`
- [x] SRS and SDS describe the requirement; `deno task check` passes. — 2026-12-23, clean worktree at `26410dd8`: the id is in both documents, check exit 0, 980 + 116 tests passed, 0 failed
  - Evidence: `grep -n 'FR-DOC-TASK-ACTION-POINTS' documents/requirements.md documents/design.md && deno task check`

## Solution

1. SRS: new section FR-DOC-TASK-ACTION-POINTS next to FR-DOC-TASKS, with the four requirements (the list exists and covers the work; it stays current in the same turn the work changes; a closed item says what closed it and a delegated one names who; it never drives `status:`), the rationale, and the three scenarios as acceptance. SDS: one sentence in the FR-DOC-TASKS paragraph.
2. RED: scenarios `write-gods-tasks-action-points` (write-up of decided work), `plan-writes-action-points` (interactive plan, simplest variant picked; the Solution's actions stay open, ticked planning items are allowed), `implement-keeps-action-points-current` (fixture task with two action points, one of them delegated). Run each once on the current text; each must fail on the action-point items.
3. GREEN: template section plus a short requirements block in `write-gods-tasks`; one requirement sentence in the `plan` Solution step and in the `implement` per-step loop; regenerate composites with `deno run -A scripts/generate-skill-composites.ts --write`.
4. Re-run the three scenarios; `deno task check`.
