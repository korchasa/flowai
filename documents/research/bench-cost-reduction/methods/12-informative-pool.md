# 12. Informative pool

Stop paying three reps for instances that never separate the arms: give them one sentinel rep, escalate to three on a surprise, and keep full reps where there is headroom.

## Mechanism

- Cost item touched: whole sessions of both arms, every token class. It multiplies with per-session savings, it does not add to them.
- An instance that both arms always fail or always solve adds no signal to the A/B delta and no variance, only cost.
- October campaign ($118.61, 6 attempts per instance; compaction calls, est. $2.4-3.3, are not in the ledger):

| Class | Instances | Baseline | flowai | Share |
|---|---|---|---|---|
| dead 0/6: anyio-1134, smolvm-172, pygraphistry-1277, meltano-9929, pyinfra-1665, nicegui-5914 | 6 | $4.72 | $42.93 | 40.2% |
| saturated 6/6: schemathesis-3778, sqlglot-7457, virtualizarr-979 | 3 | $2.52 | $24.56 | 22.8% |
| informative: pygeoapi-2338, mempalace-1004, hermes-webui-1818, pdm-3759, pennylane-9298, schemathesis-3933 | 6 | $3.42 | $40.46 | 37.0% |

- So 63% of the money went to instances that contributed exactly 0 to the delta. That number is chosen on the outcome; the rest of this file is about how much of it survives.

## Design

- **Label** each pool instance from earlier cells with the SAME `(ide, model, effort, budget)`, both arms, at least 2 reps each: `dead` = 0 resolved and no session ended by the budget (exit 124); `saturated` = all resolved; else `informative`.
- The exit-124 clause moves nicegui-5914 to `informative`: all 3 October flowai sessions hit the budget, and it was solved once later in `-record2`. The clause was added after seeing that solve, so it is untested.
- **Allocate**: rep 1 runs the whole pool. Reps 2-3 run the informative instances plus every surprise (a dead one solved, a saturated one failed). An unsurprised sentinel counts as 0/3 or 3/3.
- **Report** the delta as the mean over all 15 instances of the per-instance rate difference. Pooling `resolved/measured` over uneven reps is wrong.
- **Never drop** an instance: "0 sessions" is rejected below.
- Changes, about 5 files and 150 lines with tests:
  - `scripts/benchmark/cell_select.ts`: `labelFromCells(baseline, flowai, reps)` and a `strata` map in the frozen pool file;
  - `scripts/benchmark.ts`, `pool2-run`: `--allocation full|sentinel`, default `full`. For rep > 1 it reads the rep 1 verdicts of the cell and builds the id list. Without code the same runs work today through repeated `--instance` (`filterToWanted`, `pool2_select.ts:80`);
  - `scripts/benchmark/cells.ts`: `writeHeader` overwrites `taskSet.ids` with the last rep's list, so a subset rep would misdescribe the cell. Keep the full pool there and store the scheduled ids per rep. `passRate` counts rows only, so an unscheduled instance would vanish silently; it must refuse or use the per-instance estimator;
  - `scripts/project-status.py:198-207` pools across reps and needs the same estimator.
- Cell key: unchanged. A session is identical whatever the allocation, so old cells stay comparable.
- Requirement change needed: FR-BENCH-SWE.POOL2 says selection uses baseline behaviour only. This is allocation inside a frozen pool, fixed before the campaign from older cells, but it reads flowai results, so the maintainer must accept that wording.

## Offline evidence

Scripts in `/private/tmp/claude-501/s/019009806038/scratchpad/m12/`: `table.py` (verdict matrix; run first, it caches sessions), `analyse.py` (classes, leave-one-rep-out, transfer), `design3.py` (exact design comparison; `nt` applies the exit-124 clause).

- **Leave one rep out** (label on 2 reps of both arms, test on the third; 3 splits for each of 3 A/B pairs):
  - "dead" broke in 11 of 112 held-out sessions (10%): Claude 2/40, codex 5/40 and 4/32. All 2 Claude breaks were flowai solves.
  - "saturated" broke in 0 of 18 (Claude only; codex had none).
  - Kept-only delta minus full delta, in solves of 15: Claude 0, -1, -1; codex 0, -1, 0 and -2, 0, 0. It never went up: dropping hides flowai gains.
  - The skipped classes held 62-72% of the held-out rep's cost, so the cost share itself is stable.
- **Labels from one rep** are worse: dead breaks 6/92 on Claude and 35/212 on codex, saturated breaks 6/48 on Claude; the Claude delta moved by up to 4 solves of 30.
- **Another framework tree, same model.** codex, labels from `a6ef462a6b49`, tested on `f8e33db899f4`: 1 of 5 dead instances woke (pygraphistry, 1 of 15 sessions); delta +9 kept vs +10 full. Reverse: 0 of 4 woke, +8 vs +8. Claude `-record`/`-record2` (two other trees, flowai arm only): meltano 0/6, nicegui 1/6, virtualizarr 6/6.
- **Another model: labels do NOT transfer.**
  - 5 of the 6 Claude-dead instances were solved by codex: anyio 5/6 and pyinfra 4/6 by codex flowai, meltano 2/3 by codex baseline, nicegui 2/6, pygraphistry 1/6. Only smolvm-172 is dead in all 15 attempts of these cells.
  - Dropping by Claude labels would cut the codex delta from +8 to +1 and from +10 to +2.
  - Dropping by codex labels (0/9: smolvm, mempalace, hermes, pennylane) would turn the Claude delta from 0 to -4 of 45.

Expected cost and error of the 15-instance delta (percentage points). Solve rates are drawn from beta posteriors fitted to the recorded counts; "wakes 2" sets two dead instances to 0.6 in the flowai arm. Labels without the exit-124 clause:

| Design (informative / other reps) | Cost | RMSE, same tree | RMSE, wakes 2 | Bias, wakes 2 |
|---|---|---|---|---|
| full 3/3 | $118.6 | 5.9 | 6.4 | 0 |
| uniform 2/2 | $79.1 | 7.2 | 7.8 | 0 |
| plain sentinel 3/1 | $68.8 | 7.8 | 8.9 | 0 |
| **sentinel with escalation 3/1->3** | **$72.2-77.3** | **5.9** | **7.2** | **-1.8** |
| drop 3/0 | $43.9 | 5.8 | 9.2 | -7.2 |

- With the exit-124 clause the escalating design costs $74.9 at RMSE 5.9: saving $43.7 (37%). With the weaker codex prior and no clause it costs $77.5 at RMSE 7.8 against 7.6 for the full design.
- **Refuted part:** a plain sentinel is no better per dollar than cutting every instance to 2 reps. The gain comes from the escalation rule, which borrows the older cells as evidence, so it is only as good as the labels.

## Effect on the measurement

- Accuracy, replayed exactly over the choice of sentinel rep, in solves of 45: codex `a6`->`f8` +9.33 (sd 0.47) against +10 full; `f8`->`a6` +8.00 against +8.
- With labels from the WRONG model it degrades but does not collapse: codex +8.00 (sd 2.45) against +10; Claude -0.67 (sd 0.82) against 0, and the saving falls to $24.2 (20%).
- Selection bias: labels from both arms hide wake-ups, so the delta shrinks toward 0 (-1 to -2 points in the simulations with a real gain). A framework that breaks saturated instances looks better than it is by about the same amount.
- Baseline-only selection is worse. The house floor (drop where baseline solves 2+ of 3) removes pygeoapi and schemathesis-3933, where flowai loses, and turns 0/45 into +4/30.
- Regression to the mean of the baseline rate is not visible: 6.7% on selection reps vs 6.7% held out (Claude), 9.1% vs 11.4% (codex). Few solves, so this is weak evidence. Do not reuse the labelling reps as the comparison arm.
- Blinded: improvements that lift a dead instance to a low rate. At p = 0.3 one sentinel misses it 70% of the time. Partial credit does not help: F2P counts on dead instances barely move between arms.
- Scope: effective evidence comes from about 6 instances, so the result says little about other tasks. Extra reps do not fix that; new instances do.

## Live probe

- Question: do the October labels hold for today's framework tree? One flowai rep of the 8 labelled instances:

```
deno task benchmark pool2-run --arm flowai --pool scripts/benchmark/pools/codex-terra-medium.json --rep 1 \
  --out scripts/benchmark/runs/probe-12-sentinel \
  --instance agronholm__anyio-1134 --instance celestoai__smolvm-172 --instance graphistry__pygraphistry-1277 \
  --instance meltano__meltano-9929 --instance pyinfra-dev__pyinfra-1665 --instance schemathesis__schemathesis-3778 \
  --instance tobymao__sqlglot-7457 --instance zarr-developers__virtualizarr-979
```

- 8 sessions, about $21 at October prices; ceiling 80 min of agent time at concurrency 4 (40-min budget x 2 waves), plus grading.
- Pass: at most 1 surprise. Fail: 3 or more, labels expire with the framework. 2 is inconclusive.
- Power is low: with a true surprise rate of 25% it still passes 37% of the time.
- Cheapest smoke: anyio, pyinfra, sqlglot only, 3 sessions, about $5; any surprise there is a warning, no surprise proves little.

## Verdict

- Saving on a full campaign: low $24 (20%, bad labels), likely $44 (37%), high $50 (42%, no surprise). First campaign on a new pool or model: $0, there are no labels.
- flowai arm only, the usual framework-vs-framework case: $108.0 -> about $68.5 (37%).
- Evidence: L1 for cost shares, label breakage and replays; the RMSE table is a model fitted to 15 instances.
- Effort: about 5 files, 150 lines, one requirement clause. By hand through `--instance`: no code, but fix the header and the estimator before quoting a rate.
- Wall clock: labelled instances took 679 of 1144 session-minutes, so roughly a third less.
- Main risk: a stale or foreign label hides the very gain the benchmark looks for. anyio-1134 and pyinfra-1665 are dead on Claude yet solved by codex with flowai, so they are improvement targets, not waste.
- Reversibility: full. Missing reps can be added later to the same cell.
- Conflicts: competes with any method that cuts reps or stops early (count one of them); multiplies with per-session savings. The planned new pool resets the labels.
- Recommendation: **adopt with limits** - escalating sentinels only, labels per `(ide, model, effort, budget)`, relabel after each campaign, full 3 reps for a headline claim. **Reject** dropping instances outright.
