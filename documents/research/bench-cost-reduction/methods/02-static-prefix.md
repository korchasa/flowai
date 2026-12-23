# 02. Static prefix

Removes from every request the parts of the context the benchmark never uses, and makes the rest byte-identical between repetitions of one task, so repetitions 2 and 3 read their first request from cache instead of writing it again.

## Mechanism

A static token costs $4/MTok once per session (1h cache write) and $0.10/MTok on each later call. A flowai main session makes 56 calls on average, so one token carried from the start costs about $9.6/MTok. Composition of the first call (tokens; "est." = characters divided by a ratio calibrated on this data):

- **24,625 read from cache**, identical in all 90 sessions, both arms: tool schemas (est. 21.2k) and the fixed half of the system prompt (est. 3.4k). `Workflow` alone is est. 8.5k; `ReportFindings` + `ListAgents` 1.0k; `ScheduleWakeup` 1.6k; `Agent` 3.1k; `Bash` 4.2k.
- **5.3k written, system prompt after the dynamic boundary** (measured: calls after a compaction read 29.9k): 4.1k of it is the auto-memory section, which embeds the session's own path and therefore ends the shared prefix.
- **34.4k written in flowai messages**: the `/plan` turn with the skill body and the issue (about 15-16k), rendered AGENTS.md 13.7k, agent listing 2.5k (baseline 1.0k), skill listing 2.0k, git status, environment and date under 1k. Baseline messages: 4.5k median.
- **MCP: nothing.** No server is configured, so there is nothing to cut. Bundled skills are already off.

What differs between two repetitions of one task: only the directory name `rep<N>-<hash>`. It occurs in the auto-memory path, the working directory, the CLAUDE.md path and the skill base directory. After normalising it, all 60 pairs (rep 1 against 2 and 3) are identical. Between tasks, the repository name, issue text and git status also differ.

## Design

Four parts, independent of each other. A, B and C touch the harness only; D changes the product.

- **A. Drop unused tools (both arms).** In `scripts/benchmark/run.ts` `runArm`, add `CLAUDE_CODE_DISABLE_WORKFLOWS=1` to `env`, and write `<benchHome>/.claude/settings.json` with `{"permissions":{"deny":["Workflow","ReportFindings","ListAgents"]}}`. The bridge loads user settings (`settingSources: ["user","project","local"]`, `acp-agent.js:6097`). A bare tool name in `deny` removes the tool from context (code.claude.com/docs/en/permissions). The variable is in env-vars docs and gates the tool in the 2.1.280 binary (`FXt()`). Keep `ScheduleWakeup`: one flowai session called it twice.
- **B. Turn auto memory off (both arms).** `CLAUDE_CODE_DISABLE_AUTO_MEMORY=1` in the same `env` (env-vars docs; read by `wZt()` in the binary). The bench-home is new for each session, so the memory is always empty; no session wrote to it.
- **C. One path for all repetitions, repetitions of a task back to back.**
  - `sandbox_root.ts` `externalSandboxRoot`: hash the campaign directory, not the rep directory.
  - `pool2_measure.ts` / `benchmark.ts`: new `--reps 1,2,3`, which walks tasks in the pool and runs the repetitions of one task in sequence; tasks stay parallel.
  - Remove **both** `sandbox` and `bench-home` before each repetition. `prepareSandbox` removes only the sandbox today; a leftover bench-home would show the agent the previous attempt's transcript.
  - Add the rep number to the transcript store key. `benchRunKey` hashes the sandbox path and `preserveClaudeTranscripts` copies with `overwrite: true`, so three repetitions would land in one directory and be counted together.
  - Move the finished sandbox to a rep-named directory before the next repetition; `linkIntoRunDir` must point there.
  - In the planned in-image pool the path is constant by construction; then only a start delay (second repetition after the first response) is needed, and no reordering.
- **D. Product cuts, not part of this method's saving.** Each changes what users get and needs its own A/B:
  - `omitClaudeMd: true` in the frontmatter of `surface-scout`, `plan-critic`, `console-expert` (sub-agents docs): $4.1. Subagents then see no project rules.
  - AGENTS.md template: the whole file costs $7.9 in the main agent plus the same $4.1 in subagents; each 10% trimmed is about $1.2.
  - Skill listing $0.8, extra agent listing $0.7. Hiding unused skills only in the benchmark would measure a package nobody installs: reject.
- **Flag and cells.** `--context-profile full|lean`, default `full`. Lean covers A+B, enters the cell key as an optional suffix, and starts new cells for **both** arms. C changes no text except a path, so it can stay in old cells; record it in the cell header.

Rejected: `excludeDynamicSections` (moves the memory text instead of removing it, so B is better here); sharing AGENTS.md between tasks (a later request can only reuse a prefix that ended at an earlier cache breakpoint, and Claude Code gives none after AGENTS.md).

## Offline evidence

Scripts in `/private/tmp/claude-501/s/019009806038/scratchpad/m02/`: `first.py` (composition), `sub.py` (tool use, subagent calibration), `reg.py` (characters to tokens), `same.py` (pair identity), `sim.py` (savings). Run `python3 sim.py` there. Source: `prompt_snapshot` and other attachments in the 90 recorded transcripts, which hold the system prompt and tool schemas.

- Ratios: tools 5.0-5.2 characters per token (`Read`+`Bash` = 5,192 tokens in subagents); dynamic system prompt 3.15; messages 2.83. `Workflow` is 8.2-8.7k tokens depending on the ratio.
- Tools never called in 90 sessions: `Workflow`, `ReportFindings`, `ListAgents`. Calls on the main path: 2,525 flowai + 578 baseline.
- **A: $2.93** (flowai 2.39, baseline 0.55). `Workflow` alone $2.63.
- **B: $2.74** (flowai 1.77, baseline 0.97).
- **C after B: $5.01** (flowai 4.31, baseline 0.71); without B $5.98.
- Why C needs the reordering: starts of repetitions of one flowai task were 106-134 min apart, beyond the 1h cache life. Back to back the gap is one session plus setup: sessions end by 41 min. Baseline gaps were 17-22 min, so there the stable path is enough.
- Not counted: about 13.6k fewer tokens in context should delay automatic compaction (37 events in flowai, each followed by about 45k tokens written), worth up to about $1.

**Refutation tried.** The default tool set is always warm in the cache; a trimmed one is warm only through our own sessions. If every session started cold, A would cost $5.33 more and lose money. Recorded subagents argue against this: they run a non-default prefix (`Read`+`Bash` and a flowai prompt), and 28 of 46 `surface-scout` calls read that whole prefix although the sessions ran in different directories and the cache life was 5 minutes. The trimmed main prefix would have a 1h life, and the longest pause between session starts was 51 min. Expected loss: one or two cold writes at $0.06.

## Effect on the measurement

- **Accuracy.** C sends the same text apart from one directory name, and a cache read does not change the model's output distribution: no expected effect. A and B change the prompt of both arms equally; no recorded session used what they remove. Their effect on verdicts cannot be computed offline.
- **Noise floor.** Two runs of one framework tree agree on 10 of 12 verdicts; repetitions within a cell agree in 35 of 45 pairs (flowai) and 41 of 45 (baseline). A shift of one or two tasks caused by A+B would not be visible in a 45-session arm.
- **Bias.** Lean sessions compact later. This helps the long arm, flowai, more than baseline, and moves the benchmark slightly away from a user's default Claude Code.
- **Stability.** C puts the repetitions of a task into one 1-2 hour window, so a temporary service change hits all three together. Verdicts do not depend on a cache hit; only cost does.
- **Blinds.** A hides any flowai skill that would start using `Workflow`; none does today (no file in `framework/` mentions the three tools; the plain word "workflow" is common there, so an automatic check must match the tool name in code marks).

## Live probe

**Result, 2026-12-23:** parts A and B were switched on through environment variables. The first main call shrank by 12–13k tokens on every baseline instance. Part C (shared path between repetitions) was not tested.

Needs A, B and C implemented first. `pool-one.json` is a copy of the frozen pool holding only `pyinfra-dev__pyinfra-1665`, the shortest flowai task (8 min, $1.49 mean).

```bash
deno task benchmark pool2-run --arm baseline --pool <scratch>/pool-one.json --reps 1,2 --concurrency 1 \
  --context-profile lean --no-grade --out <scratch>/probe-baseline --cells <scratch>/cells
```

Then the same with `--arm flowai`. `--reps` and `--context-profile` are the new flags; the others exist. Four sessions, about $3.2 ($0.2 baseline, $3.0 flowai) and about 20 min. Run the baseline pair first and stop if it fails. Pass, all required:

1. `prompt_snapshot.tools` lacks the three tools, and the system prompt has no `# auto memory`.
2. First call of rep 1: read + written is at least 12k tokens below the recorded median for this task and arm.
3. First call of rep 2: written under 500 tokens, read at least 98% of rep 1's read + written.
4. Two transcript stores exist, one per repetition, and the peek audit reports none.

If 1 and 2 pass and 3 fails, keep A+B and drop C. The probe says nothing about verdicts; the first lean campaign does.

## Verdict

- **Saving:** low $5.0 (4.2%: A+B with a pessimistic ratio, C fails) / likely $10.7 (9.0%: A 2.9 + B 2.7 + C 5.0) / high $12 (10.1%: plus fewer compactions). Of the likely figure, flowai gives $8.5 and baseline $2.2.
- **Cost base touched:** 1h cache writes of the first call, and cache reads of the static prefix in main-agent calls. Not output, subagents or the emulator.
- **Evidence:** L1. Token counts of single sections are estimates (about +/-10%); call counts, path identity and total first-call size are measured. The cache hit between repetitions is documented behaviour, not yet observed here.
- **Effort:** A+B about 40 lines in 3 files plus tests; C about 120 lines in 5 files plus tests.
- **Wall-clock:** neutral for A+B. C keeps the number of parallel sessions but can lengthen the tail, because one task's repetitions form a chain of up to 2 h.
- **Risk:** low for A+B; medium for C, through the leftover bench-home and the shared transcript key. **Reversible:** yes, by flag.
- **Conflicts:** a 5-minute cache for the main agent breaks C on the host and lowers its value by about 40%; fewer repetitions shrink C in proportion (none at one repetition); early stopping between repetitions fits C well; a different context window or fewer turns shrinks A and B.
- **Recommendation: adopt with limits.** Take A+B with the next new cells (the in-image pool starts new cells anyway) and C together with that pool, where the path is already constant. Do not re-measure the current pool only for this. Send `omitClaudeMd` and the AGENTS.md size to the framework as product questions.
