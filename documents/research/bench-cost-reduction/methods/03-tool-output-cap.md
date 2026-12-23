# 03. Tool output cap

Cut long tool results before they enter the context, so they are neither written to the cache nor re-read on every later call.

## Mechanism

- Every tool result is written to the cache once and re-read on each later call until the next compaction (median 12 later calls, mean 14.7).
- All 3,959 tool results of the campaign hold about 3.61M tokens. Writing them cost $13.30 and re-reading them $8.93: **$22.2, or 18.7% of $118.61**. This is the whole cost base of the method.
- By source: Bash $16.4, Read $4.4, subagent reports $1.1, everything else under $0.4.
- A secondary effect is fewer automatic compactions (37 in the campaign). One costs about $0.30: $0.18 to rewrite the context and about $0.11 for the summary call.

## Design

Three switches exist. The first two were checked in the bundled binary (CLI 2.1.280, bridge 0.81.0) and in the docs; none was run live.

- **Bash: `bashOutputMaxChars` in `settings.json`, not `BASH_MAX_OUTPUT_LENGTH`.** The inline ceiling is `bashOutputMaxChars ?? 30000`, clamped to 4000-128000. The environment variable only sizes the read-back window ([tools-reference, Output limits](https://code.claude.com/docs/en/tools-reference#output-limits)), so it does not lower the ceiling.
- Above the ceiling a valid result becomes a file path plus a preview of the first 2,000 characters. Failed commands are not affected: they always get a head-and-tail excerpt of about 10,000 characters.
- **Read: `CLAUDE_CODE_FILE_READ_MAX_OUTPUT_TOKENS`**, default 25000. A larger whole file comes back as its first page; an `offset`/`limit` read over the limit returns an error.
- **Any tool: a `PostToolUse` hook returning `hookSpecificOutput.updatedToolOutput`** in the shape of the tool's own output ([hooks](https://code.claude.com/docs/en/hooks#posttooluse-decision-control)). It could keep head and tail or drop test-runner noise. A value of the wrong shape is ignored and the original output is used.

If a cap were adopted:

- `scripts/benchmark/run.ts`, `runArm`, claude branch, both arms: write `<bench-home>/.claude/settings.json` with `{"bashOutputMaxChars": N}`. The bridge loads user settings (`settingSources: ["user","project","local"]`). Do not write it into the sandbox, where it could reach the diff.
- `scripts/benchmark/cells.ts`: add the cap to `CellKey` and `cellId`, omitted when it is the default, as the session budget is.
- **Cell impact: a new cell for both arms.** The cap changes what the agent sees. `cellId` does not contain settings today, so without the key change capped and uncapped runs would land in one record. The baseline would have to be measured again ($10.65).

## Offline evidence

Scripts in `/private/tmp/claude-501/s/019009806038/scratchpad/m03/`, run from that directory: `fit.py`, `dist.py`, `sim.py`, `caps.py`, `sens.py`, `errl.py`, `inst.py`, `spread.py`, `surplus.py`.

- **Tokens per character:** 0.385 (2.6 characters per token), a regression of prompt growth over 3,274 steps, R² 0.93.
- **Results are already short.** Bash in the flowai main agent: median 1.0k characters, p90 5.3k, p99 12.0k, max 27.9k. Results over 8k characters are 162 of 3,189 and hold 26% of the characters. Only 10 results reached the present ceiling.
- **The long results are not noise.** Viewing files (`cat`, `sed -n`, `head`) makes 72% of Bash characters, test runs 13%, git 11%. In 98% of the test commands the agent already limited the output itself (`tail`, `head`, `-q`).
- A filter for passed-test lines, progress dots and banners removes 0.03M tokens, **$0.16**. Exact repeats of an earlier result: 2, $0.03.

Simulated caps, both arms, in dollars. "Need" is the share of cut results where the cut part shows up later: the agent writes an identifier it had seen only there, quotes a cut line, or at least 30% of the cut lines reappear in a later result. "Net" adds the saved compactions and charges one follow-up call per needed cut, which fetches all, half or a quarter of the cut text.

| Cap | Cuts | Gross + compactions | Need | Net (all / half / quarter) |
|---|---|---|---|---|
| Bash 4,000 (native) | 597 | 6.42 + 1.64 | 80% | -2.48 / +0.24 / +1.60 |
| Bash 8,000 (native) | 159 | 3.01 + 0.69 | 87% | -0.32 / +1.04 / +1.72 |
| Bash 16,000 (native) | 20 | 0.65 + 0.16 | 90% | +0.05 / +0.35 / +0.49 |
| Bash 4,000 head+tail hook | 608 | 4.17 + 1.04 | 61% | -1.41 / -0.10 / +0.55 |
| Bash 8,000 head+tail hook | 162 | 1.11 + 0.28 | 61% | -0.24 / +0.11 / +0.28 |
| Read 4,000 tokens | 44 | 0.65 + 0.18 | 86% | -0.17 / +0.12 / +0.27 |

- A follow-up call costs about $0.01 before the fetched text, because it re-reads the whole context. That is why small cuts lose money: with a native cap of 4,000 the saving is gone once 61% of the cuts are fetched back in full.
- **Second sample:** the 24 sessions of `-record` and `-record2` ($55.83) give the same picture. Native 8,000: need 85%, net +0.03 / +0.89 / +1.32. Native 4,000: need 76%, net -0.58 / +0.64 / +1.24.
- Limits: the replay keeps the recorded actions. "Need" is a proxy for what the agent used, not proof that it would fetch the text again; an agent that does not fetch it works without it, which moves the loss from dollars to quality. The follow-up is assumed to be one call with 200 output tokens.

## Effect on the measurement

- **Accuracy: not measurable offline.** No recorded session ran under another cap, so agreement of verdicts and of the A/B delta is unknown.
- **Exposure is high.** A native cap of 8,000 touches 33 of 45 flowai and 19 of 45 baseline sessions. In 22 of the 34 solved sessions it removes text with evidence of later use; at 4,000 it is 29 of 34.
- **Bias between arms.** The gross saving at 8,000 is 6.4% of the baseline cost and 2.1% of the flowai cost. The flowai arm also loses text in subagents, whose Bash results are longer (median 2.5k characters). The same number is therefore not the same treatment.
- **Error lines.** The native preview keeps only the start. Of 32 test outputs over 4,000 characters that contain error lines and count as successful, 8 would lose all of them (0 of 3 at 8,000). Failed commands keep their own excerpt.
- **Stability:** an extra follow-up decision per cut adds variance of unknown size. It also uses wall-clock in the flowai arm, where 10 of 45 sessions already hit the 40-minute budget.
- **External validity:** the product runs with the default ceiling. A cap measures flowai under a setting its users do not have.

## Live probe

Only if someone wants to reopen the method. The baseline arm is the cheap place to watch follow-up behaviour, on the three instances with the most cuts (25 cuts over 8,000 in 9 recorded sessions, so about 17 expected in 6).

- Precondition: the `settings.json` change above, plus the cap in the cell key.
- Command, for `--rep 1` and `--rep 2`: `deno task benchmark pool2-run --arm baseline --rep 1 --no-grade --out scripts/benchmark/runs/probe-cap8k --cells <scratch dir> --instance graphistry__pygraphistry-1277 --instance nesquena__hermes-webui-1818 --instance celestoai__smolvm-172`
- 6 sessions, about $2.7 at the recorded session prices. No wall-clock estimate was made.
- First check: at least one transcript has a persisted-output preview for a result between 8,000 and 30,000 characters. If none does, the setting did not take effect.
- Pass: at most 40% of the cut results are followed within 3 calls by a command that reads the saved file or the same source file. Fail: more than 40%. Below 5 cuts in total: inconclusive.
- A pass proves only the follow-up rate. Verdict agreement would need a full A/B.

## Verdict

- **Saving with a native Bash cap of 8,000:** low -$0.3 (-0.3%), likely +$1.0 (+0.9%), high +$3.7 (+3.1%, nothing is ever fetched back). "Likely" assumes that half of the needed text is fetched.
- The likely saving is below the noise: the spread between the 3 reps of one instance gives the flowai campaign total a standard deviation of $3.42 (3.2%), so a live A/B could not confirm it.
- **Evidence:** L1 for the cost base, the size distribution and the gross saving; L0 for follow-up behaviour and verdicts.
- **Effort:** about 25 lines in `run.ts` and `cells.ts` plus tests, and a new baseline cell. The new baseline costs more than several campaigns of the likely saving.
- **Wall-clock:** neutral to slightly worse because of follow-up calls.
- **Risk:** medium for the measurement, low for the machine. **Reversible:** yes, by deleting the setting; the cells stay separate.
- **Conflicts:** it cuts the same cache writes and reads as 01 (cache lifetime), 02 (static prefix) and 04 (context window), so the savings do not add up. A cheaper cache write lowers this method's gross saving too. It shares the test-output part, $2.47 in total, with 05 (scoped tests).
- **Recommendation: reject.** The agent already limits its output, the remaining long results are files it asked to see, and the test-runner noise filter is worth $0.16.
