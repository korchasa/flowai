# 09. Haiku screening

Measure every new framework version with Claude Haiku 5.5 as the subject agent first, and spend the 45 Sonnet 5.5 sessions only on versions that pass.

## Mechanism

- Cost item: the whole flowai cell on Sonnet, $107.96 of $118.61. The method does not make a Sonnet session cheaper; it skips the cell for rejected versions.
- It saves money only when versions are compared. A single "flowai vs bare IDE" campaign gets a second campaign on top, so there it only adds cost.
- Haiku list prices ([pricing](https://platform.claude.com/docs/en/about-claude/pricing#long-context-pricing)): 1/20 of Sonnet for input, cache writes and output, 1/10 for cache reads. A request whose prompt, cache included, exceeds 100k tokens pays five times more for all its tokens, output too.

## Design

- **Screen:** candidate version, Haiku 5.5, effort medium, 15 instances x 3 reps. Control: the current framework on Haiku, same shape, recorded once and reused. The first screen therefore pays for two cells.
- **Promotion rule (fixed in advance):** promote when candidate minus control >= 0 resolved sessions of 45. Error rates are below.
- **Command:** `pool2-run --model claude-haiku-5-5` already works at the CLI: `assertModelForIde` (`scripts/benchmark/run.ts`) accepts any `claude-` name. The emulator stays on Sonnet 5.5.
- **Code change needed:** `surface-scout` and `console-expert` carry the tiers `fast` and `cheap`, which `DEFAULT_MODEL_MAPS` (`scripts/acceptance-tests/lib/cli-internals.ts`) resolves to `sonnet`. Without a change a "Haiku" session runs 88 of its 103 subagents on Sonnet ($8.59). In `benchAgentEnv` (`run.ts`), for a Haiku subject, set `CLAUDE_CODE_SUBAGENT_MODEL=claude-haiku-5-5` and `CLAUDE_CODE_SUBAGENT_MODEL_FORCE=1` ([docs](https://code.claude.com/docs/en/sub-agents#run-every-subagent-on-one-model), needs 2.1.257; the name is present in the pinned 2.1.280 binary).
- **Cell key:** the model is part of the key, so Haiku gets new cells and all recorded cells stay valid.
- **Pinned binary does not know the model.** Claude Code 2.1.280 has no `haiku-5-5` string. From its code: an unknown first-party model gets adaptive thinking (function `Mkt`) and a 200k window (`Mg`), so compaction should start where the Sonnet sessions compacted, near 165k. Haiku 5.5 returns a 400 for a fixed thinking budget ([migration guide](https://platform.claude.com/docs/en/models/haiku-5-5/migration-guide#configure-thinking)), and the harness sets `MAX_THINKING_TOKENS=10000`; the code turns that into adaptive thinking. Not verified live.
- **No early compaction to stay under 100k.** The first main prompt is already 64k (median) and the prompt right after a compaction is 64-91k (median 75k), so a 100k cap would compact every few calls.

## Offline evidence

Scripts in `/private/tmp/claude-501/s/019009806038/scratchpad/m09/`, run with `python3 <file>`: `reprice.py`, `transfer.py`, `gate.py`, `more.py`, `floor.py`.

**Repricing the 45 recorded flowai sessions** (same tokens, Haiku prices per call):

- 1668 of 3145 calls (53%) cross the 100k line: 1668 of 2525 main-agent calls (66%), no subagent or emulator call. All 45 sessions cross it.
- Main agent $94.47 -> $21.73, of which $19.52 is calls above the line. Without the higher tier it would be $6.12.
- Flowai cell $107.96 -> **$24.74** ($0.55 a session; 4.4 times cheaper, not 20): Haiku main and subagents plus $2.39 for the Sonnet emulator. With the scout and console subagents left on Sonnet: $32.85.
- Baseline cell $10.65 -> $1.17; no call crosses the line.
- Automatic compaction calls have no usage record. They would add about $0.6-1.6 to the Haiku cell and $2.4-3.3 to the Sonnet one.
- Assumption: Haiku uses as many tokens as Sonnet. At half the tokens the cell costs $13.6, at double $47.1.

**Does one model predict another?** Real cells, 15 instances x 3 reps, codex `gpt-5.6-terra` against Claude Sonnet 5.5:

| Measure | terra, version a6ef | terra, version f8e3 |
| --- | --- | --- |
| Total: flowai minus baseline, terra (Sonnet: 17-17 = 0) | 13-5 = +8 | 15-5 = +10 |
| Rank correlation of per-instance deltas | -0.30 (bootstrap 95% -0.60..0.06) | -0.43 (-0.71..-0.08) |
| Same on the share of hidden tests passed | -0.11 | -0.35 |
| Same sign of delta, zeros included | 2 of 15 | 2 of 15 |
| Same sign where both deltas are nonzero | 0 of 2 | 0 of 2 |
| Rank correlation of the flowai solve rate itself | 0.02 | 0.11 |

- Within terra the two versions agree at 0.89 on solve rate, so the disagreement is between subjects and not only rep noise.
- If the effect transferred perfectly, 3-rep noise alone would give a median correlation of 0.35 (5-95%: -0.06..0.68) and a value of -0.30 or lower in under 1% of draws (`floor.py`).
- Part of the negative sign is structural: Sonnet solves 5 instances 3/3 and can only lose there, terra solves none 3/3. On the 10 instances below that ceiling for both the correlation is still -0.12 and -0.23.
- Limits: terra and Sonnet also differ in IDE, emulator and framework tree. This is evidence about cross-model transfer in general, not about Haiku. No Haiku cell exists, and no two framework versions were measured on Sonnet over the full pool, so transfer of a *version* effect has no direct data at all.

## Effect on the measurement

**Error rates of the rule** (`gate.py`, solve probabilities smoothed from the recorded cells, 45 vs 45 sessions):

- No transfer loss (the version helps Haiku exactly as much as Sonnet): a version truly +5 points better is falsely rejected 23% of the time, +10 points 10%. A version with no effect is promoted 56% of the time.
- With imperfect transfer, false rejects of versions truly at least +5 points better on Sonnet (version effects with a 5-point spread; a 10-point spread gives 0.50 / 0.40 / 0.28 / 0.16):

| Correlation of version effects, Haiku vs Sonnet | False reject | Saving per candidate |
| --- | --- | --- |
| 0.0 | 50% | $29 |
| 0.3 | 41% | $29 |
| 0.6 | 31% | $29 |
| 0.9 | 21% | $29 |

- The saving does not depend on the correlation: a useless screen "saves" as much as a good one. A free coin flip at the same 50% promotion rate saves $54.
- A forgiving rule does not help: promoting at >= -4 of 45 cuts false rejects to 12-16% at correlation 0.3, but promotes 76-82% of candidates and nets -$6 to +$2.
- **Sonnet at the same price is the better screen.** $24.74 buys 10.3 Sonnet flowai sessions with no transfer loss. Haiku's 45 sessions beat them only if the correlation of version effects exceeds 0.67-0.77.
- **Floor effect.** The screen sees a bad version only on instances Haiku can solve. If Haiku solves 1 instance, a version that halves its solve rate is still promoted 40% of the time; with none, always. The planned pool (`documents/tasks/2026/11/bench-agent-in-task-image.md`) takes tasks Sonnet solves never or rarely, where a weaker model should sit at the floor.
- Blinded: effects that need Sonnet-level behaviour, such as following long skills or using review findings.
- Accepted Sonnet cells are unchanged, so an accepted version's verdict gains no variance. The set of accepted versions is biased towards ones that help weaker models.

## Live probe

One cheap run can kill the method; none of similar size can confirm it.

- **Floor probe:** Haiku baseline, 45 sessions, about $1.2 at Sonnet's token counts, about 35 minutes plus grading. Run for N = 1, 2, 3:
  `deno task benchmark pool2-run --arm baseline --rep N --pool scripts/benchmark/pools/codex-terra-medium.json --model claude-haiku-5-5 --out scripts/benchmark/runs/pool2-claude-haiku-baseline`
- **Fail, method closed:** any API 400 on the model or thinking parameter, or fewer than 8 of 45 resolved, or fewer than 4 instances solved at least once.
- **Pass** only permits the next step: the Haiku flowai cell ($25-33, 45 sessions). Reject if the per-instance delta correlation with the Sonnet cells is -0.06 or lower, which perfect transfer would give in 5% of cases.
- Confirming the gate needs the correlation of *version* effects: several versions measured fully on both models at about $133 each. That costs more than the method would save for a long time.

## Verdict

- **Saving per candidate version, against $118.61:** low -$24.7 (-21%, promoted), likely +$29 (+25%, half of candidates rejected), high +$83 (+70%, rejected). The first screen costs another $24.7 for the control. None of it is proven, and the price of a wrongly rejected version is not included.
- **Break-even:** the promotion rate must stay below 77%.
- **Evidence level:** L1 for prices and for terra-Sonnet transfer, simulation for error rates, L0 for Haiku's own behaviour.
- **Effort:** about 6 lines in `run.ts` plus a test. **Reversibility:** full, cells are separate.
- **Wall clock:** a rejected version saves about 5.5 h of Sonnet runs; every candidate adds a Haiku cell of unknown length, up to about the same.
- **Main risk:** good versions are discarded without anyone seeing it, because a rejected version never gets a Sonnet cell.
- **Conflicts:** any method that makes a Sonnet session cheaper shrinks this saving and lowers the break-even rate. It competes with every design that screens on fewer Sonnet sessions, and loses to them unless transfer is high.
- **Recommendation: reject** as a promotion gate. Two or three Haiku sessions ($0.55 each) may still serve as a check that a changed skill loads and all turns run, with no verdict drawn from solves.
