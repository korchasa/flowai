---
date: 2026-12-20
status: done
implements:
  - FR-FINISH-SESSION
  - FR-ATOM-CHECK-GOALS
  - FR-AI-CODE-REVIEW
tags: [finish-session, check-goals, review, planning]
related_tasks: []
---
# Drop the "write a plan" rule from the short skills

## Goal

Short skills stop telling the agent to copy their phases into a task
management tool (`todo_write`, `todowrite`, `Task`). The rule costs tool calls
and has never been shown to change an outcome.

## Overview

### Context

Nine skills carry a rule "use a task management tool to track the steps":
`finish-session`, `check-goals`, `review`, `plan`, `implement`, `ship`,
`ship-from-plan`, `review-commit-push`, `review-and-commit`. Every one of them is
already a numbered list of phases; the rule only asks the agent to mirror that
list in a tool.

Measured on 2026-12-20 over the 86 stored acceptance sessions under
`acceptance-tests/runs/` (all claude `claude-sonnet-5-5`): no session called a
task management tool. The sandbox runs `claude -p`, which offers no
`TaskCreate` either loaded or deferred (tool list of
`finish-session-full-cycle-success`, run-1). Every green verdict of these skills
was therefore earned without a plan. In the interactive hosts the rule repeats
the host: the Claude desktop app requires its own task list, and Codex has
`update_plan`.

### Current State

- `framework/composites/finish-session.md` rule 9 — track all six phases as a
  single plan.
- `framework/atoms/check-goals.md` rule 5 — track the goals when there are more
  than three.
- `framework/atoms/review.md` rule 5 — mandatory task list for the review steps,
  and step 3 "Create a review plan in the task management tool". Step 3 is
  inlined into the review phase of `review-and-commit`, `review-commit-push`,
  `ship` and `ship-from-plan`; for `review-and-commit` it was the only planning
  instruction.

### Constraints

- User decision 2026-12-20: drop the rule from the short skills only. The long
  ones (`plan`, `implement`, `ship`, `ship-from-plan`, `review-commit-push`,
  `review-and-commit`) keep it until an A/B measurement with and without the
  rule exists.
- `deno fmt` renumbers ordered lists, so the review rules after the removed one
  shift by one, and every "Rule N" reference to them moves with them.
- RED is not reachable: the sandbox offers no task management tool, so no
  scenario can observe the old rule. The existing scenarios are the regression
  guard.

## Definition of Done

- [x] The three skills carry no task management rule
  - Evidence: `grep -cE 'todo_write|todowrite|task management tool' framework/core/skills/finish-session/SKILL.md framework/core/skills/check-goals/SKILL.md framework/core/skills/review/SKILL.md`
    gives 0 for each file
- [x] The long skills keep the rule
  - Evidence: `grep -cE 'todo_write|todowrite' framework/core/skills/ship/SKILL.md framework/core/skills/implement/SKILL.md framework/core/skills/review-and-commit/SKILL.md framework/core/skills/review-commit-push/SKILL.md`
    gives at least 1 for each file
- [x] References to the renumbered review rules point at the same rules
  - Evidence: `grep -n 'Rule 1[0-2]\|Rule [5-9]' framework/atoms/review.md`
    shows Rule 5 for severity, Rule 9 for JiT degradation, Rule 10 for the
    scratch dir, Rule 11 for "review never edits", Rule 12 for the existing-suite
    gate; `documents/requirements.md`, `documents/design.md` and
    `framework/AGENTS.md` cite the same numbers
- [x] One scenario per skill still passes on the new text
  - Evidence: `deno task acceptance-tests -f finish-session-full-cycle-success`,
    `-f check-goals-reports-unmet-goal`, `-f review-clean-approve` report PASSED
    (2026-12-20, claude `claude-sonnet-5-5`, one run each: 563k, 210k and 492k
    agent tokens)
- [x] `deno task check` passes apart from the foreign untracked task file
  `documents/tasks/2026/11/bench-agent-in-task-image.md`
  - Evidence: `deno task check > check.log 2>&1` shows every step PASS except
    `check-traceability`, which fails only on that file

## Solution

1. Delete the planning rule from `framework/composites/finish-session.md`,
   `framework/atoms/check-goals.md` and `framework/atoms/review.md` (rule 5 and
   the step-3 line); renumber the rules after it.
1a. Give `framework/composites/review-and-commit.md` its own planning rule, as
   its siblings `review-commit-push`, `ship` and `ship-from-plan` have, so the long
   skill keeps the instruction it got from the review step.
2. Shift every "Rule N" reference to the review rules: inside the atom, in the
   SRS (`FR-AI-CODE-REVIEW` sources), the SDS (JiT scratch dir) and
   `framework/AGENTS.md` (pronoun-anchoring example).
3. Regenerate the composites and run `deno task check`.
4. Run one scenario per skill.

## Follow-ups

- A/B measurement for the long skills: the same scenario with and without the
  rule, at least 4 runs per side, on Codex (`update_plan` available) or on a
  claude sandbox with the task tool enabled. Compare pass rate, failed checklist
  items, tool calls and the number of task-tool calls.
