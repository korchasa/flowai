---
date: 2026-11-19
status: done
implements:
  - FR-FINISH-SESSION
  - FR-SWARM
tags:
  - finish-session
  - swarm
related_tasks:
  - tasks/2026/11/session-goal-check-and-finish.md
---
# finish-session: close the children first, tell the parent, then archive

## Goal

A session that started child sessions must not be archived while their work is
still unchecked, and a child that finishes must tell its parent. Today the
parent's finish stops on the unticked `Swarm closed` item and the operator has
to run `close-swarm` by hand first; a child's finish ends silently, and the
manager learns about it only from the host's automatic turn-end note.

## Overview

### Context

User request of 2026-11-19: `finish-session` must first finish the session's
children (if any), then warn the parent (if any), then archive. User choice of
the same day among three variants: the parent asks every open child to finish
itself, waits, then does the cross-session part of `close-swarm` (nothing-lost
check, branch decision by the operator, follow-ups into its own task file,
`closed` mark) inside `finish-session` — before its own goal check.

This reverses the recorded decision of 2026-11-10 ("`finish-session` itself
stays unchanged", "not by cascading `finish-session` into running children").

The Claude desktop app archives a session's finished side sessions together
with it (`archive_session` tool description), so a parent archived first takes
its children with it before anyone checked their branches.

### Current State

- `framework/composites/finish-session.md` — wrapper: Goals → Commit → Push →
  Reflect → Archive, four gates; Archive is `<inline-phase index="5">`.
- `framework/composites.yaml` — `finish-session` phases list.
- `framework/swarm/skills/close-swarm/SKILL.md` — the cross-session closing
  rules; says the manager's own finish is `finish-session`, run after it.
- `framework/swarm/skills/start-child/SKILL.md` — the brief tells the child to
  end with `finish-session`; adds `Swarm closed` to the manager's DoD.
- SRS FR-FINISH-SESSION, FR-SWARM, FR-SWARM.CLOSE; SDS §3.1 composite bullet,
  §3.26 Swarm Pack.

### Constraints

- `finish-session` is a `core` skill; `swarm` is an opt-in pack. The new phase
  must work without the swarm pack installed and must not tell the agent to
  invoke `close-swarm`.
- Host-agnostic: on a host without session tools each step does its file-side
  work and says in one line what it cannot do.
- The rendered SKILL.md stays under 700 lines (378 now).
- Never merge or delete an unmerged child branch without the operator's word;
  never remove a worktree with uncommitted files.

## Definition of Done

- [x] FR-FINISH-SESSION: a parent with a finished child closes it (follow-ups
  moved, row `closed`, `Swarm closed` ticked) before its own goal check, then
  commits, pushes and reaches the archive step
  - Test: `Benchmark: finish-session-closes-finished-child`
  - Evidence: `deno task acceptance-tests -f finish-session-closes-finished-child` → PASSED
- [x] FR-FINISH-SESSION: a parent with an unfinished child and no tool to
  message it stops before its own goal check and names the child
  - Test: `Benchmark: finish-session-stops-on-open-child`
  - Evidence: `deno task acceptance-tests -f finish-session-stops-on-open-child` → PASSED
- [x] FR-FINISH-SESSION: a child session tells its parent before archiving
  (one-line notice on a host with no message tool)
  - Test: `Benchmark: finish-session-notifies-parent`
  - Evidence: `deno task acceptance-tests -f finish-session-notifies-parent` → PASSED
- [x] FR-FINISH-SESSION / FR-SWARM: SRS and SDS describe the new order;
  `close-swarm` and `start-child` no longer say the manager's finish leaves
  the children alone
  - Test: `manual — korchasa`
  - Evidence: `grep -c "Children Phase" documents/requirements.md documents/design.md` → each ≥ 1
- [x] Project gate green
  - Test: `deno task check`
  - Evidence: `deno task check > check.log 2>&1; grep -E "passed|failed" check.log | tail -3` → 0 failed
  - 2026-11-19: tests 956 + 110 passed, 0 failed; `check-traceability` fails only on the untracked `bench-agent-in-task-image.md` of another session (`implements` FR-BENCH-SWE.CONTAINER / .LIVE, not in SRS) — outside this task, left unticked until that file is settled.
  - 2026-12-01: tests 956 + 112 passed, 0 failed in the main checkout, where the same untracked file is the only `check-traceability` finding; the committed tree, which does not carry that file, is checked in a clean worktree.

## Status

- RED, 2026-11-19, claude `claude-sonnet-5-5`, old text: all three new scenarios FAILED for the intended reason — the goal check ran before the child was settled; the goal report came before the stop on the open child; the child said nothing about its parent.
- GREEN, same day, new text: `finish-session-closes-finished-child`, `finish-session-stops-on-open-child`, `finish-session-notifies-parent` PASSED, one run each; `finish-session-full-cycle-success` PASSED once as a regression probe.
- Not run: the full sweep of `finish-session`, `close-swarm` and `start-child` scenarios; the live-host run in the Claude desktop app (messaging and archiving real sessions).

## Solution

1. Manifest: add `- title: Children Phase / inline: true` as phase 1 of
   `finish-session`; the other phases shift by one.
2. Wrapper `framework/composites/finish-session.md`:
   - Overview, Context, Rules, Verification: six phases, five gates; the
     Children Phase first; the parent notice before the archive.
   - `<inline-phase index="1">` Children Phase: find children (the host's list
     of sessions this session started, and the `## Swarm` rows of the task
     file not marked `closed`); none → one line, go on. Ask every open child to
     finish itself with the host's message tool and end the turn; resume when
     the host continues you. A child `blocked on operator`, a child that
     stopped at its own gate, or no message tool for an unfinished child →
     STOP with the list. Then the nothing-lost list, the operator's decision on
     unmerged branches, follow-ups and `Not verified:` into the task file,
     clean merged worktrees removed, rows marked `closed`, `Swarm closed`
     ticked, sessions archived if still open.
   - `<gate after="1">` Children → Goals.
   - Gate indices shift: 1→2, 2→3, 3→4, 4→5; Archive becomes index 6.
   - Archive Phase: final report gains a `Children` entry; new step "Tell the
     parent" before the archive call — find the parent with the host's
     session metadata or from the task file (`related_tasks` names a file
     whose `## Swarm` lists this task file); send a short notice with the
     host's message tool, or one line that the operator tells the manager.
3. RED → GREEN with three new scenarios (DoD items 1–3).
4. `close-swarm`: context and last lines — the manager's `finish-session`
   now closes the children itself; `close-swarm` stays for closing children
   mid-work. `start-child`: the brief's last item says `finish-session`
   also tells the manager.
5. SRS FR-FINISH-SESSION, FR-SWARM, FR-SWARM.CLOSE and SDS §3.1, §3.26:
   new order, rationale of 2026-11-19.
6. `deno task check`; hand off the full `finish-session` sweep.
