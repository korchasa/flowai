# 08. Lower effort

Run the subject agent at effort `low` instead of the campaign's current level, in both arms.

**Finding that comes first:** `--effort` does nothing on the Claude arm. The 2026-10-21 campaign is labelled `medium`, but its transcripts record `high` on every main-agent call in both arms. Fix the wiring before discussing the level.

## Mechanism

- Effort acts on all output tokens: thinking, visible text and tool calls. Lower levels also make fewer, terser tool calls ([Effort](https://platform.claude.com/docs/en/build-with-claude/effort)).
- Direct target: output, $31.71 of the flowai arm ($12.15 of it thinking), and $2.45 of the baseline agent's.
- Indirect target: output re-enters the context. Regressing context growth on the previous call's output gives 0.88 tokens per thinking token and 1.17 per visible token (n = 2976), so output is also paid for as a cache write and later cache reads.
- Largest lever: number of calls. Each call re-reads the whole context, and thinking alone is a small share of the bill.
- Cost base: main agent in both arms ($94.47 + $10.13) and the `plan-critic` subagents ($2.50) = $107.10, all recorded at `high`. Not touched: human emulator ($2.92, pinned at `medium` through another route) and `console-expert` ($2.44, already `low`). `surface-scout` ($6.15, `medium` by its own frontmatter) would also drop with the environment variable; the estimates below leave it out.

## Design

Why the switch is dead today:

- `effortEnv` (`scripts/benchmark/run.ts`) sets `CLAUDE_EFFORT`. Claude Code only writes that variable, for Bash subprocesses and hooks ([env vars](https://code.claude.com/docs/en/env-vars)). Binary 2.1.280 has no `env.CLAUDE_EFFORT` read; it sets the name for child processes, documents it, and substitutes it in skill text.
- `claudeAgentEnv` (`scripts/acceptance-tests/lib/agent_env.ts`) sets `MAX_THINKING_TOKENS` (`low` 4000, `medium` 10000). The docs say it applies only to models without adaptive reasoning; Sonnet 5 and later always use adaptive. In the recorded runs no call exceeded 8108 thinking tokens, so a 10000 budget never bound anyway.
- The variable that is read is `CLAUDE_CODE_EFFORT_LEVEL`. In the binary, `lb()` resolves env, then per-turn (skill frontmatter), then session, then model default.
- With nothing set, the runs got `high`. Binary 2.1.280 does not contain the string `claude-sonnet-5-5`; the API default for the model is `high`, while current Claude Code docs give `medium` for it. A bridge upgrade may therefore move the operating point silently (inference, not tested).

Change (about 4 files, 30 lines):

1. `scripts/benchmark/run.ts`, `benchAgentEnv`, claude branch: add `CLAUDE_CODE_EFFORT_LEVEL: effort`. Keep it out of `agent_env.ts`: that file is part of the acceptance-test cache key, and the acceptance runner has the same defect, which is a separate decision.
2. `scripts/benchmark/run_test.ts`: assert the new key for claude and its absence for codex.
3. After each session, compare the `effort` field of the transcript's assistant records with the requested level and fail the session on a mismatch.
4. Relabel the two recorded Claude cells from `medium` to `high`, or add an "effective effort" field to the key.

Two ways to apply the level:

- **Environment variable (above).** Overrides everything, including `effort: high` in `/plan` and the subagents' own levels. Simple, and moves the most cost; the measured product differs from the shipped one.
- **Session level.** Pass `_meta.claudeCode.options.effort` when opening the session, as `judge_transport.ts` does for the emulator, whose transcripts do record the pinned `medium`. `/plan` then keeps `high` ($30.38 stays), which is what a user gets. Needs a change in the shared `acp_agent.ts`.

Cell key: effort is already in it, so `--effort low` opens new cells in both arms and nothing recorded stays comparable. **Hazard:** fixing the wiring while keeping `--effort medium` would add real-medium reps to cells measured at `high`. Step 4 must land with step 1.

## Offline evidence

Scripts in `/private/tmp/claude-501/s/019009806038/scratchpad/m08/`: `python3 effort.py` (level per role and phase), `python3 analyze.py`, `python3 more.py`.

Recorded level (L1, read from the transcripts), campaign $118.61: `high` $107.10, `medium` $9.07, `low` $2.44.

Published Sonnet 5.5 points, cost per task and score ([launch post](https://www.anthropic.com/news/claude-sonnet-5-5), chart labels):

| Benchmark | Low | Medium | High | Low/high cost | Low/high score |
| :-- | :-- | :-- | :-- | :-- | :-- |
| Terminal-Bench 4.0 | $0.76, 20.0% | $0.83, 28.8% | $1.94, 43.0% | 0.39 | 0.47 |
| FrontierCode v1.1 | $0.19, 29.3% | $0.24, 36.5% | $0.42, 49.4% | 0.45 | 0.59 |
| CursorBench 4.0 | $0.50, 35.8% | $0.70, 39.2% | $1.67, 47.8% | 0.30 | 0.75 |

The baseline arm is a free agent like those, so 55-78% off its $10.13 is plausible. The flowai arm follows a fixed procedure over a large context, so it should save less. Counterfactual replay of the recorded calls; the reductions are **assumed**, not measured:

| Assumed change against `high` | Env variable | Session level |
| :-- | :-- | :-- |
| thinking -85%, nothing else | $17.91 (15%) | $11.68 (10%) |
| thinking -85%, text -10%, calls -10% | $30.57 (26%) | $20.57 (17%) |
| thinking -85%, text -20%, calls -25% | $46.68 (39%) | $31.23 (26%) |
| thinking -95%, text -25%, calls -40% | $60.19 (51%) | $39.10 (33%) |
| real `medium`: thinking -50%, text -10%, calls -15% | $28.70 (24%) | $18.20 (15%) |

Limits: percentages are of $118.61, which leaves out automatic compaction calls (estimated $2.4-3.3 more, effort level not recorded); dropped calls are picked at random, and no recorded session ran the main agent below `high`. Subagents at lower levels think far less per call (`surface-scout` at `medium` 57 tokens, `plan-critic` at `high` 545), but they do different work, so this is not a causal estimate.

## Effect on the measurement

- **Accuracy: cannot be resampled.** There is no recorded verdict at `low`. If the published score ratios carry over, about 17 of 45 solved becomes 8-13 of 45.
- **Bias: the question changes.** Anthropic states that at `low` Sonnet 5.5 can skip verifying a change, and at `low` and `medium` it stops more often to check in ([prompting guide](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-sonnet-5-5)). flowai supplies exactly planning, verification and review, so its delta may grow at `low` (it compensates) or shrink (steps get skipped). The sign is unknown, and a result at `low` does not transfer to the level users run.
- **Blinds:** regressions in how framework text steers deep reasoning; with the environment variable, also any effect of a skill's own `effort:` line.
- **Timeouts:** 11 of 45 flowai sessions ran at least 39.5 minutes, 5 of them solved. Faster sessions would relieve that cap in the flowai arm only (baseline mean is 2.2 minutes), another arm-specific shift.
- **Stability:** no evidence either way on verdict flakiness. Within-instance SD of log cost is 0.17 (baseline) and 0.19 (flowai) at `high`, taken from the 3 reps of each campaign cell; the `-record` runs are not used, because their `implement` skill differs.
- **Power:** pools are barely informative at any level. For an assumed +1 logit flowai effect on the October verdicts, 3 reps give 34% power at `high` and 27-32% at `low`. Spending the saving on extra reps gives 40-48% at 39% saved, 30-36% at 15% saved. This assumes the effect is the same at both levels, which is the untested part.

## Live probe

**Result, 2026-12-23, for real `medium` against `high` (not for `low`):** baseline cost ratio 0.74 (95% interval 0.61–0.89, 6 instances × 3 repetitions), flowai 0.83 (0.61–1.14, 4 pairs). Transcripts confirm the level. Baseline resolved 10/18 at medium against 14/18 in the matched high-effort sessions; mempalace-1004 went from 3/3 to 0/3. Too few sessions to call it a loss.

Needs steps 1-3 first. Fixed in advance:

`deno task benchmark pool2-run --arm flowai --effort low --rep 1 --instance geopython__pygeoapi-2338 --instance mempalace__mempalace-1004 --instance tobymao__sqlglot-7457 --instance zarr-developers__virtualizarr-979 --out <scratch>/m08-flowai --cells <scratch>/m08-cells`, then the same with `--arm baseline`.

- 8 sessions, about $5-7 (the same 4 instances cost $8.37 + $0.73 at `high`), about 25-40 minutes at concurrency 4.
- Gate 1, wiring: every main-agent record says `effort: low`. Otherwise stop; the numbers mean nothing.
- Gate 2, cost: geometric mean ratio to the recorded per-instance means. At most 0.75 confirms, above 0.90 refutes, between is inconclusive (95% factor for 4 new against 12 recorded sessions is about 1.24).
- Verdicts from 4 sessions decide nothing about accuracy. Whether the A/B delta survives needs a full two-arm run at both levels (L3), which costs more than one campaign saves.

## Verdict

- **Saving:** low $18 (15%), likely $47 (39%), high $60 (51%) with the environment variable; $12 / $31 / $39 at session level. Counted against what was really run, `high`. Against a correctly wired `medium`, `low` adds only about $18 (15%).
- **Evidence:** L1 for the recorded level and the cost base; L0 for the size of the saving (assumed reductions, bounded by published ratios).
- **Effort:** 4 files, about 30 lines, plus relabelling 2 cells. **Wall clock:** shorter, amount unmeasured.
- **Risk:** high for validity (different operating point), low for the code. **Reversibility:** full; cells are separate by key.
- **Conflicts:** overlaps every method that cuts output, calls or context of the main agent (cache TTL, static prefix, scoped tests, cost cap); apply their percentages to the remaining cost, do not add dollars.
- **Recommendation: reject `low` as the campaign level. Adopt the wiring fix, with `medium` as declared.** That restores the level the maintainer chose and probably saves about 24% ($29; range $13-47), also L0. Use `low` only as a labelled smoke run of the harness, never for a verdict on flowai.
