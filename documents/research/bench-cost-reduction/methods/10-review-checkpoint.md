# 10. Review checkpoint

Snapshot the diff when the human emulator orders `/review`, take the verdict from that snapshot, and run the review turn only on a sample of sessions.

## Mechanism

- Cost item touched: the review turn of the flowai arm, with the subagents it starts. The baseline arm has no such turn.
- The verdict comes from hidden tests on the production diff. Test files are stripped before grading (`stripTestHunks`, `scripts/benchmark/patch.ts`). A review that changes no production code therefore cannot change the verdict.
- What it cost in the recorded campaign, recomputed from transcripts:
  - main agent $20.01 over 491 calls (1h cache writes $8.21, cache reads $6.11, output $5.69);
  - 42 subagents started inside review: $2.44;
  - total **$22.45 = 18.9% of $118.61**, 20.8% of the flowai arm. Per reviewed session: median $0.54, range $0.19-0.97.
- Not saved: the emulator call that decides to order the review. It could also answer a question or authorize work, so it has to run.

## Design

**A. Snapshot (always on, saves nothing by itself).**

- `scripts/benchmark/human_emulator.ts`, `FlowaiOperator`: optional async callback `onReview`, awaited in `case "review"` before `reviewTurn` is returned.
- `scripts/benchmark/run.ts`, `runArm`: the callback writes `<instance>.pre-review.patch`.
- Do not reuse `captureDiff` as it is. It runs `git add -A` on the sandbox, after which the agent's own unstaged `git diff` in review prints nothing. Snapshot through a copy of the index in `GIT_INDEX_FILE`.
- Grade both patches: no LLM cost, one extra Docker run per session whose two production diffs differ.
- Cell key: unchanged. The agent sees the same turns.

**B. Stop before review (the saving).**

- `scripts/benchmark.ts`, `pool2-run`: new `--review-share <0..1>`, default `1` (today's behaviour). `RunOptions.reviewShare` goes through `runArmBatch` in `pool2_measure.ts`.
- In sessions not sampled, `case "review"` returns `null`. `AcpAgent.run` ends the session on `null`, as the existing `done` decision already does.
- Pick the sample by a hash of instance id and rep, so a resume makes the same choice.
- Cell key: a new cell is required. `promptHashFor` (`scripts/benchmark/cells.ts`) hashes the text of `reviewTurn`; add the share to `promptTemplateFor` when it is below 1, so old cells keep their names. Add the share to `RepCampaign` too, or a resume would mix both kinds in one directory.
- The verdict of such a cell is the pre-review one for every session, sampled or not. Old cells carry post-review verdicts; the evidence below says how far the two agree.

## Offline evidence

Scripts, inputs and rebuilt files: `/private/tmp/claude-501/s/019009806038/scratchpad/m10/`.

- `python3 cost.py`: the cost above. `scan.py`, `dump.py`: phases and every tool call of the review turns.
- `mut.py`, `prod.py`, `wide.py`: commands in review that write files. `hashes.py`: git blob ids the agent printed, compared with those of the final patch.
- `recon.py`, `pack.py`: pre-review files and patches. No hidden test was executed.

**How often review changed production code (45 flowai sessions).**

- 5 sessions never reached review: the 40-minute budget ended first.
- 29 reviewed sessions kept their production code. In 20 of them every code file has the same blob id at review and in the final patch. In the other 9 no command in the review writes to production code; that proof is weaker.
- So **34 of 45 sessions have the same verdict with or without review**. Their reviews cost $15.06.
- 11 of 40 reviews (28%, 95% interval 15-44%) ended with different production code. They cost $7.39.

**The 11 changed sessions.** All were rebuilt. For the first ten, every post-review file matches the recorded blob id; for the last, the pre-review file matches the id printed at the start of review. In smolvm-172 rep 1, review edits to shell help text were not undone. Verdicts below come from reading the upstream fix and its tests.

| Session | Recorded | What review changed | Verdict without review |
|---|---|---|---|
| anyio-1134 rep 3 | fail | loader fallback; hits the same path in the test | same |
| smolvm-172 rep 1 | fail | shell version check, help text, flag conflict check | same |
| smolvm-172 rep 3 | fail | `doctor.py` only; tests are in cli and setup | same |
| pygraphistry-1277 rep 1 | fail | more query stages accepted; the tested issue number is wrong either way | same |
| pdm-3759 rep 1 | pass | the `run` branch; the test uses `install` | same |
| hermes-webui-1818 rep 1 | pass | generic provider `custom`; the test uses a named one | same |
| hermes-webui-1818 rep 2 | fail | spaces in provider names; the tested name has none | same |
| schemathesis-3778 rep 2 | pass | fuzzing mutations; the test runs the coverage phase | same |
| virtualizarr-979 reps 2, 3 | pass | writing of variables loaded into memory; the tests' shared dataset loads none | same |
| schemathesis-3933 rep 3 | fail | **deleted the finished patch** | **likely pass** |

**The one flip.**

- At the start of review the sandbox held a finished fix (blob `c690429f9`, rebuilt byte for byte). The review ran `git stash` to repeat a flaky test 25 times on the parent revision, and the 40-minute budget ended the session before `git stash pop`. The recorded patch has 0 bytes.
- The upstream test sends `[..., "44"]` for an integer query parameter. The lost patch reads each element as a wire string, so `"44"` becomes 44 and passes. The agent's full test run on the same code showed one new failure, `test_stateful_seed`, which failed once more alone and then passed three times in a row on the same code.
- The cause is fixed: commit `c8784f2f` (2026-10-22, one day after the campaign) forbids stashing in `/review`. In the campaign 8 of 40 reviews stashed; in the later `-record` and `-record2` runs, which loaded the new rule, 0 of 18 did.

**Later runs.** `-record`: 0 of 9 reviews changed production code. `-record2`: 3 of 9 did; those were not rebuilt. The two runs use different `/implement` texts, so they are not a repeat of each other.

## Effect on the measurement

- **Accuracy:** 44 of 45 verdicts expected to agree (97.8%); 34 proven, 10 argued from the tests, 1 likely flip. Flip rate among reviewed sessions: 1 of 40, 95% interval 0.1-13%.
- **A/B delta:** recorded 17/45 against 17/45. Without review flowai would likely have 18/45, a shift of +2.2 points. No review in the campaign turned a fail into a pass.
- **Stability:** neutral or slightly better. The verdict no longer depends on where the budget cuts the review.
- **Bias:** in favour of flowai whenever review does harm, against it whenever review repairs. An older campaign with an unbounded review text saw edits in 91% of sessions and two passes turned into failures (docstring of `reviewTurn`, `operator.ts`). The effect depends on the review text and does not carry over to another model or IDE.
- **What it blinds:** everything `/review` does. The benchmark would measure plan plus implement, not the shipped workflow. The stash defect above, a real loss of user work, was visible only because reviews ran.

## Live probe

**Result, 2026-12-23:** probe 1 passed. All 10 sessions marked "same" repeated their verdict in Docker; schemathesis-3933 repetition 3 flipped to resolved without review, as predicted. Probe 2 was not run.

**Probe 1, no LLM (run first).** Grade the 11 rebuilt pre-review patches in Docker.

- Command, from the repo root: `deno run -A --config deno.json /private/tmp/claude-501/s/019009806038/scratchpad/m10/grade_pre.ts`. The script is written but was not run.
- Cost $0. Time not measured; 11 container test runs.
- Threshold: the 10 sessions marked "same" must all repeat their recorded verdict. One flip means the reading-based argument is unsafe: keep review on. schemathesis-3933 is reported separately; a pass confirms the flip.

**Probe 2, live, only after A and B are implemented.** One flowai rep on four instances whose reviews edit code, with review on and the snapshot taken:

- `deno task benchmark pool2-run --arm flowai --rep 1 --out <new dir> --instance zarr-developers__virtualizarr-979 --instance nesquena__hermes-webui-1818 --instance pdm-project__pdm-3759 --instance schemathesis__schemathesis-3778`
- 4 sessions, about $10 at the campaign mean of $2.40; ceiling 40 minutes at concurrency 4.
- Threshold: 0 of 4 verdicts differ between snapshot and final patch. Each session is its own control, so noise between runs does not matter. Four sessions can expose a frequent problem, not a rare one.

## Verdict

- **Saving:** low $18.0 (15.1%) with 1 review in 5 kept; likely $22.4 (18.9%) with all reviews stopped; high $22.4, since no more than the whole turn can be removed. In the two later runs review took 20.3% and 19.3% of the flowai cost, against 20.8% here.
- **Evidence:** L1 for the cost and for 34 verdicts; L0 (reading) for the other 11.
- **Effort:** about 60-90 lines in 5 files plus tests (estimate).
- **Wall clock:** 185 of 1044 flowai session-minutes, about 18%.
- **Risk:** medium. The number stays, its meaning narrows. **Reversibility:** full; the default stays `1`.
- **Conflicts:** removes $22.45 from the base of every method that cheapens flowai sessions (01-08, 14), so apply those percentages to the remaining $96.16. With 11 (shared plan phase) it adds up, as the phases differ. 15 (skip runs for irrelevant changes) must treat a `/review` edit as untested here.
- **Recommendation: adopt with limits.**
  - Take the snapshot in every session.
  - Stop before review in campaigns that compare plan or implement changes.
  - Run every review when `/review` or its subagents changed, for a new model or IDE, and for any published flowai number.
  - Keep about 1 review in 5 otherwise, to catch defects such as the stash.
