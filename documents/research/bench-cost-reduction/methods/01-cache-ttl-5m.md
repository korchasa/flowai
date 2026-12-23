# 01. Five-minute prompt cache for the main agent

Pin `CLAUDE_CODE_PROMPT_CACHE_TTL=5m` so the main agent and the human emulator pay $2.50 instead of $4.00 per million cache-write tokens, and accept a prefix rewrite after every pause of 5 minutes or more.

## Mechanism

- On a subscription within its plan limits, Claude Code requests a 1-hour TTL (time to live of a cache entry) for the main conversation and 5 minutes for subagents. All 3103 main calls and 136 emulator calls of the campaign wrote at 1h; all 531 subagent calls at 5m.
- Cost item cut: 1h cache writes of the main agent and the emulator. Discount: $1.50 per MTok written, 37.5% of that item. Subagents already use 5m and are not touched.
- Price: a call that starts 300 s or more after the previous call started must rewrite its context. Each rewritten token costs $2.50 instead of a $0.10 read, so $2.40 per MTok.
- Break-even: a flowai session writes 216k tokens on average (discount $0.324) and a miss rewrites 93k ($0.222), so 5m loses above 1.46 misses per session. Observed: 24 misses in 45 sessions, 0.53 per session.

## Design

**Which switch.** Order of precedence, read in the pinned binary (2.1.280, function `Fxt`) and in the [prompt caching docs](https://code.claude.com/docs/en/prompt-caching#choose-the-ttl-yourself): `FORCE_PROMPT_CACHING_5M`, then the variable of the bucket (`CLAUDE_CODE_PROMPT_CACHE_TTL` or `CLAUDE_CODE_SUBAGENT_PROMPT_CACHE_TTL`), then settings, then agent frontmatter, then `ENABLE_PROMPT_CACHING_1H`, then the default (`URt`: 1h for a subscriber inside plan limits, 5m otherwise).

- Use `CLAUDE_CODE_PROMPT_CACHE_TTL`: it names the main bucket only and accepts both values. `FORCE_PROMPT_CACHING_5M` gives the same result here but cannot express a 1h exception.
- `ENABLE_PROMPT_CACHING_1H` would raise subagents to 1h; do not set it.
- When the subscription goes over its limit (`isUsingOverage`), the default silently becomes 5m. An unpinned campaign can therefore mix both prices; the pin removes that.

**Change** (about 25 lines in 3 files):

1. `scripts/benchmark/run.ts`, `benchAgentEnv`: for `ide === "claude"` add `CLAUDE_CODE_PROMPT_CACHE_TTL`, taken from a new option `cacheTtl: "5m" | "1h"`. Not in `claudeAgentEnv`, which the acceptance runner shares.
2. `scripts/benchmark/run.ts`, `emulatorEnvFor`, claude branch: add `DISABLE_PROMPT_CACHING: "1"`. Every one of the 136 emulator threads made exactly one call, so its cache is never read. This saves $1.13, against $0.85 with 5m.
3. `scripts/benchmark.ts`, `pool2-run --cache-ttl`, default `5m`; tests in `run_test.ts` (the test "a claude emulator gets HOME alone" changes).
4. Optional: keep `1h` for `zauberzeug__nicegui-5914` in both arms.

**Cell key.** The model sees one changed text (see "Effect on the measurement"), and the key has no field for it. Record the TTL in the cell header and do not append 5m reps to a 1h cell. Start both arms of a new campaign on 5m.

## Offline evidence

Scripts: `/private/tmp/claude-501/s/019009806038/scratchpad/m01/` (`sim.py`, `variants.py`, `survival.py`, `probe_check.py`). Run: `python3 sim.py && python3 variants.py && python3 survival.py`.

Method: each recorded call is re-priced. A gap runs from request start to request start (the last record before the call), because the [API docs](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) count the lifetime from the start of the request. After a gap of 300 s or more the call reads only the shared 24,625-token prefix and rewrites the rest.

| Variant | Saved, $ | % of $118.61 |
| --- | --- | --- |
| 5m everywhere (main and emulator) | 11.95 | 10.1 |
| - of it flowai main agent | 9.23 | 7.8 |
| - of it baseline main agent (0 misses) | 1.86 | 1.6 |
| - of it emulator | 0.85 | 0.7 |
| 5m, but 1h for nicegui-5914 | 13.66 | 11.5 |
| same, and no cache for the emulator | 13.94 | 11.8 |
| 1h for nicegui and pygeoapi (chosen in sample) | 13.87 | 11.7 |
| per instance, leave one rep out | 13.30 | 11.2 |
| best choice per session (not reachable) | 14.39 | 12.1 |
| no expiry at all (bound) | 17.28 | 14.6 |

Sensitivity of the first row:

- Expiry at 240 s, 270 s, 360 s instead of 300 s: $9.97, $11.40, $12.72.
- The shared prefix is lost too on each miss: $10.53. If it must also be rebuilt when no session started within 5 minutes: $9.17.
- Every session start pays for the prefix as well (floor): $5.21.
- Bootstrap over sessions, 95%: flowai $5.92 to $13.52 (main and emulator), baseline $1.80 to $2.34.

Where it loses:

- Misses come from waiting for full test suites, not from the human emulator: 23 of 24 follow a tool call, 20 are in the implement phase. Of 132 pauses before a user turn, 1 exceeded 300 s, and it was subagents finishing.
- 7 of 45 flowai sessions get dearer, the worst by $0.64. No baseline session does.
- nicegui-5914 loses in all 9 recorded flowai sessions, 6 of them in the independent test-retest runs. pygeoapi-2338 is near zero and changes sign.
- On the test-retest pair (4 instances, nicegui among them) the saving is only $2.71 of $55.83, 4.9%. The percentage depends on the pool.

By phase of the flowai main agent: plan $5.72 (0 misses), implement $1.27 (20), review $2.25 (4). A switch by phase is not worth building: the variable is set at launch, and per the API docs an entry written at 5m keeps its 5-minute lifetime when a later 1h request reads it, so the plan prefix would still expire during implement.

Direct evidence of expiry is thin: 2 subagent gaps over 300 s in the store (371 s and 379 s). Both lost their own context and kept the shared prefix, as the model assumes.

## Effect on the measurement

- **Accuracy.** Caching does not change what the model computes, but one tool text changes. `ScheduleWakeup` describes waiting differently for each TTL ("no cache cliff" at 1h, "don't pick 300s" at 5m). The tool is loaded in every main session of both arms: the 1h text is in all 114 recorded transcripts. It was called 3 times, in 2 of 114 sessions.
- Agreement of verdicts between 1h and 5m cannot be resampled from 1h data; it is untested. For scale, two runs of the same framework agree on 10 of 12 verdicts.
- **Bias.** Both arms receive the same text and the same TTL, so the A/B stays symmetric. A "baseline only" variant would break that symmetry and saves only $1.86.
- **Stability.** The simulated spread of cost per flowai session falls from $0.88 to $0.72. Cost now depends on machine load, because a slower test suite crosses 300 s more often.
- **Time.** A miss reprocesses about 93k tokens. 17 of the 24 misses fall in the 11 sessions that ran 39.5 minutes or longer, where lost time matters most. The delay per miss was not measured; I expect seconds.
- **What it blinds.** Cost comparison with old cells in dollars. Token totals stay comparable.

## Live probe

**Result, 2026-12-23:** the switch works (0 one-hour writes in 44 sessions), the promised saving does not hold. Baseline: 0 expiries in 36 sessions, 21% cheaper. flowai: 7 expiries in 8 sessions, net saving 2% instead of about 9%; pygeoapi-2338 alone lost $0.74. The live figure extrapolates to about $4.7 per campaign, not $11.9. Recommendation changed from "adopt with limits" to "recheck on an idle machine first".

The switch reaches the agent from the shell without a code change: the ACP launcher merges the parent environment (`ai-ide-cli` 3.0.3, `runtime/acp/client.ts`) and the bridge passes `process.env` on. Two sessions, about $2 and 45 minutes ($0.10 and 1 min; $1.90 and 40 min):

```bash
cd /Users/korchasa/www/flowai/flowai && P=/private/tmp/claude-501/s/019009806038/scratchpad/m01/probe && export CLAUDE_CODE_PROMPT_CACHE_TTL=5m && deno task benchmark pool2-run --arm baseline --instance agronholm__anyio-1134 --rep 1 --no-grade --out $P/b --cells $P/cells && deno task benchmark pool2-run --arm flowai --instance zauberzeug__nicegui-5914 --rep 1 --no-grade --out $P/f --cells $P/cells
```

Then run `python3 probe_check.py <bench store>/claude-projects` for each session. Thresholds, fixed now:

1. Main and emulator threads: 1h writes = 0, 5m writes > 0. Otherwise the switch does not work; reject.
2. First main call reads at least 20k tokens. If it reads 0 in both sessions, use the $5.21 floor.
3. Every gap of 120 to 299 s keeps at least 95% of the previous context.
4. Gaps of 300 s or more are listed as expired. If entries survive, the saving is higher than simulated.

Do not judge the method by total dollars of a small A/B: two identical runs already differ by 10% ($26.59 and $29.24).

## Verdict

- **Saving:** low $9.2 (7.7%), likely $11.9 (10.1%), high $13.9 (11.8%). Floor under the worst prefix assumption: $5.2 (4.4%).
- **Evidence:** L1 for the money, L0 for unchanged verdicts. The switch itself is verified in the binary and the docs, not live.
- **Effort:** 3 files, about 25 lines. **Wall clock:** no expected change.
- **Risk:** low. Main one: the changed tool text also changes the shared prefix, which may be cold for this old build.
- **Reversibility:** full, one flag.
- **Combining:** the base is $107.5 (main agent and emulator). Any method that cuts main-agent cache writes shrinks this saving by 37.5% of what it cuts. Methods that shorten long waits or drop nicegui-5914 raise it. Subagent methods do not overlap.
- **Dollars versus quota:** how the subscription weighs 5m against 1h writes is not documented in the pages read; treat the quota effect as unverified.
- **Recommendation:** not yet. Recheck on an idle machine first; if the saving holds, adopt for both arms in a new campaign, with the TTL recorded in the header and 1h kept for nicegui-5914 if it stays in the pool.
