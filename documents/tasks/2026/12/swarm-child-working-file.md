---
date: 2026-12-01
status: done
implements:
  - FR-SWARM
  - FR-FINISH-SESSION
tags:
  - swarm
related_tasks:
  - documents/tasks/2026/11/swarm-management-skills.md
  - documents/tasks/2026/11/finish-session-children-and-parent.md
---
# A child session keeps its state in a working file, not in a task file

## Goal

A swarm stops multiplying the project's task list. Today every child session,
however small, becomes a task of its own; after this change a child is a row in
the manager's task file plus a working file that git ignores, and the project's
task list shows only the manager's task.

## Overview

### Context

User request of 2026-12-01: "every child session, even a small one, creates a
separate task; this inflates the number of tasks too much". Measured the same
day in `~/www/4ra/opsbrain`: the manager task T-407 started 13 children, and
`start-child` wrote 13 task files, T-409 .. T-422, 112 to 315 lines each,
2911 lines in all, every one sitting in `todo` as a task of its own. Ten of
them were the same one-off job — estimate a Docker upgrade on one stand.

Three variants were offered: a row instead of a task file for small children
only; child task files kept but hidden inside the manager's task; and the
child's state moved out of tasks altogether into a working file. The user chose
the third — no child gets a task file, whatever its size.

### Current State

- `start-child` (`framework/swarm/skills/start-child/SKILL.md`) writes a child
  task file under the `tasks` role with `related_tasks:` pointing at the
  manager's file, adds a `## Swarm` row linking to it, commits both, and
  briefs the child to keep `## Status` in that file and to commit it in its own
  worktree after every `session-status`.
- `children-status` reads the child's task file — `git show <branch>:<path>`
  for a child with its own worktree.
- `close-swarm` and the Children Phase of `finish-session`
  (`framework/composites/finish-session.md`) read the child's task file, move
  its follow-ups and `Not verified:` items into the manager's `## Follow-ups`,
  and close the row.
- `session-status` (`framework/core/skills/session-status/SKILL.md`) writes
  `## Status` into "the task file of this session" and commits it when the
  session has its own worktree.
- `finish-session` takes a child's goals from its task file (through
  `check-goals`), finds the parent through `related_tasks`, tells the parent,
  and archives itself.
- SRS: FR-SWARM and its five sub-FRs, FR-FINISH-SESSION. SDS §3.26 and the
  finish-session paragraph of §3.1.1. README §swarm.

### Constraints

- The pack is host-neutral: the working file must be writable by a child in a
  shared checkout and by a child in its own worktree, on Claude Code, Codex and
  OpenCode. So it lives inside the child's own checkout, never in another
  worktree and never under `.git/` (the Codex sandbox keeps `.git/` read-only).
- A worktree is created by the host's start tool, after the manager's last
  step, so the manager cannot pre-write a file into it. The child creates its
  own working file from the brief.
- Rows written before this change name a child task file. The skills read
  "the file the row names", so those swarms keep working without a special
  case.
- On some hosts archiving a session removes its worktree, and the working
  file goes with it. A child that has a parent therefore does not archive
  itself: it tells the parent and stops, and the parent archives it after it
  has read the file. This reverses one clause of FR-FINISH-SESSION of
  2026-11-19 ("a child tells the manager before it archives itself"); the
  operator confirmed it on 2026-12-01, choosing it over a child that archives
  itself and passes its follow-ups only in its notice.
- Acceptance-Test TDD (AGENTS.md): RED and GREEN on the changed scenarios are
  run here; the full sweep of the five primitives is handed to the operator.

## Definition of Done

- [x] FR-SWARM.START: `start-child` writes no child task file; the `## Swarm` row carries the child's goal and its done-when items as plain bullets and the path of its working file `.swarm/<slug>.md`; `.swarm/` is added to `.gitignore` once; the commit holds the manager's task file and `.gitignore` only; the brief tells the child to create the working file first
  - Test: `Benchmark: start-child-writes-ledger-row-no-task-file`
  - Evidence: `deno task acceptance-tests -f start-child-writes-ledger-row-no-task-file` → PASSED
- [x] FR-SWARM.REPORT: `session-status` in a child writes `## Status` into the working file named in its brief and never commits it
  - Test: `Benchmark: session-status-child-working-file`
  - Evidence: `deno task acceptance-tests -f session-status-child-working-file` → PASSED
- [x] FR-SWARM.STATUS: `children-status` builds the board from the working files — the manager's checkout for a shared-checkout child, `<worktree>/.swarm/` for a child with its own worktree — and from task files still named by old rows
  - Test: `Benchmark: children-status-board-from-working-files`, `Benchmark: children-status-marks-unverified-claims`
  - Evidence: `deno task acceptance-tests -f children-status-board-from-working-files -f children-status-marks-unverified-claims` → PASSED
- [x] FR-SWARM.CLOSE: `close-swarm` reads the working file, moves follow-ups and unverified items, deletes the working file of a closed shared-checkout child, archives the child session
  - Test: `Benchmark: close-swarm-collects-follow-ups`, `Benchmark: close-swarm-refuses-unmerged-child`, `Benchmark: close-swarm-lists-leftovers`
  - Evidence: `deno task acceptance-tests -f close-swarm-collects-follow-ups -f close-swarm-refuses-unmerged-child -f close-swarm-lists-leftovers` → PASSED
- [x] FR-FINISH-SESSION: the Children Phase reads working files; a child takes its goals from its working file, finds its parent by the `parent:` line, tells the parent and does not archive itself
  - Test: `Benchmark: finish-session-closes-finished-child`, `Benchmark: finish-session-stops-on-open-child`, `Benchmark: finish-session-notifies-parent`
  - Evidence: `deno task acceptance-tests -f finish-session-closes-finished-child -f finish-session-stops-on-open-child -f finish-session-notifies-parent` → PASSED
- [x] SRS FR-SWARM (all sub-FRs), FR-FINISH-SESSION, SDS §3.26 and §3.1.1, README §swarm describe the working file and no longer say "each child keeps its state in its own task file"
  - Test: `manual — korchasa`
  - Evidence: `grep -c "its own task file" documents/requirements.md documents/design.md README.md` → 0 in each; `grep -c "\.swarm/" documents/requirements.md documents/design.md README.md` → ≥ 1 in each
- [x] Project gate green
  - Test: `deno task check`
  - Evidence: `deno task check > check.log 2>&1; echo $?` → 0

## Solution

1. **Working file format** — `.swarm/<child-slug>.md` at the root of the
   child's checkout; never committed, never under the `tasks` role:

   ```markdown
   ---
   parent: <manager task file path>
   ---
   # <child title>

   ## Goal
   ## Definition of Done   (checkboxes copied from the row)
   ## Constraints          (owned files or own worktree)
   ## Follow-ups
   ## Status               (written by session-status)
   ```

2. **`start-child`**
   - Drop step 2 (child task file). The `## Swarm` row becomes a bullet with
     nested plain bullets: `Goal:`, `Done when:` items, `Owns:`, and the
     working file path.
   - First child: add `.swarm/` to `.gitignore` when missing.
   - Commit the manager's task file and `.gitignore` by explicit paths.
   - Brief: create `.swarm/<slug>.md` from the contract below as the first
     step; keep `## Status` there with `session-status`; never commit it;
     end with `finish-session`, which tells the parent and does NOT archive.
   - Rules 1–2 and Verification follow.
3. **`session-status`** — step 1 accepts the working file named in the
   session's brief; step 4: a file git ignores is never committed
   (`git check-ignore -q <file>`).
4. **`children-status`** — rule 3 and step 2 read the file the row names:
   a working file in the manager's checkout, or in `<worktree>/.swarm/`; an
   old row's task file the old way. Missing file → `unknown — not reported
   yet`, or `unknown — its worktree is gone` when the worktree is missing.
5. **`close-swarm`** — step 2 reads the working file; step 4 deletes the
   working file of a closed child in the shared checkout (a worktree child's
   file goes with `git worktree remove`; a kept worktree keeps it) and
   archives the session (the child no longer archives itself).
6. **`finish-session`** (`framework/composites/finish-session.md`)
   - Children Phase: read the file the row names; a child is finished on
     `done` + every item ticked, its session open or not.
   - Archive Phase step 3: parent found by `parent:` in the working file (or
     by `related_tasks` of an old child task file). A session with a parent
     tells it and stops — no archive; the parent archives it when closing.
   - `check-goals` atom: the Definition of Done of the session's working file
     counts like that of a task file.
7. **Scenarios (RED first, on the old text)**
   - rename `start-child-writes-task-and-ledger-row` →
     `start-child-writes-ledger-row-no-task-file`, assert no new file under
     `documents/tasks/`, the row's contract, `.gitignore`, the brief;
   - new `session-status-child-working-file`;
   - rewrite fixtures of `children-status-*`, `close-swarm-*` and the three
     `finish-session` child scenarios to working files; keep one old-row
     child in `children-status-board-from-working-files` (renamed from
     `children-status-board-from-task-files`).
8. **Docs** — SRS, SDS, README per the DoD item; regenerate composites.
9. **Gate** — `deno task check`; hand the full sweep of `start-child`,
   `children-status`, `close-swarm`, `session-status`, `finish-session` to the
   operator.

## Status

- RED, 2026-12-01, claude `claude-sonnet-5-5`, old text, one run each: `start-child-writes-ledger-row-no-task-file` FAILED (child task file written, no contract in the row, no `.gitignore` line); `close-swarm-collects-follow-ups` FAILED (working file not deleted); `finish-session-notifies-parent` FAILED (the child told the user to archive it); `finish-session-closes-finished-child` FAILED (working file not deleted, child archive not handled). PASSED on the old text, so regression guards only: `session-status-child-working-file`, `children-status-board-from-working-files`, `children-status-marks-unverified-claims`, `close-swarm-refuses-unmerged-child`, `close-swarm-lists-leftovers`, `finish-session-stops-on-open-child`.
- GREEN, same day, new text: all four RED scenarios PASSED, one run each. Guards on the new text: all PASSED once, and `finish-session-full-cycle-success` (a session with no parent still archives itself) PASSED; `close-swarm-lists-leftovers` failed once — the `Could be lost` block was folded into `Still open`, a part of the text this task did not touch — then PASSED 3 of 3 on `-n 3`.
- Gate: `deno task check` exits 0 on this change applied to HEAD in a clean worktree (956 + 112 tests, 0 failed). In the main checkout `check-traceability` still fails only on the untracked `documents/tasks/2026/11/bench-agent-in-task-image.md` of another session.
- Full sweep, 2026-12-01, run by the operator on claude `claude-sonnet-5-5`, one run each, trigger scenarios included: `start-child` 4 of 4, `children-status` 5 of 5, `close-swarm` 6 of 6, `session-status` 6 of 6, `finish-session` 9 of 9 PASSED (some verdicts came from the cache of the GREEN runs above).
- Not run: the live-host run in the Claude desktop app.
