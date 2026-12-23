---
name: write-gods-tasks
description: Supplies the accepted task format GODS (Goal, Overview, Definition of Done, Solution). Use when the user asks what that format is, or to write up decided work in it. NOT for planning before coding — weighing variants belongs to the planning skill.
---

## HOW TO WRITE TASKS USING GODS FRAMEWORK

### What is GODS?

The framework helps to formulate tasks in a way that avoids misunderstandings
between the "client" and the "executor":

- Helps to clearly articulate the goal, context, and criteria for task
  completion.
- Makes the task transparent and understandable for executors and clients.
- Suitable for tasks with predictable cycles and measurable results.
- Does not replace flexible processes in research, innovation, or dynamic
  projects.

**Structure:**

- **G — Goal:** Why are we performing the task? What is the business goal?

- **O — Overview:** What is happening now? Why did the task arise? What is
  happening around it?

- **D — Definition of Done:** When do we consider the task completed? By what
  criteria?

- **S — Solution:** How can the task be solved?

---

### TASK FILE TEMPLATE

This file is the single source of the template; `AGENTS.md` points here
instead of carrying a copy, so that agents load this skill to get the format.

Path: resolve the `tasks` role from the project instructions. The template
default is a date hierarchy — `<YYYY>/<MM>/<slug>.md`, kebab-case slug, max
40 chars — but the project instructions are authoritative.

```markdown
---
implements:
  - FR-XXX
---
# [Task Title]

## Action Points

1. [ ] [Concrete action that moves the task toward its Definition of Done]
2. [x] [Finished action] — [date and what closed it: a commit, a passing test, a result]
3. [ ] [Action someone else carries] (assignee: @name)

## Goal

[Why? Business value.]

## Overview

### Context

[Full problematics, pain points, operational environment, constraints, tech debt, external URLs, @-refs to relevant files/docs.]

### Current State

[Technical description of existing system/code relevant to task.]

### Constraints

[Hard limits, anti-patterns, requirements (e.g., "Must use Deno", "No external libs").]

## Definition of Done

Every DoD item MUST pair with (a) an FR-ID and (b) a runnable acceptance reference. Items without this tuple are wishes, not contracts.

- [ ] FR-XXX: <observable behavior>
  - Test: `<path/to/test>::<test_name>` (or `Benchmark: <scenario-id>`)
  - Evidence: `<command that passes iff the item is done>`
- [ ] FR-YYY: <observable behavior>
  - Test: `...`
  - Evidence: `...`

## Solution

[Actionable step-by-step approach. Never left blank — a task file without a
Solution is not written yet. When a planning workflow weighed variants and the
user picked one, this covers that variant only; when no variant selection took
place, it covers the approach you are proposing.]
```

Frontmatter: `date` (YYYY-MM-DD; required), `status: to do | in progress | done |
superseded` (required), `implements: [FR-...]` (optional — present for FR-driven
tasks, omitted for internal/maintenance), optional `tags`, optional
`related_tasks`, optional `migrated_from`, optional `superseded_by` (required
when `status: superseded`). `status` is derived, never chosen: it follows the
`## Definition of Done` tick count (none ticked → `to do`, some → `in progress`, all → `done`),
so whoever changes a Definition-of-Done checkbox sets it in the same edit;
commit workflows and `session-status` re-derive it.

#### Action Points and Definition of Done

A task file has two checklists, and they answer different questions. The
`## Action Points` list shows at a glance which actions are done and which are
left; the `## Definition of Done` says whether the result holds. They are kept
apart and carry no links to each other. How fine the action points are and how
they map to Solution steps is your call; what the two lists must satisfy is
this:

- **Action points cover the work.** Every action the Solution needs is on the
  list, including actions someone else carries. A list that is empty or holds a
  placeholder means the task file is not written yet. Work is ticked in this
  list only: Solution steps carry no ticks.
- **Both lists stay current.** Whoever works on the task ticks an action point
  once its result is observed, adds an action that turns up on the way, and
  rewrites or removes one that no longer applies — in the same turn the work
  changes, not later. After closing an action point, read the Definition of
  Done and tick the open items whose evidence you have just seen.
- **A Definition-of-Done item is ticked on an observation.** Tick it when you
  observed that it holds — through its `Evidence:` command when it has one,
  otherwise through the cheapest observation that would fail if the item did
  not hold — and write the date and what you observed in its line. Ticked
  action points are not an observation. Untick an item you see no longer
  holds, and write the reason in its line. A read-only workflow (a review, a
  goal check) and `session-status` report such an item and leave the box
  alone.
- **A ticked action point says what closed it** (a date, a commit, a result).
  **An action someone else carries names that person** and stays open until
  their result is observed.
- **`status` follows the Definition of Done, never the action points.**
  Whoever ticks, unticks, adds or removes a Definition-of-Done checkbox sets
  `status` to the derived value in the same edit, where the project keeps it
  in `status:` (none ticked → `to do`, some → `in progress`, all → `done`).
  `superseded` is left alone, and the project's own task rules win. A `done`
  task is re-opened only this way: an item seen not to hold is unticked with
  the reason in its line, or an open item is added, and the status goes back
  with it.
- **The lists may disagree, and each case says something.** Every action point
  closed while a Definition-of-Done item is open → the task is not finished:
  add the missing action, or say in the item whose confirmation it waits for.
  Every Definition-of-Done item ticked while an action point is open → the
  result is reached and the work is not finished: the action stays open.

A task file that has no `## Action Points` yet gets the section when you next
work on it.

---

### EXAMPLES OF APPLYING GODS

#### 1. Incidents (Platform team)

- **Goal:** Restore the CI/CD pipeline so that deployment delays do not exceed 1
  hour.
- **Overview:** Updated the Jenkins plugin → 5 builds with errors → version
  incompatible.
- **Definition of Done:** All builds pass without errors within a day, tests
  ≥98% successful, team notified.
- **Solution:** Roll back the plugin, patch, or change the tool after log
  analysis.

---

#### 2. Operational Tasks (Platform team)

- **Goal:** Update the monitoring system to reduce false positives.
- **Overview:** Outdated rules → too many alerts.
- **Definition of Done:** False positives ↓80%, checks passed, documentation
  updated.
- **Solution:** Use a ready-made runbook and scripts.

---

#### 3. Platform Development (Platform team)

- **Goal:** Implement a predictive analytics module to prevent incidents.
- **Overview:** Incident frequency has increased by 25%, no forecasting tools
  available.
- **Definition of Done:** Module integrated, accuracy ≥85%, pilot tested within
  3 months.
- **Solution:** Research ML models, selection after analysis.

---

#### 4. Product Team Requests (Platform team)

- **Goal:** Cut Alpha's deployment time in half and stop updates from breaking,
  so releases no longer block the product team. (Docker is the mechanism and
  belongs in Solution, not here.)
- **Overview:** Currently, Alpha runs on virtual machines, deployment takes a
  long time and causes errors during updates.
- **Definition of Done:**
  - The service runs in Docker.
  - Deployment time reduced by 50%.
  - All tests pass successfully.
  - Documentation updated.
  - Pilot launch confirmed.
- **Solution:** Use Docker Compose, CI/CD integration, and monitoring setup.
