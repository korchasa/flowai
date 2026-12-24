---
date: 2026-12-24
status: in progress
implements:
  - FR-ACCEPT.PREFLIGHT
  - FR-ACCEPT.SELECTION
  - FR-ACCEPT.TRIAGE
  - FR-MAINT.UNTRACKED
tags: [acceptance-tests, check, parallel-sessions]
---
# Tell real acceptance regressions from noise; keep the gate green over other sessions' files

## Action Points

1. [x] Check the review's numbers against the code and a fresh run — 2026-12-24: 313 scenarios discovered by the runner and by the parallel mode's own listing; `check-traceability` confirmed as the check that stayed red on an untracked file (five task files of 2026-11/12 record it); baseline `deno task check` green (1014 tests)
2. [x] Add the agent-free scenario start-up check to `deno task check` — 2026-12-24: `scripts/check-scenario-setup.ts`, 313 scenarios / 669 sandboxes pass on the current tree
3. [x] Report findings in untracked files as a warning block in `check-traceability`, `check-task-format`, `check-salp` — 2026-12-24: `scripts/git-tracking.ts`, end-to-end tests in a real repository
4. [x] Make a scenario module that does not load fail the run by name; add `--list` and `--ids` to the runner — 2026-12-24
5. [x] Make the sandbox branch independent of the host's git default — 2026-12-24: the first CI run of the start-up check failed 33 scenarios on a runner whose default branch is `master`; `initSandboxGit` now runs `git init -b main`, one scenario's bare remote does the same, and the check passes locally with `init.defaultBranch = master`
6. [ ] Point the parallel mode of the `acceptance-tests-all` dev skill at `--list` / `--ids` and have it compare the count of results with the count of ids (waits for the owner's yes: a project skill is changed only on one)
7. [ ] Choose how failures are classified and re-run (assignee: the owner; variants presented 2026-12-24)
8. [ ] Implement the classification of failures and the re-run command under TDD
9. [ ] Run the re-run command on a real failed scenario and record what it printed
10. [ ] Update FR-ACCEPT.TRIAGE and its SDS section; run `deno task check`

## Goal

A developer who changed a skill learns from the acceptance run itself which failures the change caused, without a session of diagnosis per sweep, and can trust a red `deno task check` to be about their own work.

## Overview

### Context

A review of this project's own development sessions showed where the time goes. A full acceptance sweep takes one to two hours, and its failures are mostly not regressions: in one run of 203 scenarios none of 13 failures was caused by the change (judge errors, a framework hook leaving a lock file in the sandbox, a scenario red on the main branch, an environment fault, model variance); three broad runs ended with 11 of 60, 4 of 53 and 4 of 43 failures, none caused by the change, six of them defects of the scenarios. One scenario did not start on the main branch and no check noticed. The parallel mode of the dev skill left 24 of 313 scenarios out. An untracked task file of another session kept `deno task check` red in the shared checkout for over a month, and commits went out over the red gate.

### Current State

- `scripts/acceptance-tests/lib/acceptance_report.ts` prints checklist failures and, apart from them, infrastructure errors (FR-ACCEPT.INFRA-ABORT). It does not know whether a failure exists on the base commit or repeats.
- The runner writes `report.html` and per-run directories; it keeps no machine-readable list of results.
- `acceptance_discovery.ts` warned about a module that failed to import and went on.
- `check-traceability`, `check-task-format` and `check-salp` walk the working tree and failed on any file they read.
- The parallel mode's discovery was repaired on 2026-12-23 (commit `797a6276`); it still swallowed import errors and selected scenarios with the substring filter.

### Constraints

- FR-ACCEPT.INFRA-ABORT forbids an automatic re-run of an aborted scenario (owner's instruction of 2026-10-06): re-running is the operator's call.
- A full sweep is hours of model time; the agent runs single scenarios, the owner runs sweeps.
- CI awaits `deno task check` with a budget of 180 s.
- The repository is public: no private paths, names or session ids.

## Definition of Done

- [x] FR-ACCEPT.PREFLIGHT: `deno task check` fails on a scenario that cannot reach the agent start and names it — 2026-12-24: 7 + 5 + 7 tests pass; the check passes on the tree in 100 s cold and 1.2 s unchanged
  - Test: `scripts/acceptance-tests/lib/preflight_test.ts::preflightScenario: a throwing setup() is reported with its message`
  - Evidence: `deno test -A scripts/acceptance-tests/lib/preflight_test.ts scripts/acceptance-tests/lib/acceptance_discovery_test.ts scripts/task-check_test.ts` and `deno run -A scripts/check-scenario-setup.ts`
- [x] FR-MAINT.UNTRACKED: the three document checks warn on a finding in an untracked file and fail on the same file once staged — 2026-12-24: 4 + 5 + 12 tests pass
  - Test: `scripts/check-untracked-scope_test.ts::check-traceability: untracked task with an unknown FR warns, tracked fails`
  - Evidence: `deno test -A scripts/git-tracking_test.ts scripts/check-untracked-scope_test.ts scripts/check-salp_test.ts`
- [x] FR-ACCEPT.SELECTION: a module that does not load fails the run by name; `--list` and `--ids` work on the real tree — 2026-12-24: tests pass; `--list` printed 313 ids, `--ids commit-auto-docs` one id, an unknown id stopped the run
  - Test: `scripts/acceptance-tests/lib/acceptance_discovery_test.ts::selectScenarios: an id that names no scenario is an error, not a silent gap`
  - Evidence: `deno test -A scripts/acceptance-tests/lib/acceptance_discovery_test.ts` and `deno task acceptance-tests --list | wc -l`
- [ ] FR-ACCEPT.TRIAGE: the run's result splits failures into new on the branch, failing on the base commit, unstable, and infrastructure or judge fault; a command re-runs the failed scenarios on the base commit and several times on the branch
  - Test: to be authored with the module
  - Evidence: the triage module's `deno test` and one live re-run of a failed scenario
- [ ] FR-ACCEPT.SELECTION: the parallel mode of the dev skill takes its ids from `--list`, runs batches with `--ids`, and reports a count mismatch
  - Evidence: `grep -c -- '--list' .claude/skills/acceptance-tests-all/SKILL.md` gives at least 1 and `diff .claude/skills/acceptance-tests-all/SKILL.md .agents/skills/acceptance-tests-all/SKILL.md` is empty
- [ ] `deno task check` passes with every change in place
  - Evidence: `env -u AUTO_INSTALL_PLUGINS deno task check > check.log 2>&1` ends with exit 0 and `0 failed`

## Solution

1. Scenario start-up check. `preflight.ts` calls the runner's own `prepareSandboxFiles` and `initSandboxGit` in a temp sandbox and stops there. Every startable scenario is built on the default arm; one with its own `setup()` on every other configured arm too. A pass is recorded under content hashes in the gitignored `acceptance-tests/cache/preflight.json`, so an unchanged tree costs about a second. `discoverScenariosWithFailures` returns modules that failed to import.
2. Untracked files. `git-tracking.ts` lists files that are neither in the index nor ignored; the three checks print findings in them as a warning block and exit on the rest. The line is the index, because git cannot tell another session's untracked file from this session's unstaged one, and CI has neither.
3. Selection. The runner names modules that did not load and exits 1; `--list` prints ids; `--ids` selects exact ids and rejects unknown ones. The dev skill's parallel mode moves to these once the owner agrees.
4. Failure classification and the re-run command: the variant the owner picks is written here before implementation starts.
