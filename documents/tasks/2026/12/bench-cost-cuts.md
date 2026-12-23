---
date: 2026-12-23
status: done
implements:
  - FR-BENCH-SWE.SPEND
  - FR-BENCH-SWE.STOP
  - FR-BENCH-SWE.CELLS
  - FR-BENCH-SWE.SYMMETRY
  - FR-BENCH-SWE.ISOLATION
related_tasks:
  - documents/tasks/2026/10/bench-claude-default.md
---

# Cheaper SWE-rebench campaigns: five measured cuts

## Action Points

1. [x] Check in practice that the five methods can be built — 2026-12-23, seven probes and four full sessions, [report](../../../research/bench-cost-reduction/README.md)
2. [x] Write the requirements and the design — 2026-12-23, SRS FR-BENCH-SWE.SPEND and FR-BENCH-SWE.STOP, SDS §3.22
3. [x] Pass the effort level through the session and check it after every session; relabel the two Claude cells recorded as `medium` — 2026-12-23, one live session with `high` exported in the shell ran at the requested `low`; the check rejects the October transcripts and accepts the four flowai sessions of the feasibility check
4. [x] Drop unused tools and auto memory; switch the emulator's cache off — 2026-12-23, the live session has none of the three tools and its emulator wrote no cache
5. [x] Add the cache lifetime option and record it per repetition — 2026-12-23, `claude_session_test.ts`, `cells_test.ts` pass
6. [x] Refuse a flowai run whose generated skills are missing or stale — 2026-12-23, `pool2-run` with a damaged skill exits 1 and names it
7. [x] Add the `stop-rule` command — 2026-12-23, prints the recorded October decision for 1, 2 and 3 repetitions
8. [x] Run the full project check and commit on the branch `bench-cost-cuts` — 2026-12-23, `deno task check`: 1014 and 116 tests passed

## Goal

A benchmark campaign costs less without answering a different question, and it runs at the effort level its record names.

## Overview

### Context

The October campaign of 90 sessions cost $118.61. The user asked for ways to cut that, picked five of fifteen on 2026-12-23, asked for a practical check first, and approved the implementation after it. All evidence is in [the report](../../../research/bench-cost-reduction/README.md).

### Current State

- `effortEnv` sets `CLAUDE_EFFORT`, which Claude Code does not read, so the campaign recorded as `medium` ran at `high`.
- Every request carries the schemas of three tools no session called (`Workflow`, `ReportFindings`, `ListAgents`) and an empty auto-memory section.
- The human emulator writes its prompt to a cache it never reads back.
- A fresh worktree has no generated `SKILL.md`, and `pool2-run` measures the flowai arm without flowai in it.
- The number of repetitions is fixed at three, whatever the first ones show.

### Constraints

- Codex sessions and codex cell names stay byte-identical.
- No paid campaign is run as part of this task.
- The acceptance runner keeps its own effort wiring; replacing it is a separate decision.

## Definition of Done

- [x] FR-BENCH-SWE.SYMMETRY: a Claude session gets the campaign's effort through the session options, a stray shell value cannot override it, and a session whose transcript shows another level stops the campaign
  - Test: `scripts/benchmark/claude_session_test.ts`, `scripts/benchmark/effort_check_test.ts`
  - Evidence: `deno test -A scripts/benchmark/claude_session_test.ts scripts/benchmark/effort_check_test.ts scripts/benchmark/run_test.ts`
- [x] FR-BENCH-SWE.CELLS: the two Claude cells of 2026-10-21 are recorded at `high`
  - Test: `scripts/benchmark/cells_test.ts::recorded Claude cells name the level they ran at`
  - Evidence: `deno test -A scripts/benchmark/cells_test.ts`
- [x] FR-BENCH-SWE.SPEND: a Claude session carries neither the three unused tools nor auto memory, and the trimmed context is part of the cell key
  - Test: `scripts/benchmark/claude_session_test.ts`, `scripts/benchmark/cells_test.ts`
  - Evidence: `deno test -A scripts/benchmark/claude_session_test.ts scripts/benchmark/cells_test.ts scripts/benchmark/pool2_measure_test.ts`
- [x] FR-BENCH-SWE.ISOLATION: a claude emulator gets `HOME`, the switch that turns its cache off and an emptied effort variable, nothing else
  - Test: `scripts/benchmark/run_test.ts::emulatorEnvFor: a claude emulator gets HOME and no prompt cache`
  - Evidence: `deno test -A scripts/benchmark/run_test.ts`
- [x] FR-BENCH-SWE.SPEND: `--cache-ttl` sets the cache lifetime of the main agent, defaults to 5 minutes for the bare arm and 1 hour for flowai, and each repetition records it
  - Test: `scripts/benchmark/claude_session_test.ts`, `scripts/benchmark/cells_test.ts`
  - Evidence: `deno test -A scripts/benchmark/claude_session_test.ts scripts/benchmark/cells_test.ts`
- [x] FR-BENCH-SWE.SPEND: a flowai run with a missing or stale generated skill is refused before any session starts
  - Test: `scripts/benchmark/built_skills_test.ts`
  - Evidence: `deno test -A scripts/benchmark/built_skills_test.ts`
- [x] FR-BENCH-SWE.STOP: the `stop-rule` command reproduces the recorded October decision and refuses incomplete or incomparable cells
  - Test: `scripts/benchmark/stop_rule_test.ts`
  - Evidence: `deno test -A scripts/benchmark/stop_rule_test.ts`

## Solution

1. Requirements: new FR-BENCH-SWE.SPEND and FR-BENCH-SWE.STOP, edits in SYMMETRY, ISOLATION and CELLS; then SDS §3.22.
2. `claude_session.ts` owns what a Claude bench session is launched with: session options (effort, disallowed tools) and environment (workflows and auto memory off, cache lifetime, neutralised effort variable). `AcpAgent` gains a `sessionMeta` option that reaches the bridge untouched.
3. `effort_check.ts` reads the main transcript after the session. A call must run at the campaign's level, or at the level declared by the skill that is active in that turn. A mismatch leaves the task pending and stops the batch, because every further session would be measured at the wrong level.
4. Cells: optional `contextProfile` in the key (`lean` for Claude), so new sessions never join old cells; `cacheTtl` on the repetition, because it changes the price and not the answer. The two October cells move to `high`.
5. `emulatorEnvFor` adds `DISABLE_PROMPT_CACHING=1` for a claude emulator and empties the shell's effort variable, which would outrank the pinned level.
6. `built_skills.ts` compares generated skills with a fresh render before a flowai run.
7. `stop_rule.ts` ports the prototype. The rule is fixed: after repetition 1 stop when flowai leads by at most one solve per repetition; otherwise run repetition 2 and stop with an exact two-sided sign-flip test over the instances.
