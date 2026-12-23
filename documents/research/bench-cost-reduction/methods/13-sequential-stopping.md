# 13. Sequential stopping

Look at the verdicts after each flowai rep, stop when flowai shows no lead after rep 1, and otherwise decide after rep 2 with a stronger test instead of running rep 3.

## Mechanism

- Cost item: the number of flowai sessions (45 sessions, $107.96 of $118.61). The price of one session and the baseline arm ($10.65) do not change.
- The third rep buys no power: with 15 instances the uncertainty comes from the difference between instances, not between reps. Two agreeing reps already predict the third in 153 of 177 recorded orderings (86%).
- The first rep is enough to drop most campaigns that would end in "no difference shown".

## Design

**Rule, fixed before the flowai arm starts.** The baseline cell (3 reps) is complete first; it is reused between framework versions.

1. Run flowai rep 1 on all 15 instances. `lead` = solves in rep 1 minus the mean solves per baseline rep.
2. `lead <= 1`: stop, verdict "no improvement shown".
3. Otherwise run rep 2 on all 15 and stop there. Verdict "better" or "worse" when the exact two-sided sign-flip test over the 15 per-instance rate differences gives p <= 0.05, else "no difference shown".

- **No success stop after rep 1.** A Lan-DeMets/O'Brien-Fleming style boundary (p <= 0.0002, 0.012, 0.046) was tested: it saved under 1 session of 45 and cost 3 points of power.
- **No alpha is spent at the look:** it can only end the run without a claim, so it cannot raise the false "better" rate.
- **Test change:** the reports use the sign test on instance wins. The sign-flip test uses the size of each difference and costs nothing.
- **Regression check (new version against old):** use the symmetric rule, stop after rep 1 only when `|lead| <= 1`. The one-sided rule can never report "worse" after an early stop.
- **Rejected variant: rep 3 only for instances whose first two reps disagree.** It runs almost never, because after rep 2 those sessions can rarely change the verdict, and it has slightly less power than stopping at 2 reps. It also breaks records: `pool2-run --instance` rewrites `taskSet` in `cell.json` to the subset (`scripts/benchmark.ts`, `writeCellHeader`), and `scripts/project-status.py` would average the unstable instances as if they were the pool.

**Change.** `pool2-run` already runs and grades one rep per call, so no harness change is needed. Add `scripts/benchmark/stop_rule.ts` with a test and a `stop-rule` subcommand, and name the rule in `improve-primitive-from-benchmark/references/commands.md`. A working prototype is `m13/stop_rule.py <baseline cell> <flowai cell>`: it prints CONTINUE or STOP and refuses missing rows, pending rows and different task sets.

**Cell key:** unchanged. Old cells stay comparable; a stopped cell holds 1 or 2 full reps.

## Offline evidence

Scripts in `/private/tmp/claude-501/s/019009806038/scratchpad/m13/`, run with `.venv-rebench/bin/python -B`: `fit.py`, `sim.py 10000`, `final.py` (stopped by me part-way because the host was overloaded; finished as `rest.py <part> 3000`), `recorded.py 1500`, `s2.py 3000`. Simulation error is at most 0.5 points at 10,000 runs and 0.9 at 3,000.

**Recorded cells, reps put in random order** (Claude: real session costs; codex: Claude prices on codex verdicts):

| Pair (full-design totals, sign test p) | Sessions | Flowai $ | Stop after rep 1 | Same verdict as full |
| --- | --- | --- | --- | --- |
| Claude baseline/flowai 17-17, p=1.00 | 18.2 | 43.7 | 79% | 100% |
| Codex baseline/flowai a6ef 5-13, p=0.34 | 29.5 | 70.8 | 3% | 100% |
| Codex baseline/flowai f8e3 5-15, p=0.11 | 29.7 | 71.2 | 2% | 89% |
| Codex flowai a6ef/f8e3 13-15, p=0.63 | 20.5 | 49.2 | 64% | 99% |

- **In the order they really ran, all three flowai cells continue to rep 2 and stop there.** October would have cost $72.39 instead of $107.96: **$35.56 saved, 30% of the campaign**. Leads after rep 1: +1.33, +2.33, +1.33.
- A threshold of 2 would have stopped October after rep 1 and saved $73.01. I did not choose it, because picking it after seeing that would be fitting. In the model it loses at most 0.4 points of power, so it is a fair choice for a later campaign if fixed in advance. The threshold of 1 was also set with the recorded results in view.
- **The 100% rows are weak evidence.** The full design never reached p <= 0.05 on any pair, so a rule that always says "not shown" and runs nothing would agree too. Power is the real test.

**Beta-binomial model** (pooled Claude cells: a=0.195, b=0.307; 80% of instances share one solve rate in both arms, 95% interval 20-100%; a real effect lifts random instances). Chance of the verdict "better":

| True effect | 3 reps, sign test (now) | 3 reps, sign-flip | This rule | Its sessions / flowai $ |
| --- | --- | --- | --- | --- |
| none | 0.6% | 0.6-0.8% | 1.1% | 18.5 / 44 |
| +10 points | 5% | 7-8% | 8-9% | 23.5 / 56 |
| +20 points | 18% | 26% | 27-28% | 27.4 / 66 |
| +30 points | 44% | 57% | 57% | 29.3 / 70 |

## Effect on the measurement

- **The present design is weak.** It misses a true +20-point gain in 4 campaigns of 5 and a +30-point gain in more than half. Its real false-positive rate is 1-2.5% in total, below the nominal 5%, because 15 instances give few possible p values.
- **Accuracy:** same verdict as the full design on the same data in 90-99% of simulated campaigns, and the opposite one in under 0.1%. Disagreements are borderline p values.
- **Type I error:** total at most 4.3% ("better" at most 2.1%) for the 2-rep test without the look, over 6 null models including two stress cases (`p~U(0,1)`, `p~Beta(0.3,2.7)`).
- **Stability:** a repeat of the full design agrees with itself in 77% of cases on the codex f8e3 rates; this rule agrees with an independent full run in 75%. On the other pairs it is 95-100% against 96-100%.
- **Bias:** the solve-rate difference comes out 0.4-1.2 points too low on average, because low first reps are never corrected. After a stop at rep 1, publish the verdict and not the size of the effect.
- **Blinds:** harm (one-sided rule), per-instance stability (0 to 3 of 3), and failures that show up only in later reps, which matters for the improvement loop.
- **Drift:** early reps decide. October flowai reps scored 7, 6, 4; the rule never sees the third.
- **Reps are the wrong place to spend.** The same 45 flowai sessions detect +20 points with 27% power as 15 instances x 3 reps, 48% as 22 x 2, and 70% as 45 x 1. With 3 reps, 80% power needs about 45 instances for +20 points and about 25 for +30. This needs a larger pool, which has a one-time gating and baseline cost.
- **Model limits:** with codex solve rates the +20-point power is 23% against 15% for the present test; effects that lift few instances strongly are assumed; the comparator is assumed to have 3 reps. `-record`/`-record2` were not used.

## Live probe

- The rule only reads verdicts, so no extra session is needed. Run it in shadow on the next full campaign: after each rep of `deno task benchmark pool2-run --arm flowai --rep <n> --pool <pool> --out <dir>` run `stop_rule.py <baseline cell> <flowai cell>`, write the answer down, and still run all 3 reps.
- Extra cost $0 and under a minute. The campaign itself: 45 flowai sessions, about $108 and 5.5 h.
- **Pass:** the shadow verdict equals the 3-rep sign-flip verdict and at least 15 sessions would have been skipped. **Fail:** the opposite verdict. One campaign can catch a mechanical error; it cannot confirm the error rates.

## Verdict

- **Saving:** low $33 (28%), likely $42 (36%), high $73 (62%). Low: an arm with a visible lead, some orderings dearer. Likely: model value at a true +20 points, since the next pool is selected for headroom. High: stop after rep 1. For a repeat of October with reps in random order the mean is $64 (54%).
- **Overlap:** acts on the session count, so it multiplies with per-session methods: saving = share of sessions skipped x the already reduced session price. Do not add it to other methods that cut reps or instances.
- **Evidence level:** L1 for cost and recorded verdicts; power and type I error come from a model fitted to 15 instances.
- **Effort:** about 80 lines in 2 new files plus a subcommand and a paragraph of docs. No existing cell changes.
- **Wall clock:** October reps took 99, 111 and 120 min; stopping after rep 2 saves 2 h, after rep 1 almost 4 h.
- **Risk:** the threshold is changed after rep 1 is seen, or "no improvement shown" is read as "flowai does not help". Write the rule into the report before the arm starts.
- **Reversibility:** full; the missing reps can be run later into the same cell while the framework tree is unchanged, but then the pre-set verdict stands and the added reps are exploratory.
- **Conflicts:** failure harvesting wants more sessions; rep-cutting methods overlap.
- **Recommendation: adopt with limits.** Use it for the A/B verdict, symmetric for regression checks, together with the sign-flip test. Spend part of the saving on more instances, because no stopping rule repairs a 15-instance pool.
