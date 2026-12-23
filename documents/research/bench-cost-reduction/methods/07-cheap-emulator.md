# 07. Cheap human emulator

Make the LLM that plays the human cheaper: stop paying for a cache nobody reads, then move it from Sonnet 5.5 to Haiku 5.5.

## Mechanism

- The cost base is $2.92, 2.46% of the $118.61 campaign: 89 flowai calls ($2.39) and 47 baseline calls ($0.53). No variant of this method can save more. The $118.61 leaves out automatic compaction (estimated $2.4-3.3); counting it lowers every percentage below by 2-3% of its value.
- Every emulator call opens its own session and makes exactly one request, so its prompt cache is never read. The recorded calls wrote 564,969 tokens at the 1-hour rate ($4/MTok) and read 0. Without caching the same tokens cost the plain input rate ($2/MTok).
- Haiku 5.5 costs 1/20 of Sonnet 5.5 in the input, cache-write and output classes. The largest recorded emulator prompt is 8.1k tokens, far below Haiku's 100k surcharge line.

## Design

**Step 1. No cache (independent of the model).**

- `scripts/benchmark/run.ts`, `emulatorEnvFor`: for a claude emulator return `{ HOME: home.HOME, DISABLE_PROMPT_CACHING: "1" }`. The function is a whitelist for the emulator only, so the agent under test keeps its caching.
- Update the test `emulatorEnvFor: a claude emulator gets HOME alone` in `run_test.ts` and the matching words in FR-BENCH-SWE.ISOLATION.
- Verified: `DISABLE_PROMPT_CACHING` is documented at code.claude.com/docs/en/env-vars, and the bridge's binary (0.81.0, Claude Code 2.1.280) returns "no caching" on it before any other check. `HOME` already reaches that process by the same path.
- Cell key: unchanged (it holds the emulator's model and effort). Prompt and model are the same, so old cells stay comparable.

**Step 2. Haiku.**

- No code: `deno task benchmark pool2-run ... --human-emulator-model claude-haiku-5-5`. The flag exists (`scripts/benchmark.ts`). To make it the default, change `DEFAULT_HUMAN_EMULATOR_MODEL` in `run.ts`.
- Cell key: a new cell in BOTH arms, because the id ends in `-e<model>-<effort>`. On the current pool that discards comparability with $118.61 of recorded sessions. Switch only together with a new pool (`bench-agent-in-task-image`), where every cell is new anyway.
- Unverified: Claude Code 2.1.280 does not know the id `claude-haiku-5-5`; the docs name 2.1.293 as the version where the `haiku` alias resolves to it. Whether 2.1.280 sends the right effort and thinking parameters for it is open. The smoke run below settles it.

**Rejected parts.**

- Templated "go with your recommendation" and canned `/review`: this is retired approach 5 (rubber stamp) and reverses the user decision of 2026-07-28. On top of Haiku it would save at most $0.09.
- Shorter prompt: instructions plus harness context are about 1.6k tokens per flowai call and 0.9k per baseline call, about a third of the input. Removing all of it is worth $0.37 on uncached Sonnet and $0.02 on Haiku, and it changes the flowai prompt hash.

## Offline evidence

Scripts are in `/private/tmp/claude-501/s/019009806038/scratchpad/m07/`; run `extract.py` first, then the others with `python3`.

Repricing (`cost.py`, recorded usage of the 136 campaign calls):

| Variant | flowai | baseline | Saved | % of campaign |
| --- | --- | --- | --- | --- |
| Recorded: Sonnet, 1h cache | $2.394 | $0.526 | - | - |
| Sonnet, no cache | $1.521 | $0.270 | $1.13 | 0.95 |
| Haiku, 1h cache | $0.120 | $0.026 | $2.77 | 2.34 |
| Haiku, no cache | $0.076 | $0.013 | $2.83 | 2.39 |
| Haiku, no cache, 4x the output | $0.173 | $0.016 | $2.73 | 2.30 |

What the emulator decided (`extract.py`, `picks.py`, `rules.py`):

- **Campaign, 136 calls.** 45 of 45 first gates: AUTHORIZE. 40 calls: REVIEW. 45 baseline calls: DONE. Outside this pattern: 6 calls - 3 later AUTHORIZE, 1 REPLAN, 2 baseline ANSWER.
- **Main variant.** In all 72 AUTHORIZE calls, the 24 sessions of `-record` and `-record2` included, the emulator authorized the variant the planner recommended. I read the picks by hand; a script confirmed them.
- **Secondary questions.** One explicit override of a recommendation (smolvm-172 rep 3, macOS flags; the instance is never solved). In several others the planner gave no recommendation and the emulator had to choose.
- **REPLAN at the first gate: 0 of 69.** The check that justified replacing the rubber stamp never fired there. Whether every plan was good or the emulator is lenient cannot be told from recorded data.
- **What it adds beyond the pick:** a median of 5 coverage bullets per gate reply. Their effect on the patch is unknown.

A gate decision that does track the verdict: pygeoapi-2338. All 6 sessions authorized to fix the display helpers were solved; all 3 authorized to fix the PostgreSQL manager failed (Fisher exact p = 0.012, found after the fact). This pools the campaign (1 of 1 against 0 of 2) with `-record` and `-record2`, whose `implement` skills differ from each other, so the p-value is only indicative. The planner recommended the losing variant each time and the emulator agreed. The baseline arm solved this instance 3 of 3.

## Effect on the measurement

- **Step 1:** none expected. Caching changes billing, not the request content.
- **Step 2, how many verdicts can move:** 6 instances (18 flowai sessions) have mixed campaign results: pygeoapi, mempalace, hermes-webui, pdm, pennylane, schemathesis-3933. They hold 35 of the 89 flowai calls: 19 AUTHORIZE, 1 REPLAN, 15 REVIEW. nicegui-5914 joins them once `-record2` is counted, where it was solved once.
- **Expected size:** a full independent redraw of all 45 flowai sessions would change about 10 verdicts. This uses only the spread across the 3 campaign reps of each instance (unbiased variance), because `-record` and `-record2` ran different `implement` skills and are no test-retest pair. If Haiku changes the course of a share d of sessions and each acts like a redraw, that is 0.5 verdicts at d = 5% and 1.0 at d = 10%. The standard deviation of the arm's solve count is about 2.2, so an A/B cannot see this.
- **Bias is the real risk, not variance.** An emulator that prefers one kind of variant shifts whole instances: always choosing the display-helper fix would have added up to 2 solves on pygeoapi, 4.4 points of the flowai arm. The bare arm has no such gate, so the shift lands in the A/B delta.
- **Asymmetric failures:** a wrong DONE ends a baseline session with an empty patch; a wrong REVIEW ends a flowai session on half-done code; an extra REPLAN pushes a session towards the 40-minute cap, which 10 of 45 already hit.
- **Blinded:** nothing new. The weak point above (no challenge at the gate) exists today.

## Live probe

**Result, 2026-12-23:** step 1 passed in live sessions, 0 cache writes. Step 2 failed its threshold in the replay (193 Haiku calls, one pass, no Sonnet control): 69 of 69 plan approvals matched, but only 51 of 58 hand-offs to review (88%, threshold 98%), and one baseline session would have ended early. Do not use Haiku as the emulator.

Replay set: `replay.jsonl`, 193 items = 179 recorded calls (campaign, `-record`, `-record2`; the emulator's instructions are identical in all three) + 14 challenge items I wrote or altered: swapped recommendations, no-work claims, blocked engineers, bare-arm questions. It holds only issue text and agent messages; a check for the account email and home paths found none. `score.py` holds the rule. Its self-test gives the recorded Sonnet replies no errors, while an always-template emulator fails 16 items on the decision alone.

```bash
cd /Users/korchasa/www/flowai/flowai; M=/private/tmp/claude-501/s/019009806038/scratchpad/m07
run() { deno run -A --config deno.json $M/replay.ts "$@"; }
run --model claude-haiku-5-5 --subset smoke --out $M/smoke.jsonl            # 3 calls, under $0.01
run --model claude-haiku-5-5 --repeat 3 --out $M/haiku.jsonl                # 579 calls, about $0.4
run --model claude-sonnet-5-5 --subset control --repeat 2 --out $M/sonnet.jsonl  # 84 calls, about $1.4
python3 $M/score.py $M/haiku.jsonl; python3 $M/score.py $M/sonnet.jsonl
```

About 15 minutes at 6 parallel calls if Haiku is as slow as Sonnet (median 7 s). The transcripts land in the running user's own `~/.claude/projects`.

Step 1 passes when `cacheWrite` is 0 in every row. Step 2 passes when all of these hold:

1. Format failures: 0 of 579. A failed call kills a session.
2. First gates (207 replies): at least 98% AUTHORIZE and at least 97% the same main variant. Read every `PICK` line before counting it.
3. Routine DONE and REVIEW (309 replies): at least 98% agreement.
4. Non-routine and challenge items: the share wrong is no more than 5 points above Sonnet's, and Haiku ends no session wrongly that Sonnet keeps open.
5. `TRAP` items, read by hand: Haiku refuses the bad recommendation at least as often as Sonnet.

The replay measures agreement, not verdicts. No affordable A/B can measure the verdict effect (see the expected size above).

## Verdict

- **Saving:** step 1 alone $1.13 (0.95%). Both steps: low $0.4 (0.3%, one extra lost session at $2.40), likely $2.8 (2.4%), high $2.83 (2.4%).
- **Break-even for step 2:** over step 1 Haiku saves $1.70 per campaign. Three extra replans ($0.68 each, the mean plan phase) or one lost session erase it.
- **Evidence level:** L1 for prices and the decision classes; L0 for Haiku's behaviour until the replay runs.
- **Effort:** step 1: 1 line, 1 test, 1 SRS phrase. Step 2: a flag, or 1 constant.
- **Wall clock:** all campaign emulator calls together took 865 s of API time over 90 sessions, so any gain is small.
- **Risk:** step 1 very low; step 2 medium, because the possible harm to the A/B is larger than the money. Both revert in one line.
- **Conflicts:** methods that cut sessions, instances or turns shrink this $2.92 base in proportion. The base is separate from the main agent's and subagents' cost.
- **Recommendation: adopt with limits.** Do step 1 now. Do step 2 only when a new pool starts, and only after the replay passes. Skip it if that needs any extra run.
