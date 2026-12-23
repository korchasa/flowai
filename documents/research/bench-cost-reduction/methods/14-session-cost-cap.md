# 14. Session cost cap

Stop an agent session when it crosses a dollar, call or time limit, or when an early signal predicts failure.

## Mechanism

- Cost item touched: the late part of flowai sessions (implement and review calls, their cache reads and writes, plus the subagent and emulator calls inside them). In the recorded campaign the baseline arm cannot be touched: its dearest session cost $0.81 and its longest took 8.9 min.
- Hope behind it: failing sessions run long, so a cap would mostly hit failures.
- What the data says: they do not. Median flowai cost is $2.28 for resolved and $2.36 for unresolved sessions. Final cost separates the two with AUC 0.46 (0.5 = coin toss).
- Unresolved sessions of both arms took $73.12 of $118.61. That money is real, but nothing seen inside a session identifies it in advance.

## Design

Two separate switches. Only the second is recommended.

**A. Hard cap (developed, not recommended).**

- `scripts/benchmark.ts`, `pool2-run`: new `--max-session-usd <n>`, default off; `RunOptions.maxSessionUsd` in `scripts/benchmark/run.ts` (through `runArmBatch` in `pool2_measure.ts`).
- `runArm` passes it to `AcpAgent`, which forwards `acpSessionMeta: { claudeCode: { options: { maxBudgetUsd: n } } }` to `openSession`.
- Every link was checked in code, none live:
  - `@korchasa/ai-ide-cli` 3.0.3 sends `acpSessionMeta` verbatim as `_meta` on `session/new`;
  - bridge 0.81.0 spreads `_meta.claudeCode.options` into the SDK options (`dist/acp-agent.js:5988`, `:6099`);
  - the SDK defines `maxBudgetUsd` (`sdk.d.ts:1866-1870`), result subtype `error_max_budget_usd`;
  - the bridge turns that result into a `budget_exhausted` session failure (`acp-agent.js:3802`). By reading `AcpAgent.run`, that ends the session with code 1 and `runArm` still captures the diff.
- The budget covers the agent's query. The human emulator is a separate bridge and stays outside it.
- Cell key: must gain `maxSessionUsd` with its own `cellId` segment, omitted when unset, so old cells keep their names. Every capped run starts a new cell. A time cap needs no code: `--step-timeout` exists and is already in the key.

**B. Shadow snapshots (recommended as an instrument, saves nothing itself).**

- In `runArm`, while the session runs, poll the transcripts under `<benchHome>/.claude/projects` every 15 s, sum cost with `parseClaudeTranscript`-style last-line-per-id counting, and at $1.5 / 2 / 2.5 / 3 / 3.5 write `<instance>.shadow-<usd>.patch`. The session is never stopped.
- Take the diff through a temporary `GIT_INDEX_FILE`. `captureDiff` runs `git add -A`, which would change what the running agent sees in `git status`.
- Cell key: unchanged, because the agent sees no difference. Grading the snapshots needs Docker and no LLM.

## Offline evidence

Scripts: `/private/tmp/claude-501/s/019009806038/scratchpad/m14/`; run `replay.py`, `tfinal.py`, `caps.py`, `predict.py`, `extra.py` in that order with `python3`. Totals reproduce the ledger ($118.61).

**When the final patch existed.** "Code" means patched files that are neither tests nor docs. Most edits went through Bash, so exact replay of Edit/Write works for only 27 of 114 sessions. For the rest the estimate is the moment by which every added line of the final code patch had been written. On the 27 exact sessions it is off by 0 to 35 s, always early. It cannot see a later deletion, so tail figures are upper estimates. The lower bound counts only money after the last write command that names a patched file.

- flowai: $27.50 of $107.96 (25%) is spent after the final code exists; lower bound $8.21 (8%). By phase: review $14.88, implement $9.70, subagents $2.21, emulator $0.71.
- baseline: $3.01 of $10.65 (28%); lower bound $1.90 (18%).
- The share is the same for resolved (25%) and unresolved (26%) flowai sessions.
- In 10 of 43 flowai sessions with a code patch, the final code was written during review, so "stop at review" is not free either.

**Dollar, call and time caps, flowai arm (45 sessions, 17 resolved).** "Cut early" = resolved sessions whose final code did not exist yet at the cap.

| Cap | Sessions stopped | Saved | Resolved, code already final | Resolved, cut early |
|---|---|---|---|---|
| $1.5 | 36 | $40.83 | 8 | 8 |
| $2 | 26 | $25.52 | 4 | 6 |
| $2.5 | 18 | $14.54 | 2 | 4 |
| $3 | 12 | $7.02 | 2 | 2 |
| $3.5 | 6 | $2.44 | 1 | 1 |
| $4 | 1 | $0.46 | 0 | 1 |
| 75 calls | 16 | $11.88 | 3 | 4 |
| 100 calls | 6 | $2.84 | 1 | 1 |
| 25 min | 14 | $7.37 | 6 | 1 |
| 30 min | 10 | $3.48 | 4 | 1 |
| 35 min | 9 | $1.57 | 5 | 0 |

- The dearest session of the campaign ($4.50, schemathesis-3778) is a resolved one. Any dollar cap that saves money cuts it.
- Baseline sessions stopped by any dollar cap of $1 or more: 0 of 45.
- The time cap looks gentler, but it measures the host: the 10 sessions that hit 40 min include ones that cost about $1. Expect it to shift with concurrency and machine load.

**Early predictors, leave one instance out.** Logistic model on spend, calls, minutes, output, subagent calls, edits, test runs, at four checkpoints (end of plan, $1, $1.5, $2), on 45 and 69 flowai sessions.

- Held-out AUC 0.10-0.29. Pooled leave-one-group-out AUC is biased below 0.5 when outcomes cluster by instance, so it was compared with shuffled labels: at end of plan the observed 0.13 sits at the bottom of the null range (median 0.39, 5-95% 0.14-0.62). No evidence of skill.
- A threshold set to stop no resolved training session still stopped resolved held-out ones at every checkpoint (4 of 4 stopped at end of plan, 8 of 11 at $1, on 45 sessions).
- Plain dollar cap under the same protocol, 45 sessions: stops 1 session, saves $0.81-$1.00, and that session is a resolved one. No predictor beats it, and it is not usable itself.
- "No code write for the last $X" rule, threshold learned the same way (about $0.82): stops 8, saves $13.40, cuts 1 resolved session early and 5 unresolved ones before their final code. At a fixed $1 it stops 3, saves $6.11, cuts 0 resolved, but that value was picked after seeing the data and rests on 3 sessions.
- The only strong signal is outside the session: the baseline's record on the same instance (AUC 0.84). That is pool selection, a different method.

## Effect on the measurement

- **Accuracy.** If every resolved session cut early counts as lost, the A/B delta moves from 0.0 pp to -2.2 ($3.5), -4.4 ($3), -8.9 ($2.5), -13.3 ($2), -17.8 pp ($1.5). This is the worst case: the partial patch might already pass, which only grading can tell. At $2.5, 13 to 17 of 17 resolved verdicts survive.
- **Bias.** The error is one-sided. It lowers flowai only, and it punishes a framework version for spending more, so a version comparison would mix cost with capability. This repeats the 20-minute budget (`documents/benchmarks/retired-approaches.md`, item 11). It does not shrink with more reps.
- **Stability.** Cost varies by $0.51 (SD) between reps of one instance, so sessions near the cap fall on either side by chance. On the two runs of the same framework tree (6 of 12 resolved each), a $2 cap stops 6 and 9 of 12 and leaves 5 and 3 resolved: it creates a difference where there is none.
- **Corrupt patches.** In 41 of 43 flowai sessions write commands still name the patched files after the code was final (in 26 of them a `git stash`, `git restore`, `git checkout --` or `git apply -R` is among them, the usual way to see a test fail without the fix). A cap landing in such a window would grade the reverted tree.
- **Blinds.** Late review effects, both repairs and breakages. Unresolved sessions cut early (8 at $2.5) are also unknown: they might have ended differently.

## Live probe

Piggyback design B on the next campaign: 0 extra sessions, $0 extra LLM cost, Docker time only. If none is planned, the smallest useful run is the 3 instances whose resolved sessions a $2.5 cap cut early (after B is implemented):

`deno task benchmark pool2-run --arm flowai --pool scripts/benchmark/pools/codex-terra-medium.json --rep 1 --instance schemathesis__schemathesis-3778 --instance zarr-developers__virtualizarr-979 --instance nesquena__hermes-webui-1818 --out scripts/benchmark/runs/shadow-cap`

- Repeat with `--rep 2` and `--rep 3`: 9 sessions, about $27 (the same 9 recorded sessions cost $27.40), roughly 2 h, because each rep lasts as long as its slowest session.
- Grade every snapshot through `runRebenchEvaluation` (`rebench.ts`); the `verify` subcommand uses the stock harness, which cannot grade these repos.
- Fixed threshold: a cap level passes only if at least 6 finally resolved sessions cross it and 0 of them is unresolved at the snapshot. Even 0 of 6 leaves up to 39% loss possible (95%), so a pass only earns a larger check. One loss confirms the rejection.
- It costs more than a $2.5 cap would save per campaign, so run it only as the piggyback.

## Verdict

- **Saving as recommended:** $0 (0%). Low / likely / high if forced on: $0.46 (0.4%, $4 cap) / $2.44 (2.1%, $3.5 cap) / $14.54 (12.3%, $2.5 cap). Each of the three cuts at least one resolved session early. The unreachable ceiling, stopping exactly at the final code, is $30.51 (25.7%).
- **Evidence level:** L1 for savings and for sessions cut early; L0 for the verdict of a cut session and for the native budget switch.
- **Effort:** A about 40 lines in 5 files plus tests; B about 60 lines in `run.ts` plus a grading step.
- **Wall clock:** a $2.5 cap removes about 118 session-minutes, about 30 min at concurrency 4.
- **Risk:** high, a systematic bias against flowai. **Reversibility:** full; capped runs live in their own cells.
- **Conflicts:** overlaps with any method that drops or shortens review ($7.94 of the $14.54 at $2.5 is review spend) and with anything that makes sessions cheaper, because a fixed dollar cap then stops fewer of them. Do not add the savings.
- **Recommendation: reject** as a saving method, in dollars, calls, time or by prediction. Add the shadow snapshots to the next campaign if the question must be closed. A breaker far above the observed maximum (for example $10) is harmless insurance against a runaway session, but it saved nothing in 114 recorded sessions; a session it stops should be rerun or reported, not scored as a miss.
