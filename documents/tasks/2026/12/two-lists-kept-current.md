---
date: "2026-12-23"
status: in progress
implements:
  - FR-DOC-TASK-LIFECYCLE
  - FR-DOC-TASK-ACTION-POINTS
tags: [task-format, definition-of-done, implement, review, commit, session-status, swarm]
related_tasks:
  - 2026/12/action-points-in-task-files.md
  - 2026/12/session-status-updates-task.md
---

# Keep Action Points and the Definition of Done both current

## Action Points

1. [x] Update FR-DOC-TASK-LIFECYCLE and FR-DOC-TASK-ACTION-POINTS in the SRS, the matching SDS paragraphs and the index row — 2026-12-23, `check-salp` and `check-srs-evidence` green inside `deno task check`
2. [x] Write the acceptance scenarios and see each fail on the current text — 2026-12-23, five scenarios, each FAILED on the old text; two of them only after their checklist was tightened (see Solution step 2)
3. [x] Put the rule into `write-gods-tasks`; reword the status sentence there, in `AGENTS.template.md`, in the `plan` atom and twice in `epic` — 2026-12-23, `grep -c 'never chosen'` above zero in all four files, the old wording gone
4. [x] `implement` atom: tick criteria after an action point and at the final check; extend the scope exceptions and the Implement → Review gates of `ship` and `ship-from-plan` — 2026-12-23, `implement-keeps-dod-current` PASSED
5. [x] `session-status`: two lists only, no command to check a criterion, no tick after a compaction, new work into Action Points — 2026-12-23, `session-status-updates-task-header` and `session-status-records-new-work` PASSED on the new text
6. [x] `review` atom: one state per criterion, nothing written — 2026-12-23, `review-reports-dod-states` PASSED
7. [x] `commit` atom: step 0 writes the ticks from the preceding report; `check-goals` report quotes the criterion; lifecycle sentences in the wrappers — 2026-12-23, `review-and-commit-writes-dod-ticks`, `finish-session-writes-dod-ticks` and `check-goals-names-open-boxes` PASSED
8. [x] `plan` atom step 7: bring Action Points in line with the Solution after the critique — 2026-12-23, sentence added, `plan` at about 9650 of 10000 tokens; no scenario run for it
9. [x] Swarm: `start-child` and `close-swarm` set `status` with the checkbox they change; the child's brief says who ticks — 2026-12-23, text changed, `close-swarm-collects-follow-ups` and `start-child-writes-ledger-row-no-task-file` PASSED as regression guards; the status sentences have no scenario of their own
10. [x] Regenerate the composites, run the scenarios on the new text, run `deno task check`, build the plugins — 2026-12-23, 11 targets written, 5 new scenarios and 10 guards PASSED, check exit 0, `build-plugins` validated
11. [ ] Hand off to the operator: full acceptance sweep, plugin update in both config roots (assignee: operator); the sweep also closes the ones left by `action-points-in-task-files.md` and `commit-own-changes-only.md`
12. [x] Reword the status sentence in this repository's own `AGENTS.md`, which still said "do not hand-maintain it" — 2026-12-23, on the operator's yes; the file was outside the brief
13. [x] Merge the branch into `main` — 2026-12-23, on the operator's word, before the full acceptance sweep, which he runs later; pushed to `origin/main` as a fast-forward, because the main checkout holds another session's uncommitted edits of four files this branch changes

## Goal

A task file tells the truth in both of its checklists. Today the work list is ticked and the result list is not: in 101 OpsBrain task files with both lists, 45 had no ticked Definition of Done item at all and 28 of those had ticked action points. A reader, the task pane and the derived `status` all trust the Definition of Done, so a stale one hides finished results and keeps finished tasks `to do`.

## Overview

### Context

- Brief with the operator's fixed decisions, the target wording and the ordered edits: `flowai-change-brief.md` in the notes folder of the OpsBrain research session (outside this repository), written 2026-12-23 after two adversarial critiques.
- Operator decisions of 2026-12-23, not reopened here:
  1. Two separate lists: `## Action Points` (work) and `## Definition of Done` (result).
  2. No links between them.
  3. Both are kept current at named moments: after a finished action point, in `session-status`, at the review, at the finish.
  4. Checkboxes of work are ticked in Action Points only, not in Solution steps.
  5. The review establishes the state of each criterion and writes nothing; the commit phase that follows writes the Definition of Done ticks from its report. The review does not tick action points.
- The OpsBrain project rule is already aligned (its `format-tasks` rule, section "Two lists: Action Points and Definition of Done"); the wording here must not contradict it.

### Current State

- `implement` (`framework/atoms/implement.md`, step 4) ticks action points only.
- `check-goals` verifies every Definition of Done item and is read-only; `finish-session` goes from `Goals: all met` straight to the commit.
- `commit` (step 4.3) derives `status` from the tick count, so unticked boxes of a finished task yield `to do`.
- `review` (step 4) flags "plan items marked done but not present in diff" as `[critical] Phantom completion`, which an honest tick without a trace in the diff (a deploy, another person's action) would trip.
- `session-status` rule 3 ticks "checkbox steps of the solution" too and lets new work go into solution steps.
- `start-child` adds a Definition of Done item and `close-swarm` ticks one; both commit the manager's file by explicit path, past the status derivation.
- `write-gods-tasks`, `AGENTS.template.md`, `plan` and `epic` say "do not edit `status` by hand", which contradicts a writer who ticks a criterion: `check-task-format` rejects a status that disagrees with the tick count.

### Constraints

- Status derivation counters stay as they are: `scripts/check-task-format.ts`, `scripts/tasks-overview.py`, the `tasks-overview` skill, `commit` step 4.3. They read the Definition of Done only, by design.
- The `Left:` count line of `session-status` does not change (two scenarios and a requirement read it).
- `plan`, `implement`, `review`, `commit`, `check-goals` and the five composites are generated: edit `framework/atoms/*.md` and `framework/composites/*.md`, then regenerate.
- `plan` and `review` sit near the 10000-token limit of a standalone skill (about 390 and 530 tokens of room): their additions must be short.
- The main checkout holds another session's uncommitted edits of `framework/atoms/plan.md` (rule 6) and `framework/core/skills/epic/SKILL.md` (rule 6). This branch edits other lines of both files.
- No push, merge, release or plugin update from this session; the full acceptance sweep is the operator's.

### Variants weighed

The operator chose the approach before this task was written; the alternatives are recorded so the choice is not re-litigated.

- **Who writes the Definition of Done ticks after a review.** (a) The review ticks them itself — rejected: the review is write-free by its rule 11, and a reviewer who edits the file it grades erases its own finding. (b) A new parameter of the `commit` atom, on in the five composites — rejected in the second critique: the step has one trigger that needs no flag (a report in this run), and a parameter adds a second code path to every composite. (c) Chosen: an unconditional first step of the commit phase that acts only when a review or a goal check in this run reported criterion states.
- **An unticked item of a `done` task** (left open by the brief). (a) Nobody may move a task out of `done` except by hand-editing the header — rejected: the session that sees a ticked item fail would leave `status: done` over an open item, which `check-task-format` rejects. (b) Chosen: a deliberate untick with the reason in the item's line is the re-open; whoever unticks sets `status` to the derived value in the same edit. The automatic derivation of `commit` step 4.3 and of `session-status` still never moves a task out of `done` by itself.
- **Does the commit untick an item the report found not holding** (left open by the brief; reachable only on the "close the session as it is" path of `finish-session`, because a review with such an item returns `Request Changes`). (a) Name it in the report and keep the tick — rejected: the commit would record a tick the run has just seen fail, and the derived `status` could say `done`. (b) Chosen: the commit unticks it in this session's task file, writes the reason in its line and names it in the commit report. An item the report could not check keeps its box.

## Definition of Done

- [x] FR-DOC-TASK-LIFECYCLE: `implement` ticks the Definition of Done items whose evidence its checks showed, writes what it observed, leaves an operator-only item open and named, and sets `status` to the derived value. — 2026-12-23: FAILED on the old text (no box ticked, `status: to do`), PASSED on the new text, one run each
  - Test: `Benchmark: implement-keeps-dod-current`
  - Evidence: `deno task acceptance-tests -f implement-keeps-dod-current`
- [x] FR-DOC-TASK-LIFECYCLE: `review` reports one state per Definition of Done item, grades a ticked item it cannot check as a warning, names an item that holds with an open box, and writes nothing. — 2026-12-23: FAILED on the old text on `state_per_dod_item`, PASSED on the new text, one run each
  - Test: `Benchmark: review-reports-dod-states`
  - Evidence: `deno task acceptance-tests -f review-reports-dod-states`
- [x] FR-DOC-TASK-LIFECYCLE: the commit phase of `review-and-commit` ticks the items the review found holding and the committed header says `done`. — 2026-12-23: FAILED on the old text (task file not touched), PASSED on the new text, one run each
  - Test: `Benchmark: review-and-commit-writes-dod-ticks`
  - Evidence: `deno task acceptance-tests -f review-and-commit-writes-dod-ticks`
- [x] FR-DOC-TASK-LIFECYCLE: the commit phase of `finish-session` ticks the items the goal check found met, with the date and the observation, and the committed header says `done`. — 2026-12-23: FAILED on the old text on `ticks_say_what_was_observed` (bare ticks), PASSED on the new text, one run each
  - Test: `Benchmark: finish-session-writes-dod-ticks`
  - Evidence: `deno task acceptance-tests -f finish-session-writes-dod-ticks`
- [x] FR-DOC-TASK-LIFECYCLE: `check-goals` names a met goal whose Definition of Done box is open and writes nothing. — 2026-12-23: FAILED on the old text, PASSED on the new text, one run each
  - Test: `Benchmark: check-goals-names-open-boxes`
  - Evidence: `deno task acceptance-tests -f check-goals-names-open-boxes`
- [x] FR-DOC-TASK-ACTION-POINTS: `write-gods-tasks` carries the two-list rule in one subsection, and the status sentence reads "derived, never chosen" in `write-gods-tasks`, `AGENTS.template.md`, the `plan` atom and `epic`. — 2026-12-23: counts 1, 1, 1, 2 for the new wording and 0 in all four files for the old one
  - Evidence: `grep -c 'never chosen' framework/core/skills/write-gods-tasks/SKILL.md framework/core/assets/AGENTS.template.md framework/atoms/plan.md framework/core/skills/epic/SKILL.md` prints a count above zero for each file, and `grep -c 'by hand mid-flight\|do not update it manually\|do not change it manually' <the same four files>` prints 0 for each
- [x] FR-DOC-TASK-LIFECYCLE: SRS and SDS describe the upkeep of both lists; composites are regenerated; `deno task check` passes. — 2026-12-23: exit 0, `980 passed | 0 failed` and `116 passed | 0 failed`
  - Evidence: `env -u AUTO_INSTALL_PLUGINS deno task check` ends with `0 failed`
- [ ] The full acceptance sweep of the changed primitives passes (operator). — waits for the operator; this session ran one pass of 15 scenarios only
  - Evidence: manual — operator: `set -a; . ./.env; set +a; deno task acceptance-tests -f <primitive-id>` for `implement`, `review`, `review-and-commit`, `review-commit-push`, `ship`, `ship-from-plan`, `finish-session`, `commit`, `check-goals`, `session-status`, `plan`, `write-gods-tasks`, `start-child`, `close-swarm`

## Solution

1. **Requirements and design.** SRS: FR-DOC-TASK-LIFECYCLE gains the upkeep of the Definition of Done (who ticks, when, with what note; the commit phase writes ticks from a report; status is set in the same edit; the re-open rule), a rationale with the OpsBrain measurement, and the four new scenarios; its "only on commits" constraint is replaced. FR-DOC-TASK-ACTION-POINTS gains the no-links rule, "work checkboxes in Action Points only" and the two disagreement cases. FR-ATOM-CHECK-GOALS and FR-SWARM.REPORT get the sentences their skills change by; what `finish-session`, `start-child` and `close-swarm` do with a Definition of Done checkbox is stated once, under FR-DOC-TASK-LIFECYCLE, so those three sections stay untouched. SDS: the action-points and ownership-flow paragraphs and a new paragraph "Definition of Done kept current". Index row summary.
2. **RED.** Scenarios run once each on the current text: `implement-keeps-dod-current` (fixture task with three checkable criteria and one the operator carries), `review-reports-dod-states` (two criteria hold with open boxes, one ticked criterion is another person's announcement), `review-and-commit-writes-dod-ticks` and `finish-session-writes-dod-ticks` (finished work, every box open, header `to do`). As run on 2026-12-23: the first and the third failed at once. The review scenario and the finish scenario passed on the old text — the agent already warned about the boxes in a review and ticked them itself at the finish — so each got the item the old text lacks (a Definition of Done section with one state per item; the date and the observation in each ticked line) and then failed on the old text. A fifth scenario, `check-goals-names-open-boxes`, was added for the per-goal note `holds, box not ticked`, after that note proved unreachable in `finish-session`, which writes one report after the commit; its old-text run was made in a separate worktree of `HEAD`.
3. **`write-gods-tasks`.** Retitle the subsection to "Action Points and Definition of Done" and merge the rule into it. Reword the status sentence as derive-not-choose there, in `AGENTS.template.md` (with the action itself in two sentences), in `plan` rule 9 and in `epic` rule 8 and step 6.
4. **`implement`.** Step 4: after ticking an action point, tick the criteria the passed CHECK already showed; no extra run. Step 5: tick and untick by the final check; run a separate `Evidence:` command once here; an expensive or operator-only item stays open and is named. Scope exceptions and the two Implement → Review gates cover Definition of Done ticks and the status field.
5. **`session-status`.** Rule 3 covers the two lists; proof is what the session already saw or a named file read now; no command is run to check a criterion; after a compaction, no tick and a `Not verified:` entry. New work goes into `## Action Points`, created when the file — a child's working file included — has none.
6. **`review`.** Step 4 reports `holds` / `does not hold` / `cannot be checked from here` per criterion; ticked and failing is `[critical]`, ticked and uncheckable is `not verified` (`[warning]`), holding and open is named; 4a(4) points at the same grading; a report line for the states.
7. **`commit` and `check-goals`.** Step 0 before the git state is read: write ticks (and the untick of the second open choice) from the report into this session's task file, set `status`, never touch another session's file. `check-goals` quotes the criterion line and says `holds, box not ticked`. Lifecycle sentences in `commit`, `review-and-commit`, `review-commit-push`; a gate sentence and the `Swarm closed` tick in `finish-session`.
8. **`plan` step 7.** One sentence: after the critique is folded in, Action Points match the changed Solution.
9. **Swarm.** `start-child` and `close-swarm` set `status` in the edit that adds or ticks `Swarm closed`. The brief tells the child that it ticks a criterion on its own observation, so "every item ticked → `done` → `finish-session`" still closes.
10. **Verify.** `deno run -A scripts/generate-skill-composites.ts --write`; the four scenarios on the new text; `env -u AUTO_INSTALL_PLUGINS deno task check`; `deno task build-plugins`.

## Follow-ups

- The main checkout holds another session's uncommitted edits of `framework/atoms/plan.md` and `framework/core/skills/epic/SKILL.md` (rule 6 in both). This branch changes rule 9 and step 7 of `plan` and rule 8 and step 6 of `epic`; the hunks do not overlap, but `plan` is at about 9650 of 10000 tokens after this change, so the other edit has about 350 tokens of room.
- `start-child` and `close-swarm` now set `status` with the `Swarm closed` checkbox; no scenario fails without that sentence. A checklist item in `close-swarm-collects-follow-ups` (its fixture manager task has `status: to do` with one of two items ticked) would cover it.
