# Fifteen ways to make the SWE-rebench benchmark cheaper

Date: 2026-12-23. Cost base: the October campaign (`claude-sonnet-5-5`, 15 instances × 3 repetitions × 2 arms, framework tree `568cb28dbe61`). The measurements were made on the benchmark code before any of these changes; methods 1, 2, 7, 8 and 13 are implemented by [bench-cost-cuts](../../tasks/2026/12/bench-cost-cuts.md).

## Question

One campaign costs $118.61 at API prices: $107.96 for the flowai arm, $10.65 for the bare Claude Code arm (baseline). Which changes lower that cost, by how much, how much of the saving is proven, and what does each one do to the accuracy of the verdict?

## Verdict

**Adopt four methods now; together they should cut a campaign from $118.61 to about $66 (44%).** They are: emulator without cache (7, first step), unused tools and auto memory off (2, first part), real medium effort (8), and the stopping rule (13).

- **What is proven.** Two parts hold on recorded or live data for both arms: the first two methods ($6.5) and the stopping rule ($35.6 alone). The effect of medium effort is proven only for the baseline arm (26% cheaper, 95% CI 11–39%). For flowai the four pairs gave 17%, with a range from 39% cheaper to 14% dearer. If effort saves nothing, the four methods still give 34%.
- **Next step, with limits.** Skipping `/review` (10) in campaigns that compare only plan or implement changes: down to about $56 (53%).
- **Not confirmed as promised.** The 5-minute cache (1) was estimated at $11.9; the live run supports about $4.7. One instance with slow tests lost what the others saved.
- **Rejected.** Methods 3, 4, 5, 6, 9 and 14: they save little, cost more, or change what the benchmark measures.

## Comparison

Saving is for one full campaign of $118.61. Savings overlap: do not add rows, see [Combined plan](#combined-plan).

- **Expected** — low / likely / high, from the method file.
- **Proven** — only what was measured live or recomputed from recorded sessions, with the source: *live* (new sessions or Docker grading on 2026-12-23), *records* (exact recount of the October sessions, repeated by a second script).
- **Stability** (1–5) — does the saving repeat on another day, machine load or pool? 5 = depends on nothing but the price list.
- **Accuracy** (1–5) — does the A/B verdict stay as trustworthy? 5 = no effect on what is measured, 1 = measures something else.
- **Fair to both arms** — does the change hit flowai and baseline alike?
- **New cells** — do old results stop being comparable?

| # | Method | Expected, $ | Proven, $ | Stability | Accuracy | Fair to both arms | New cells | Work, lines | Decision |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [1](methods/01-cache-ttl-5m.md) | 5-minute prompt cache | 9.2 / 11.9 / 13.9 | about 4.7 (live, extrapolated from 6 instances) | 2 | 4 | yes | yes | 25 | wait: recheck on an idle machine |
| [2](methods/02-static-prefix.md) | Drop unused tools and auto memory from the prompt | 5.0 / 10.7 / 12.0 | 5.4 (live token cut priced on records; the shared-path part, 5.0, not tested) | 5 | 4 | yes | yes | 40 | adopt |
| [3](methods/03-tool-output-cap.md) | Cap tool output | −0.3 / 1.0 / 3.7 | 0 | 2 | 2 | no | yes | 25 | reject |
| [4](methods/04-context-window-cap.md) | Compact the context earlier | −13.1 / −4.9 / 0 | negative (records) | 3 | 2 | no | yes | 5 | reject; pin today's window |
| [5](methods/05-scoped-tests.md) | Run only related tests | −3.5 / 0 / 2.3 | 0 | 2 | 2 | no | yes | 120 | reject |
| [6](methods/06-haiku-subagents.md) | Haiku for flowai subagents | 3.8 / 9.5 / 10.5 | 0 | 3 | 1 | no | yes | 40 | reject |
| [7](methods/07-cheap-emulator.md) | Cheaper human emulator | 1.1 / 2.8 / 2.8 | 1.1 (live, cache off); the Haiku step failed its check | 5 | 5 without cache, 2 with Haiku | yes | no | 1 | adopt the cache part |
| [8](methods/08-lower-effort.md) | Really run at medium effort | 13 / 29 / 47 | 2.8 on baseline (live); flowai about 18, not proven | 4 | 4 | yes | yes | 30 | adopt: it is a defect fix |
| [9](methods/09-haiku-screening.md) | Screen versions on Haiku first | −24.7 / 29 / 83 | 0 | 1 | 1 | yes | no | 6 | reject |
| [10](methods/10-review-checkpoint.md) | Stop before `/review` | 18.0 / 22.4 / 22.4 | 22.4 (records), 10 of 11 verdicts unchanged (live) | 4 | 3 | flowai only | no, one flag | 60–90 | adopt with limits |
| [11](methods/11-phase-fork.md) | Reuse a saved `/plan` phase | 0 / 22.6 / 71 | 0 per campaign; the resume itself works (live) | 2 | 3 | flowai only | separate | 250 | later, screening only |
| [12](methods/12-informative-pool.md) | Full repetitions only on informative instances | 24 / 44 / 50 | up to 48.7 (records, but labels come from the same campaign) | 2 | 3 | yes | no | 150 | instead of 13, later |
| [13](methods/13-sequential-stopping.md) | Stop when more repetitions cannot help | 33 / 42 / 73 | 35.6 (records, October in its real order) | 4 | 4 | yes | no | 80 | adopt |
| [14](methods/14-session-cost-cap.md) | Dollar cap per session | 0.5 / 2.4 / 14.5 | 0 | 2 | 1 | no | yes | 40 | reject |
| [15](methods/15-relevance-fingerprint.md) | Skip runs whose framework files did not change | 0 / 0 / 9 | 0 | 1 | 5 as a record, 3 as an automatic skip | yes | no | 150–200 | adopt as a correctness fix |

Scores for stability and accuracy are my judgement from the evidence in the method files, not measurements.

## Combined plan

Recount of the October sessions without double counting ([combine.py](evidence/lab/combine.py)). Each line includes the lines above it.

| Step | Campaign, $ | Saved |
| --- | --- | --- |
| Today | 118.61 | — |
| Emulator without cache (7) | 117.48 | 1% |
| + unused tools and auto memory off (2) | 112.13 | 5% |
| + real medium effort (8), live multiplier 0.83 | 95.26 | 20% |
| + stop after repetition 2 (13) | 66.29 | 44% |
| + no `/review` (10), only for plan or implement changes | 55.91 | 53% |
| + 5-minute cache (1), simulated effect | 50.44 | 57% |

Reproduce with [steps.py](evidence/lab/steps.py) `0.83`. With a multiplier of 1.0 (effort saves nothing) the fifth row is 34% instead of 44%. The last row uses the simulated cache effect, which the live run did not confirm. Methods 12 and 13 both cut repetitions: use one of them.

## Live check

Small run on 2026-12-23, thresholds written down before the first session ([THRESHOLDS.md](evidence/live/THRESHOLDS.md)). Same framework tree, agent and prompts as October; driver [live2.sh](evidence/live/live2.sh), analysis [live2.py](evidence/lab/live2.py).

- **`ctrl`** — settings as in October.
- **`lean`** — 5-minute cache, unused tools and auto memory off, emulator without cache (methods 1, 2, 7).
- **`med`** — `lean` plus real medium effort (method 8).

50 sessions, $16.11, plus about $0.55 for the emulator replay and the resume test. Full output: [live2-output.txt](evidence/live/live2-output.txt), [live-verdicts.txt](evidence/live/live-verdicts.txt).

**Cost.** Ratios are geometric means over instances with a 95% interval.

| Comparison | Arm | Instances | Sessions | Ratio | 95% interval |
| --- | --- | --- | --- | --- | --- |
| `lean` / `ctrl` | baseline | 6 | 18 / 6 | 0.64 | 0.59–0.70 |
| `med` / `lean` | baseline | 6 | 18 / 18 | 0.74 | 0.61–0.89 |
| `med` / `lean` | flowai | 4 | 4 / 4 | 0.83 | 0.61–1.14 |
| `lean` / October | flowai | 4 | 4 / 12 | 0.88 | not computed |
| `ctrl` / October | baseline | 6 | 6 / 18 | 1.09 | not computed |

**Against the thresholds.**

- **Method 1:** 1-hour writes were 0 in every call, so the switch works. The dollar effect does not hold up: 8 flowai sessions had 7 expiries and a net saving of $0.26 on $11.42 (2%). pygeoapi-2338 had 6 of the 7 and lost $0.74; the other six sessions saved $1.00. All 36 baseline sessions had 0 expiries and saved 21%. The machine was loaded by other work, which lengthens test runs.
- **Method 2:** the first call shrank by 12–13k tokens against the 8k threshold. Passed.
- **Method 7, cache off:** 0 emulator cache writes. Passed.
- **Method 8:** transcripts say `medium`. The baseline ratio 0.74 passes the 0.90 threshold; the flowai ratio 0.83 passes as a point estimate, but its interval includes 1.

**Hidden tests**, resolved sessions on the same instances:

| Arm | October, high | `ctrl`, high | `lean`, high | `med` |
| --- | --- | --- | --- | --- |
| baseline, 6 instances | 11/18 | 4/6 | 14/18 | 10/18 |
| flowai, 4 instances | 7/12 | — | 2/4 | 3/4 |

No gross loss of accuracy. One warning: mempalace-1004 was solved by the baseline in 3 of 3 `lean` sessions and 0 of 3 `med` sessions. Over all baseline sessions medium solved 10 of 18 and high 29 of 42 (Fisher p = 0.38), so a small loss can be neither shown nor excluded. It would lower both arms' absolute rates; compare flowai and baseline only at the same level.

Checks without new benchmark sessions:

- **Method 7, Haiku as emulator** ([output](evidence/live/haiku-emulator-replay.txt)): 193 recorded decisions replayed for $0.25. All 69 plan approvals matched. Only 51 of 58 hand-offs to review matched, 88% against the 98% threshold, and one baseline session would have ended early. No Sonnet control was run, so part of the gap may be ordinary variation. The step still fails its threshold.
- **Method 10, patch before review** ([verdicts](evidence/live/pre-review-verdicts.txt)): 11 rebuilt patches graded by the hidden tests, 10 same, 1 different. The different one was solved before review and lost during it, to a `git stash`; `c8784f2f` has since fixed that behaviour.
- **Method 11, resume after `/plan`:** one recorded session was cut and resumed twice. Both named the approved variant. The first resume read 24,625 and wrote 65,110 tokens (about $0.26), the second read all 89,735 from cache. This shows the mechanism works, not that verdicts stay the same.

## Feasibility check of methods 1, 2, 7, 8 and 13

Run on the evening of 2026-12-23, after the user picked these five. Seven short probes and four full flowai sessions with every switch on, about $6.2 ([patch](evidence/feasibility/probe-switches.patch), [probe output](evidence/feasibility/probe-output.txt), [session output](evidence/feasibility/live-output.txt)). All five can be implemented.

- **Method 8, session-level effort works.** `_meta.claudeCode.options.effort` puts the main agent on `medium` and leaves `/plan` on its own `high` and a subagent on its own `low`. The environment variable flattens all three. In the four sessions the step from `/plan` to `/implement` read the whole previous context from cache, so changing the level does not cause a rewrite. Cost against the same tasks at `high`: ratio 0.86 (95% interval 0.46–1.59); the variable gave 0.83 (0.61–1.14). Neither saving is proven on flowai.
- **Method 2, all tools can be dropped.** `disallowedTools` in the session options removes `ReportFindings` and `ListAgents`; the environment variables remove `Workflow` and auto memory. The first call is 13.5k tokens shorter.
- **Method 7.** 0 emulator cache writes again.
- **Method 1.** The four sessions had 1 expiry and a net saving of $0.60. Over all 12 flowai sessions: 8 expiries, $0.86 net. In the October records 23 of 24 pauses over 5 minutes came from a long shell command, so the loss follows slow test suites.
- **Method 13.** The prototype, replayed on the recorded cells, continues after repetition 1, stops after repetition 2 with "no difference shown", and refuses different task sets.
- **Hidden tests:** 3 of 4 solved, the same three tasks as with the environment variable.

One earlier attempt ($1.51) is discarded: the fresh worktree lacked the generated `SKILL.md` files, so the agent worked without flowai, and `pool2-run` did not notice. A check that the skills exist belongs in the implementation. The valid sessions reused the session store of the discarded ones; the peek audit shows no read of it, and the cost figures exclude it.

## Defect found on the way

Every main-agent call of the October campaign ran at `high` effort, while the result cells say `medium`. `scripts/benchmark/run.ts` sets `CLAUDE_EFFORT`, which Claude Code does not read; the variable it reads is `CLAUDE_CODE_EFFORT_LEVEL`. The recorded transcripts name the level of each call. Both arms were affected alike, so the October comparison stands, but the label is wrong. The new variable also overrides the effort that skills and subagents set for themselves.

## Limits

- The live check covers 6 of 15 instances. It confirms prices and mechanisms; it can expose only a gross loss of accuracy.
- `lean` tests methods 1, 2 and 7 together. The split between them is computed from recorded tokens, not measured separately.
- `ctrl` has one session per instance and exists for the baseline arm only.
- Dollars are API prices. How a subscription quota weighs 5-minute against 1-hour cache writes is not documented in the pages read.
- About $2.4–4.4 of automatic compaction and similar calls is missing from the recorded ledger.
- Costs come from one model and one pool. The planned new pool resets the instance labels of method 12.

## Evidence

- [methods/](methods) — one file per method, each written by a separate subagent: mechanism, design, offline evidence, effect on the measurement, probe, verdict.
- [evidence/lab/](evidence/lab) — cost ledger, independent recheck of the headline figures ([recheck.py](evidence/lab/recheck.py)), combined savings, live analysis.
- [evidence/live/](evidence/live) — thresholds, driver, verdict lists, the one-line probe patch.
- `evidence/m01` … `evidence/m15` — analysis scripts of each method. They hold absolute paths to a scratch directory that no longer exists; the raw session transcripts live in the benchmark store `~/.flowai-dev/bench/`, not in git.
