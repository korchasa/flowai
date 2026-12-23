# 06. Haiku 5.5 for the flowai arm's subagents

Run the subagents that the flowai arm dispatches on `claude-haiku-5-5`, while the main agent stays on `claude-sonnet-5-5`.

## Mechanism

- Cost item: subagent calls only, $11.09 of the $118.61 campaign (9.3%). The baseline arm dispatched no subagents, so its cost does not move.
- Haiku 5.5 costs 1/20 of Sonnet 5.5 for input, 5m cache writes and output, and 1/10 for cache reads. Above a 100k-token prompt it costs five times more ([pricing](https://platform.claude.com/docs/en/about-claude/pricing), read 2026-12-23).
- Main agent, human emulator and thinking budget stay as they are.

What ran in the 45 flowai sessions (no Explore or other built-in explorer ran):

- `surface-scout`: 46 runs, 329 calls, $6.15. Plan phase. Frontmatter tier `fast`, rendered as Sonnet at medium effort.
- `console-expert`: 42 runs in 32 sessions, 117 calls, $2.44. Review phase: hygiene scans and test-suite runs. Tier `cheap`, rendered as Sonnet at low effort.
- `plan-critic`: 15 runs in 15 sessions, 85 calls, $2.50. After the plan is drafted. Tier `inherit`.

## Design

**The variable `CLAUDE_CODE_SUBAGENT_MODEL` is not enough alone.** It ranks below the `model` field of an agent definition ([sub-agents](https://code.claude.com/docs/en/sub-agents#choose-a-model)). The harness renders `fast` and `cheap` as `model: sonnet` and drops the field for `inherit` (`transformAgent`, `scripts/acceptance-tests/lib/cli-internals.ts`). By that order the variable alone would move only `plan-critic`, the reasoning-heavy agent.

Benchmark-only switch:

- `scripts/benchmark/run.ts`: add `subagentModel?: string` to `RunOptions`; when set, `benchAgentEnv` adds `CLAUDE_CODE_SUBAGENT_MODEL=<full id>` and `CLAUDE_CODE_SUBAGENT_MODEL_FORCE=1`. The force flag needs Claude Code 2.1.257; the string and its use are present in the pinned 2.1.280 binary.
- `scripts/benchmark.ts`: `--subagent-model <id>`, default unset.
- `scripts/benchmark/cells.ts`: add the value to `CellKey` and `cellId`, omitted when unset so that recorded directories keep their names. **Any use starts a new flowai cell**; the baseline cell stays valid if the bridge version stays.
- Pass the full id, never the alias. `haiku` means Haiku 4.5 until Claude Code 2.1.293 ([alias history](https://code.claude.com/docs/en/model-config)), and the pinned bridge 0.81.0 bundles 2.1.280. Haiku 4.5 costs ten times more than Haiku 5.5: about $6.1 for the same tokens, so the saving halves to about $4.9.
- Unverified: whether the server accepts `claude-haiku-5-5` from client 2.1.280. The repo has met this limit before: bridge 0.68.0 died on `claude-opus-5-5` with "version 2.1.280 or newer is required" (`scripts/acceptance-tests/lib/acp/registry.ts`). If it refuses, the bridge must move up (npm latest 0.119.2 depends on SDK 0.3.355), and that changes the harness of **both** arms. `cellId` has no bridge segment, so both arms would need separate cells by hand.

Product switch (the honest form): map the `cheap` tier to Haiku for users too, in `scripts/build-plugins.ts` and `cli-internals.ts`. Trap: both files sit outside `framework/`, whose tree is what the cell key records, so old and new results would share one cell. The key needs the tier map too.

## Offline evidence

Scripts in `/private/tmp/claude-501/s/019009806038/scratchpad/m06/`: `price.py`, `rel.py`, `rogue.py`, `more.py`, `lat.py`; run with `python3 <name>`.

Repricing with recorded tokens and turns: $11.09 becomes $0.62.

- Scout $6.15 to $0.35, console $2.44 to $0.13, critic $2.50 to $0.14.
- The 100k threshold is never reached: the largest prompt is 57.4k tokens, the median agent peaks at 27k.
- More turns (same growth and output per turn): 1.5x gives $0.86, 2x $1.14, 3x $2.11 (48 calls above 100k), 5x $6.75 (417 calls above 100k).
- Reports stay in the main agent's context. They hold about 150k tokens (estimated at 3 characters per token) and cost about $1.31 there at Sonnet prices. Reports twice as long would add that much again.
- One main-agent call averages $0.037 ($94.47 / 2525). The whole saving is gone if the main agent makes about 280 extra calls, 2.7 per subagent.

How much the main agent relied on the output:

- **Scout, high.** An `Affected Surface` section follows all 46 runs. 14 of the 73 source files in the final patches (19%), in 9 of 45 sessions, were first named to the main agent by the scout. This is an upper bound: the main agent might have found them later.
- **Critic, high.** The 15 reports carry 46 `BLOCKING` marks (string count); the main agent edited the task file after every report.
- **Console, partial.** The main agent also ran `pytest` itself after 39 of 42 runs; that does not show it repeated the same check.

**The scout is not read-only in practice.** In 10 of 46 runs it edited project files through Bash, although `Write` and `Edit` are disallowed; an 11th wrote a plan file. The pattern in the data is the dispatch text: 14 scouts received the operator's wording "Resolve the following GitHub issue by editing the source", and 10 of them (9 edits, 1 plan file) left their role, against 1 of the other 32. The main agent noticed all 10 edits and set out to undo them, often saving the diff for reference. So the scout's model can put a draft solution in front of the main agent.

## Effect on the measurement

- **Construct: this changes the product, not the instrument.** flowai is its main agent plus these subagents. With the benchmark-only switch the arm measures a configuration that no user installs, and the result cannot be carried over to the shipped one.
- **Accuracy: not measurable offline.** No recorded session has Haiku subagents, so verdict agreement cannot be resampled. Any agreement figure would be invented.
- **Bias: one-sided, direction unknown.** Only flowai changes. Missed surface or weak objections would lower it; fewer unwanted edits could raise it. The A/B delta absorbs either.
- **Stability.** The spread across the 3 reps of each instance gives the flowai resolve rate a standard error of 0.050 over 45 sessions. Two such runs separate only a shift of about 0.20 (9 of 45 tasks) at 80% power. Instances at 0/3 or 3/3 enter with zero variance, so the true noise is likely larger. A moderate loss from Haiku would pass unseen.
- **Version comparisons.** Both versions would run on Haiku subagents, so the comparison is internally fair, but edits to scout, critic or console prompts would be tuned for the wrong model.
- **Blinds:** the quality of the shipped `surface-scout`, `plan-critic` and `console-expert`.

## Live probe

Needs the switch above. Run the first instance alone, then the other three only if its transcripts show Haiku 5.5:

`deno task benchmark pool2-run --arm flowai --rep 1 --concurrency 4 --subagent-model claude-haiku-5-5 --instance geopython__pygeoapi-2338 --instance meltano__meltano-9929 --instance zarr-developers__virtualizarr-979 --instance zauberzeug__nicegui-5914 --out <scratch>/m06 --cells <scratch>/m06-cells --no-grade`

- 4 sessions, about $9 at the recorded $2.2-2.4 each, up to 80 minutes (two 40-minute session caps in sequence).
- Reference for the call count: the 12 October sessions of the same 4 instances. The `-record` and `-record2` runs differ from each other in the implement skill, so they serve only as a loose upper bound.
- Pass, all required: every subagent call has model `claude-haiku-5-5`; subagent cost at most $0.06 per session (recorded mean $0.25); every scout returns a `## Surface` section and edits no project file; main-agent calls per session within the range of the reference sessions.
- It confirms mechanism and price only. Checking verdicts needs a full flowai arm (45 sessions, about $98), roughly ten times what one campaign saves, and still detects only a 9-task shift.

## Verdict

- **Saving:** low $3.8 (3.2%), likely $9.5 (8.0%), high $10.5 (8.8%). High: recorded tokens. Likely: 1.5-2x turns and somewhat longer reports. Low: 3x turns, reports twice as long, one extra main-agent call per subagent.
- **Base:** percentages use the $118.61 of recorded usage. Unrecorded compaction calls add an estimated $2.4-3.3, which lowers them by about 0.2 points.
- **`console-expert` alone:** at most $2.31 (1.9%).
- **Evidence level:** L1 for price; L0 for turn count, main-agent reaction and verdicts.
- **Effort:** benchmark-only switch, 3 files plus tests, about 40 lines (estimate).
- **Wall-clock:** subagents block for 86 minutes in total, 8.2% of session time; that is the ceiling. Part of it is test-suite runtime, which no model shortens.
- **Risk:** high for validity, low for operation. **Reversibility:** full; drop the flag, the new cell stays separate.
- **Conflicts:** counts only the $11.09 subagent base. Any method that drops flowai sessions, phases or subagents shrinks it proportionally. Batch or cache changes to subagent calls overlap.
- **Recommendation: reject as a benchmark saving.** It buys about 8% by replacing part of what is measured, and the check costs more than it saves. Consider Haiku for the `cheap` tier as a product change, shipped to users and measured as a new framework version; the benchmark then gets cheaper as a side effect.
