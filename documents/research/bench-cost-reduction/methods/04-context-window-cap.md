# 04. Context window cap

Compact the agent's conversation earlier, or start a fresh session at the plan → implement and implement → review boundaries, so later calls re-read a smaller context.

## Mechanism

- Target: cache reads of the flowai main agent. All flowai cache reads cost $29.08; baseline and subagent contexts are too small to be touched.
- Peak context, recorded: baseline median 48k, max 100k; flowai subagents median 27k, max 57k; flowai main median 164k, max 167k.
- **The cap already exists.** All 24 flowai sessions of the two noise-floor runs and the 45 campaign sessions ran under a 200k window that fires near 167k tokens. The campaign holds 37 automatic compactions in 29 of 45 sessions, none in baseline. The question is therefore whether a *lower* cap helps.
- Why it does not: a compaction replaces reads at $0.10/MTok with 1h cache writes at $4/MTok, 40 times dearer. After a compaction only 29.9k tokens come from cache and a median of 45.0k (p10 38.4k, p90 57.0k) is written again.
- One compaction costs about $0.26: read of the old context $0.017, summary output about $0.055, new prefix $0.18, tail $0.006. It saves $0.0093 per later call, so it pays back after 28 calls. The recorded median of calls left after a compaction is 21.

## Design

Rejected part, for the record. Both switches reach the CLI through the agent's environment (`benchAgentEnv` in `scripts/benchmark/run.ts`):

- `CLAUDE_CODE_AUTO_COMPACT_WINDOW=<tokens>`, minimum 100000 ([env-vars](https://code.claude.com/docs/en/env-vars)). In the bundled binary (CLI 2.1.280, bridge 0.81.0) the trigger is `window - 20000 - 13000`; the recorded compactions fired at a median 168k, as that predicts for 200k.
- `CLAUDE_AUTOCOMPACT_PCT_OVERRIDE=<1-100>` only lowers the trigger. On models the CLI knows as native 1M it also resets the default window to 1M (same page), so alone it can raise the trigger instead.
- Fresh session: `FlowaiOperator` would end the ACP session and `runArm` would open a new one with the plan path in the prompt. It changes `AcpAgent`, the operator, metrics, and the product under test.

Adopted part: **pin the window at its present value.** The 200k is an accident. The binary contains no `claude-sonnet-5-5` string, so it falls back to a 200k window for an unknown model. Current docs give known native-1M models a 400k window that fires at about 367k. A bridge upgrade would silently move the trigger from 167k to 367k.

- Change: in `benchAgentEnv`, claude branch, add `CLAUDE_CODE_AUTO_COMPACT_WINDOW: "200000"` for both arms; one assertion in `run_test.ts`. Do not put it in `claudeAgentEnv`, which the acceptance runner shares.
- Record the value in the `harness` block of `cell.json`, and fill `agent.ideVersion`, which is `null` today.
- Cell key: no new cell. The effective value equals the recorded one. Any other value needs a new cell.
- On this binary a value above 200000 has no effect (`Math.min(model window, configured)`); widening needs a CLI that knows the model.

## Offline evidence

Scripts in `/private/tmp/claude-501/s/019009806038/scratchpad/m04/`, run from that directory: `stats.py` (caches the ledger), `comp2.py` (every recorded compaction), then `sim.py`, `reread.py`, `misc.py`, `acc.py`.

`sim.py` replays the context growth of the 45 flowai main transcripts under another trigger. Reference: recorded main-agent cost $94.47, model at the recorded trigger $98.00 (it adds summary calls and one extra call per compaction), 37 compactions in both. Deltas in dollars against the same model at 167k; "cheap" and "dear" use p10/p90 prefix size, 4.2k/6.6k summary tokens and 0/3 extra calls.

| Window (trigger) | Compactions | Central | Cheap | Dear |
|---|---|---|---|---|
| 120k (87k) | 380 | +73.95 | +34.95 | breaks |
| 150k (117k) | 113 | +13.07 | +6.91 | +29.15 |
| 170k (137k) | 72 | +4.94 | +2.50 | +10.62 |
| 185k (152k) | 54 | +2.27 | +1.68 | +5.29 |
| 230k (197k) | 25 | -0.65 | +0.18 | -2.19 |
| 400k (367k) | 0 | +0.57 | +3.28 | -4.73 |

- **100k window (67k trigger): unusable.** The first call of a flowai session is already 64k and a compacted context is about 75k, so it compacts again at once. The CLI stops with "Autocompact is thrashing" after three rapid refills; the model trips that in 45 of 45 sessions.
- 170k window: bootstrap over sessions gives +$3.60 to +$6.17; 36 sessions dearer, 7 cheaper, 2 equal. 400k window: -$1.36 to +$2.65, so no measurable difference.
- Even with every compaction priced below anything recorded (33.7k prefix, 3k summary, no extra call) the 137k trigger costs $1.57 more than 167k.
- With 2.5 $/MTok cache writes (5-minute TTL) the order holds: 137k costs $86.43, 167k $83.41, 197k $83.53, 367k $86.27.
- The two noise-floor runs agree: 137k against 167k is +$1.03 and +$0.44.

Fresh session with a plan file (median 3.8k tokens) and re-reads of files the earlier phase opened:

| Boundary | Prefix re-written | Prefix fully cached |
|---|---|---|
| implement | +1.09 to +1.59 | -4.99 to -4.50 |
| review | +2.00 to +2.86 | -3.29 to -2.43 |
| both | +2.88 to +4.07 | -8.49 to -7.30 |

- The left column is the expected one. Cache writes happen only at a breakpoint ([prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching)), and the first request of a phase differs in its skill text. Compactions, which also restart the message list, re-read only 29.9k.
- Both columns are optimistic: re-reads count only the Read tool, while the agent often views files through the shell. With 15k tokens of re-reads per boundary, "both" costs +$10.57 even with the prefix cost of a compaction.

Limits: the replay keeps the recorded actions, so it cannot show different behaviour after a compaction. Summary output is inferred from the summary length (median 16.8k characters) and duration (median 51 s at about 130 tokens/s). Growth after a recorded compaction includes some re-reads, which overstates the cost of wide windows slightly.

## Effect on the measurement

- **Accuracy:** not resampled; no recorded session ran at another trigger, so verdict agreement is unknown. Compaction and success are confounded by task: 13 of 29 compacted sessions solved, 4 of 16 others. Only 4 instances have both kinds of session, too few for a conclusion.
- **Bias:** a lower cap hits one arm. At the 137k trigger 43 of 45 flowai sessions compact instead of 29, and no baseline session does. The A/B delta would then include summary loss that the harness caused.
- **Stability:** 35 more compactions add about 30 min of agent time, 40 s per session on average, inside the 40-min budget that 10 of 45 sessions already hit.
- **Fresh sessions** measure a product flowai users do not run; what the plan phase learned but did not write down is lost.
- **The pin** changes nothing today and prevents a silent change of conditions between campaigns.

## Live probe

None for the lower cap: the expected effect is +$0.11 per session, while two identical 12-session runs differ by 10%.

Smoke test of the pin, after the change, on the instance that compacted in all 9 recorded sessions:

```bash
P=/private/tmp/claude-501/s/019009806038/scratchpad/m04/probe
deno task benchmark pool2-run --arm flowai --instance meltano__meltano-9929 --rep 1 --no-grade --out $P/runs --cells $P/cells
```

One session, about $2.7 (recorded $2.14-3.48), up to 40 min. Pass: the transcript has at least one `compact_boundary` and every `preTokens` lies in 160k-180k (recorded 164k-179k). It proves the variable is harmless on this binary; that it holds after an upgrade needs the same session on the new bridge.

## Verdict

- **Saving:** low -$13.1 (-11.0%, 150k window) / likely -$4.9 (-4.2%, 170k window) / high $0 (keep 200k). Negative means dearer. Fresh sessions: likely -$2.9 to -$4.1 for both boundaries; +$8.5 (7.2%) only if the whole prefix were cached, which the caching rules contradict. The pin saves $0.
- **Cost base touched:** flowai main-agent cache reads and 1h writes.
- **Evidence:** L1 for cost. L0 for the effect on verdicts.
- **Effort:** pin about 5 lines in 2 files; recording it and the CLI version about 15 more. Fresh sessions about 150 lines.
- **Wall-clock:** lower cap +30 min of agent time per campaign; pin neutral.
- **Risk:** lower cap high (one-sided bias, thrashing near 100k); pin low. **Reversible:** yes, one variable.
- **Conflicts:** a smaller static prefix and a 5-minute cache both make a compaction cheaper, but the 5-minute case still favours the present trigger. Rerun `sim.py` if the prefix shrinks by more than 15k tokens.
- **Recommendation: reject** the lower cap and the fresh sessions. **Adopt the pin** at 200000 as a stability fix, before the next bridge upgrade.
