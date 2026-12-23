# 05. Scoped test runs

Bound the test commands the agent runs in its sandbox: a hard limit per command, reuse of a result on an unchanged tree, covering tests instead of the whole suite, and a baseline test report computed once by the harness.

**Result: it saves minutes, not dollars.** Test commands block 44% of the flowai arm's wall clock and carry about 10% of its dollars. The removable part is at most $2.3 (1.9% of the campaign). The framework already shipped a prompt-side version, and its live runs cost the same or more.

## Mechanism

- A test command costs almost nothing while it runs; no tokens flow. It costs dollars only through its text (written once at $4/M, reread at $0.10/M), its result, and the API call that issued it.
- Agents already pipe results through `tail` or `grep`: the median test result is 690 characters, the 90th percentile 2,711.
- Main sessions use the 1 h cache TTL, so a long test does not expire the prefix (24 main-agent gaps over 5 min, none over 1 h; 2 subagent gaps over 5 min on the 5m TTL).
- Counter-effect: the 40-minute budget caps spend. Shorter waits let a session do more paid work before the cap.

## Design

Four parts, judged separately.

1. **Per-command limit** (`BASH_DEFAULT_TIMEOUT_MS`, `BASH_MAX_TIMEOUT_MS` in `benchAgentEnv`, `scripts/benchmark/run.ts`). Rejected.
   - Both exist ([env-vars](https://code.claude.com/docs/en/env-vars); defaults 120000 and 600000, confirmed in the 2.1.280 binary of the 0.81.0 bridge).
   - On timeout the command is **not killed**. It moves to the background: binary text "did not complete within its Ns timeout and was moved to the background", and all 14 recorded timeouts carry a `backgroundTaskId`. A lower limit yields more background tasks and wait loops.
   - `CLAUDE_CODE_DISABLE_BACKGROUND_TASKS=1` stops that move (documented; the resulting kill was not run). It also removes `run_in_background`, which the `implement` skill needs for its baseline record. That changes the product under test.
2. **Result reuse on an unchanged tree** (a pytest plugin in the venv through `PYTEST_ADDOPTS`; a `pytest` shim alone would miss `python -m pytest`, most invocations). Rejected: 24 repeats in 45 sessions. The agent still pays for the call.
3. **Covering tests instead of the whole suite.** Already in the framework: `ac04b964` (review, 2026-10-23) and `bd9439a3` (implement, 2026-10-24), both after the campaign. Forcing it from the harness would hide what the benchmark measures.
4. **Harness-computed baseline report.** The only part worth keeping, as a wall-clock and robustness option:
   - New `scripts/benchmark/baseline_report.ts`, called in `runArm` after `installProjectDeps` and before `runWithTimeout`, so it stays outside the 40-minute budget. It runs the suite once at `base_commit` with no fail-fast and `--continue-on-collection-errors`, and stores failing ids under `_repo-cache/_baseline/<instance>.txt`.
   - Never build it from `FAIL_TO_PASS`, `PASS_TO_PASS` or the test patch: those are the oracle.
   - One sentence with the path in `baseTask` (`operator.ts`), so both arms get it.
   - Flag `--baseline-report`, default off. New prompt text means new cells for **both** arms; `promptTemplateFor` (`cells.ts`), the input of the prompt hash, must render the added sentence when the flag is on.

## Offline evidence

Scripts: `/private/tmp/claude-501/s/019009806038/scratchpad/m05/`; run `python3 ext.py`, then `ledger05.py`, `bounds.py`, `hits.py`, `natural.py`. Commands are classified by regex, and "parent" matches any command naming a baseline, parent, stash or worktree, so that row is an upper bound.

| Campaign, 45 sessions per arm | flowai | baseline |
|---|---|---|
| Shell commands running tests / pytest invocations | 625 / 709 | 127 / 139 |
| Whole-suite invocations (this counter) | 183 | 8 |
| Blocked on tests and waits, min (share of wall) | 461 of 1044 (44%) | 43 of 100 (42%) |
| Of it: wait loops without a test run, min | 209 | 5 |
| Duration median / p90 / max, s | 5 / 67 / 601 | 8 / 45 / 121 |
| Dollars attributed to test commands | $10.29 | $0.91 |

- The $10.29 splits into result text $2.05, command text $2.92, round trips $5.32. Attribution uses 2.49 characters per token, fitted on recorded context growth. Most of it is not removable: the agent must test its fix.
- Wall minutes exclude 8 commands still running at the cutoff (about 23 min more).
- Repeats on an unchanged tree: 24 commands, 24 min, $0.35 if the call vanished, **$0.07** if only the output shrank.
- Parent and baseline runs plus waits on them: 159 commands, 151 min, **$2.26** (2.1% of the arm). At concurrency 4 that is about 38 min of elapsed time.
- 31 commands ran over 120 s; their excess is 68 min.

**Live before/after, already recorded.** Same 4 instances x 3 reps; the implement text differs in each column, the review text differs from the campaign in both record runs.

| | campaign text | `-record` | `-record2` |
|---|---|---|---|
| Cost, $ per session | 2.25 | 2.22 | 2.44 |
| Difference, 95% bootstrap | - | -0.28 .. +0.24 | -0.07 .. +0.46 |
| Wall / blocked on tests, min | 26.1 / 15.4 | 26.3 / 15.5 | 24.1 / 11.8 |
| Solved / budget hits | 4 / 3 | 6 / 3 | 6 / 3 |

The variant that cut test time by 3.6 min per session did not cut cost. The instances were chosen for having the most repeats, so this is the favourable case.

**Budget hits.** 10 sessions carry `[TIMEOUT]`: 4 solved, 6 not.
- 3 are nicegui, solved by neither arm in the campaign; 1 is pennylane (baseline 0/3).
- 2 are schemathesis-3933 (baseline 3/3). Rep 3 lost its fix in a `git stash` around 25 test runs, fixed since by `0084f73c`. Rep 2 had reset its source edits after 30 min and was waiting for a baseline run at the cutoff.
- So hits plausibly changed 2 verdicts, 3 at most: 17/45 could have been 19-20/45. This is a judgement from the transcripts, not a replay.
- Cost follows active time, not test time: correlation 0.86 with wall minus test minutes, -0.21 with test minutes.

## Effect on the measurement

- **Accuracy:** no recorded data pairs the same framework with and without a harness report, so verdict agreement cannot be resampled. The before/after gain (4/12 to 12/24) has a one-sided within-instance permutation p of 0.16: not separable from noise.
- **Bias:** a harness report does work the flowai workflow does for itself, and hands the bare arm knowledge it rarely collects. Giving it to one arm breaks symmetry. A kill limit or forced scoping hits the arm that tests more.
- **Blinds:** regressions in the framework's own baseline-record rule, a shipped feature.
- **Stability:** could remove some budget truncation. A flaky test in a frozen report misleads every session the same way; run it 3 times and list unstable ids.

## Live probe

Not worth running for cost. To test the report as a robustness option, once the flag exists:

`deno task benchmark pool2-run --arm flowai --pool scripts/benchmark/pools/codex-terra-medium.json --instance schemathesis__schemathesis-3933 --instance zauberzeug__nicegui-5914 --rep N --out <new dir> [--baseline-report]`, N = 1..3, with and without the flag on the same framework tree.

- 12 sessions, about $25-30, at most 2 h at concurrency 4 (budget ceiling).
- Pass: blocked minutes per session fall by at least 30% and mean cost rises by no more than 10%. Cost claim confirmed only if mean cost falls by at least 10%; I expect it to fail.

## Verdict

- **Saving on $118.61:** low -$3.5 (-3%), likely $0, high +$2.3 (+1.9%). High is the whole parent/baseline bound. Low is a rough estimate: $0.42 more per session, as nicegui showed in `-record2`, over 10 budget hits, less part of the bound.
- **Evidence:** L1 for the ledger; L2 for the prompt-side variant (24 live sessions, not randomised, 4 instances). The harness report itself is L0.
- **Wall clock:** up to 151 session-minutes of 1044 (14%).
- **Effort:** report about 120 lines in 4 files plus tests. **Reversible:** yes, a flag, but it starts new cells.
- **Risk:** changes the treatment and hides a framework feature.
- **Overlaps:** the bound sits inside implement and review main-agent cost, so do not add it to methods that cut those phases. A shorter session budget interacts directly.
- **Recommendation: reject as a cost method.** Keep part 4 as an option for the in-image pool, where compiled suites are likely slower (not measured). Drop parts 1 and 2; part 3 is already shipped.
