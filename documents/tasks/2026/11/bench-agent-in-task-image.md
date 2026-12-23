---
date: 2026-11-18
status: to do
implements:
  - FR-BENCH-SWE.POOL2
related_tasks:
  - documents/tasks/2026/10/bench-claude-default.md
---
# Run both benchmark arms inside the task image, on post-cutoff SWE-bench-Live tasks

## Goal

Answer "does flowai help Claude Code + Sonnet 5.5 solve tasks it cannot solve alone" on tasks the
models never saw in training, with both arms working in the same environment the grader uses.
Today's answer (17/45 vs 17/45, 2026-10-21) comes from a pool that cannot carry it: selected for
codex, 5 of 15 instances already saturated for Sonnet, every task inside the training window.

## Overview

### Context

- Decomposition of the 2026-10-21 Claude A/B (cells `claude-baseline-none-claude-sonnet-5-5-…`,
  `claude-flowai-568cb28dbe61-…`): on the 4 instances with headroom flowai solved 6/12 vs 2/12; on
  the 5 instances bare Sonnet solves 3/3 flowai solved 11/15 (losses: `schemathesis-3933` budget
  hits; `pygeoapi-2338` wrong patch, 0/5 F2P in 2 reps). The tie is a pool artefact plus two
  concrete flowai defects, not a measured null effect.
- User decisions 2026-11-18: (1) new pool = tasks bare Sonnet 5.5 solves never or rarely and Opus
  5.5 solves; (2) only tasks created after the models' training cutoff; (3) both arms run INSIDE
  the task's Docker image.
- Training cutoff: Claude Sonnet 5.5 and Claude Opus 5.5 — June 2026 (Sonnet:
  https://platform.claude.com/docs/en/models/sonnet-5-5/overview and its system card). Vintage
  cut for this pool: `created_at >= 2026-07-01`.
- Source survey 2026-11-18 (task creation dates read from the HF rows API):
  - `nebius/SWE-rebench-leaderboard` (HF): newest task 2026-05; new snapshots moved to Harbor Hub;
    the July 2026 snapshot (111 tasks, 20 Python) covers the leaderboard window 2026-05-15 —
    2026-07-01, i.e. inside the cutoff.
  - `SWE-bench-Live/SWE-bench-Live` (Python, `full` 1888 rows): newest 2025-09.
  - `SWE-bench-Live/MultiLang` (updated 2026-11-03): **231 tasks created 2026-07** — rust 68,
    java 51, c 43, cpp 34, cs 22, js 13; go/ts newest 2026-04. No Python. Rows carry
    `docker_image` (`starryzhang/sweb.eval.x86_64.*`, single-arch amd64 manifest), `test_cmds`,
    `rebuild_cmds`, `log_parser`, `FAIL_TO_PASS`, `PASS_TO_PASS`. Grader:
    `python -m evaluation.evaluation --dataset SWE-bench-Live/MultiLang --platform linux
    --patch_dir <preds.json> --output_dir <dir>` from https://github.com/microsoft/SWE-bench-Live
    (MIT). Upstream sizing: 4 CPU / 16 GB per instance, C++ up to 50 GB.
- Why in-image: the rows' build commands target the Linux image (e.g. a Rust task links with
  `mold`), the host lacks Maven/Gradle, and an agent whose tests cannot run is penalised only in
  the flowai arm (TDD refuses to proceed) — the `smolvm-172` empty patch is the precedent.

### Current State

Map from the 2026-11-18 code survey (`scripts/benchmark/`, `scripts/acceptance-tests/lib/`):

- The agent runs on the macOS host. `run.ts` `runArm` (`:483-803`) clones the repo into
  `$TMPDIR/flowai-bench/...` (`prepare_sandbox.ts`), replays `install_config` into a host venv
  (`install_env.ts`), installs the framework for the flowai arm (`copyFrameworkToIdeDir`,
  `agents_md.ts`), builds an isolated bench-home whose auth is a symlink to the host Keychain
  (`acp/auth.ts:46-81`), and starts `AcpAgent` (`acp_agent.ts:206-414`) with `cwd` and
  `acpClientFs.writeRoot` = the host sandbox.
- The bridge is a host npm install under `.acp-bridges/` (`bridge_store.ts`); `AcpAgentOptions`
  has only a test-only `launch` override. Nothing selects a host vs container execution target.
- Docker is used only by the gold gate (`pool2_gate.ts:174-183`, `docker pull`) and by the
  swebench fork during grading (`rebench.ts`).
- `InstanceData` (`dataset.ts:15-28`) has no image, F2P/P2P, `created_at` or source; the loader is
  SWE-rebench-only (`pool2_dataset.ts`).
- Patch: host `git diff` with `DIFF_EXCLUDES` (`predictions.ts:44-147`). Metrics, web audit and
  peek audit read transcripts from host bench-home paths (`session_store.ts`, `metrics.ts`,
  `webaudit.ts`, `peek_audit.ts`).
- Guards: `system_health.ts` (darwin host) and `process_watchdog.ts` (host `ps` on the agent's
  process group); 40-min budget in `runWithTimeout` (`run.ts:440-476`, exit 124).
- Flowai core hooks (`framework/core/hooks/*/run.ts`) are Deno scripts — the flowai arm needs a
  `deno` binary wherever the agent runs.

### Constraints

- Host: 10 CPU, 16 GB RAM, Docker = OrbStack VM limited to 2 CPU / 4 GB (`orb config show`),
  Rosetta on. Disk: 575 GB free, ~200 GB reclaimable Docker images. One Rust image is 5.3 GB
  compressed. Expect concurrency 1–2 and exclude C++ (RAM).
- Raising the OrbStack limits and pruning images are the user's actions, not the agent's.
- Auth inside a Linux container cannot use the macOS Keychain: the session needs
  `CLAUDE_CODE_OAUTH_TOKEN` from the main checkout's `.env`, injected without printing it.
- Arm symmetry (FR-BENCH-SWE.SYMMETRY) holds unchanged: same image, same limits, same emulator,
  same budget for both arms; flowai remains the only difference.
- Cells from the host runtime and the container runtime must never blend (FR-BENCH-SWE.CELLS):
  the runtime and the dataset go into the cell key.
- Honesty rules of FR-BENCH-SWE.POOL2 stay: selection uses baseline/ceiling behaviour only; the
  pool is frozen before any flowai run; every report labels the delta headroom-conditional.
- Grading is never reimplemented in TS — the SWE-bench-Live evaluator runs via subprocess.

## Definition of Done

- [ ] FR-BENCH-SWE.CONTAINER: SRS clause and SDS §3.22 describe the in-image runtime (where the
  agent, bridge, deno and transcripts live; auth; limits; symmetry)
  - Test: `manual — korchasa`
  - Evidence: `grep -c 'FR-BENCH-SWE.CONTAINER' documents/requirements.md documents/design.md` → ≥1 in each, and `deno task check` passes (SALP/traceability)
- [ ] FR-BENCH-SWE.CONTAINER: spike verdict recorded — one Claude Code `claude-sonnet-5-5` session
  over ACP runs inside one MultiLang July-2026 image, writes a transcript the host can read, and
  yields a diff; wall clock, image pull time and peak container memory are written down
  - Test: `manual — korchasa`
  - Evidence: section `## Spike result` in this file lists instance id, exit code, patch bytes, wall clock, peak memory, and the go/no-go decision
- [ ] FR-BENCH-SWE.LIVE: MultiLang rows load into `InstanceData` with image, F2P/P2P, `created_at`,
  source; candidates are filtered by `created_at >= 2026-07-01` and a language allow-list
  - Test: `scripts/benchmark/live_dataset_test.ts`
  - Evidence: `deno test -A scripts/benchmark/live_dataset_test.ts`
- [ ] FR-BENCH-SWE.CONTAINER: `pool2-run --runtime container` drives either arm in the task image:
  container lifecycle, framework + AGENTS.md install for flowai, bridge via `docker exec -i`,
  diff with `DIFF_EXCLUDES` from inside the container, transcripts copied to the host bench-home
  so metrics / web audit / peek audit read them unchanged; the 40-min budget kills the container
  - Test: `scripts/benchmark/container_runtime_test.ts`, `scripts/benchmark/run_test.ts`
  - Evidence: `deno test -A scripts/benchmark/container_runtime_test.ts scripts/benchmark/run_test.ts`
- [ ] FR-BENCH-SWE.LIVE: SWE-bench-Live evaluator pinned in its own venv grades predictions and
  its per-instance verdicts land in the cell rows; gold gate k=3 runs through it
  - Test: `scripts/benchmark/live_eval_test.ts`
  - Evidence: `deno test -A scripts/benchmark/live_eval_test.ts` and a live gold smoke on one July instance returning `reps [true,true,true]`
- [ ] FR-BENCH-SWE.CELLS: cell key carries runtime and dataset; host-runtime cells keep their ids
  byte-identical
  - Test: `scripts/benchmark/cells_test.ts`
  - Evidence: `deno test -A scripts/benchmark/cells_test.ts`
- [ ] FR-BENCH-SWE.POOL2: new frozen pool from a Sonnet 5.5 subject cell (3 reps) and an Opus 5.5
  ceiling cell (2 reps) over the gate-passers, keep-rule unchanged
  - Test: `scripts/benchmark/cell_select_test.ts`
  - Evidence: `jq '.counts, (.pool|length)' scripts/benchmark/pools/claude-sonnet-live-2026-07.json`
- [ ] FR-BENCH-SWE: A/B over the new pool — flowai arm 3 reps; report
  `documents/benchmarks/ab-live-2026-07-<date>.md` with per-instance marks, cost, caveats
  - Test: `manual — korchasa`
  - Evidence: `ls documents/benchmarks/ab-live-2026-07-*.md`
- [ ] Docs synced: README / SRS / SDS reflect the container runtime; `deno task check` green
  - Test: `scripts/task-check.ts`
  - Evidence: `deno task check > "$SCRATCH/check.log" 2>&1; grep -E 'passed|failed' "$SCRATCH/check.log" | tail -3`

## Solution

Order matters: the spike (step 2) is a go/no-go gate for everything after it.

1. **Preconditions (user).** Raise OrbStack to e.g. 8 CPU / 12 GB (`orb config set cpu 8`,
   `orb config set memory_mib 12288`, then restart OrbStack); decide whether to prune old images
   (`docker image prune -a` reclaims ~200 GB — destructive, user's call); confirm a live
   `CLAUDE_CODE_OAUTH_TOKEN` in the main checkout's `.env`.
2. **Spike — one session in one image (go/no-go).** Pick the smallest July Rust or Java image.
   `docker run -d --platform linux/amd64 --cpus 4 --memory 10g --pids-limit 512 <image> sleep
   infinity`. Mount read-only a Linux x64 Node, the `@agentclientprotocol/claude-agent-acp@0.81.0`
   bridge installed for linux-x64, and a Linux `deno`. Launch the bridge as
   `docker exec -i -e CLAUDE_CODE_OAUTH_TOKEN -e HOME=/bench-home <ctr> claude-agent-acp` through
   the `AcpAgent` launch override with `cwd=/testbed`. Find out from ai-ide-cli whether
   `acpClientFs` must be off or path-mapped (bridge-side writes vs client-side writes). Run one
   baseline turn, `docker exec git -C /testbed diff`, `docker cp` the transcript store out.
   Record: exit, patch bytes, wall clock vs 40 min, pull time, peak `docker stats` memory. No-go
   (Rosetta too slow, ACP fs cannot be mapped) → stop and report before step 3.
3. **SRS / SDS.** Add FR-BENCH-SWE.CONTAINER (runtime) and FR-BENCH-SWE.LIVE (MultiLang source +
   evaluator) with Rationale and Acceptance, and list both in this file's `implements:`; amend FR-BENCH-SWE.POOL2 vintage pins (Sonnet 5.5 /
   Opus 5.5, cut 2026-07-01). Update SDS §3.22 data flow, components and constraints.
4. **Dataset adapter (Code TDD).** `live_dataset.ts`: rows API loader for `SWE-bench-Live/MultiLang`
   per language split; extend `InstanceData` with `image`, `createdAt`, `source`, `failToPass`,
   `passToPass`; candidate filter (`created_at >= 2026-07-01`, languages rust/java/c/cs/js;
   cpp excluded for RAM). Existing SWE-rebench path untouched.
5. **Container runtime (Code TDD).** `container_runtime.ts` behind a `--runtime host|container`
   switch in `runArm`: create/remove container with fixed limits; flowai arm — `docker cp
   /testbed` to a host scratch copy, run `copyFrameworkToIdeDir` + `installAgentsMd` +
   `installDocStubs` there, `docker cp` the produced files back; launch via the promoted (no longer
   test-only) `AcpAgent` launch override; patch via in-container `git add -A && git diff --cached`
   with `DIFF_EXCLUDES`; copy `/bench-home/.claude/projects` to the host bench-home before the
   audits; timeout → `docker kill`. Container limits (`--memory`, `--pids-limit`) take over what
   `process_watchdog` does for in-container processes; `system_health` keeps guarding the host.
   The human emulator stays on the host.
6. **Evaluator (Code TDD).** `live_eval.ts`: `.venv-live` with SWE-bench-Live at a pinned commit;
   write predictions as `{instance_id: {model_patch}}`; run `evaluation.evaluation`; parse the
   per-instance report into `applyVerdicts`. Gold gate k=3 via the same module (`pool2-gate
   --source live`). Read the evaluator's report format from its source before writing the parser.
7. **Cells.** Add `runtime` and `dataset` to `CellKey`; omit them from the id when they equal the
   host/SWE-rebench defaults so existing cell ids stay byte-identical.
8. **Selection campaign.** Gold gate the filtered July candidates. Subject: `pool2-run --runtime
   container --arm baseline --model claude-sonnet-5-5 --effort medium --rep {1,2,3}`. Ceiling:
   `--model claude-opus-5-5 --effort medium --rep {1,2}` over Sonnet 0/3 instances. Freeze with
   `cells-select --freeze scripts/benchmark/pools/claude-sonnet-live-2026-07.json`. Sweep orphaned
   containers after every batch (`docker ps --filter ancestor=…`).
9. **A/B.** flowai arm, 3 reps over the frozen pool; report under `documents/benchmarks/`;
   update the SRS "Measured pair" text.

Duration: no ETA before the spike. Structural ceiling per rep = 40 min × ceil(instances /
concurrency); with ~150 instances at concurrency 2 that is 50 h per rep — the spike's measured
per-session wall clock replaces this ceiling.
