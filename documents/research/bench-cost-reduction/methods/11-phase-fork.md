# 11. Phase fork

Save the session and the sandbox at the end of `/plan` and of `/implement`; when a new framework version changes only a later phase, resume from the snapshot instead of paying for the earlier phases again.

## Mechanism

- Cuts the main-agent, subagent and emulator cost spent before the fork point. In the October flowai arm ($107.96, 45 sessions) that is $36.92 before `/implement` (main $29.02, scout/critic/emulator $7.90) and $75.16 before `/review` (40 sessions that reached it).
- Adds one cost: the first call after the fork. The main agent's cache lives 1 h; campaigns are further apart, so the prefix above the shared head is written again at $4/MTok instead of read at $0.10.
- Touches nothing in the baseline arm ($10.65) and nothing after the fork point.

## Design

**Resume works on paper at every layer (read in code; never run live here).**
- Library: `RuntimeSessionOptions.resumeSessionId` → ACP `session/load`, gated on `loadSession` (`ai-ide-cli` 3.0.3, `runtime/acp/handshake.ts` `openSessionOnClient`).
- Bridge 0.81.0 (`dist/acp-agent.js`): advertises `loadSession: true` and `sessionCapabilities.{fork,resume}`; `session/load` starts Claude Code with `resume: <id>`. `session/fork` copies the transcript under a new id, but the library has no call for it.
- Repo: `scripts/acceptance-tests/lib/acp/acp_agent.ts` never passes `resumeSessionId`. This is the missing link.
- No `fork` call is needed: restore a copy of the store and resume the same id.

**Change (about 250 lines with tests, 6 files; estimate).**
1. `run.ts` `runArm`: wrap the operator's `getResponse`. When it returns `/implement …` or `/review …`, copy with APFS clones the sandbox (with venv), `bench-home/.claude/projects`, the reply just issued, the message list, the re-plan budget left and the elapsed time to `~/.flowai-dev/bench-snapshots/<cellId>/rep<N>/<instance>/<phase>/`. The hook point is quiet: `AcpAgent` has already waited for owed background notices.
2. `acp_agent.ts`: option `resumeSessionId`; skip `recorder.observe` until the first `send`, because `session/load` replays history and the replayed tool calls would otherwise count as new.
3. `run.ts`: `--fork-from <cellId> --fork-at implement|review`. Restore to the **original absolute path** (venv, transcript and cache prefix all contain it), replace `.claude/`, send the stored reply as the first prompt, start the 40-min budget at the saved elapsed time, set `maxSteps` to the turns left.
4. `metrics.ts`: count only calls after the fork; otherwise the copied transcript is billed twice.
5. `cells.ts`: optional key field `fork: {source, phase}` and a segment in `cellId`, omitted when absent. Old cells keep their names; forked cells never blend with full ones.
6. Guard `earliestPhase(oldTree, newTree)`: refuse a fork later than the earliest changed phase. Also refuse on another model, effort, bridge version, prompt hash or emulator.

**Phase of a file** (from what 69 recorded sessions loaded):
- plan or session start: `atoms/plan.md`, `write-gods-tasks`, `surface-scout`, `assets/` (AGENTS template), `hooks/`, and every skill or agent `name`/`description` (they form the listing);
- implement: `atoms/implement.md`, `plan-critic` (20 of its 25 dispatches happened there);
- review: `atoms/review.md`, `console-expert` (all 52 dispatches);
- never used: other skill bodies, commit/push atoms, all composites (`ship` and the rest embed the atoms but the benchmark does not call them).

Default: snapshots on, fork off. Flags `--fork-*` and the snapshot store do not exist yet.

## Offline evidence

Scripts in `/private/tmp/claude-501/s/019009806038/scratchpad/m11/`, run with `python3 <file>`.

**Saving** (`cost.py`, October arm, cold cache, shared 24.6k head still cached):
- Fork at `/implement`: $36.92 skipped − $14.35 rewrite = **$22.58** (19% of $118.61; bootstrap over instances, 90%: $19.4–25.8). Median prefix 99k tokens.
- Fork at `/review`: $75.16 − $14.52 = $60.64, plus $10.35 for 5 sessions that never reached review and can be carried over = **$70.99** (60%).
- Within 1 h the rewrite could vanish ($36.92 and $85.51), but that is not the normal case. If the head is cold too, subtract about $4 more.
- No session was cheaper to redo than to fork.

**Real case** (`rerun.py`). The October arm, `-record` and `-record2` carry the same plan skill text, rules and listing (hash comparison of the loaded texts); only implement and review differ. Forking at `/implement` would have saved $4.59 of $26.59 (17%) and $5.74 of $29.24 (20%).

**First call after a resume** (`resume.py`, this project's own interactive transcripts, 107 distinct resumes):
- gap over 65 min (61 cases): only 30–44k tokens read, median 0.89 of the previous context written again. The cold price above is real.
- gap under 55 min: mixed up to CLI 2.1.247 (read share 0.09–1.00); 4 of 4 at 0.89–0.94 on 2.1.255–2.1.288. The bench runs 2.1.280. Transcripts there store the system prompt and tools, and the [caching docs](https://code.claude.com/docs/en/prompt-caching) say a resumed conversation keeps its original prompt.

**How often it applies** (`hist.py`, commits since 2026-06-01 that touch installed core content, n=129):
- plan or session start 68 (53%); implement 4 (3%); review 12 (9%); nothing the benchmark loads 45 (35%).
- Of the 84 commits the benchmark can see, 16 (19%) allow a fork. With listing text counted strictly: 15 of 101.
- Changes batched over 5 releases: 0 of 17 batches allow a fork. Of the recorded re-measurements, both Claude ones allow it; the codex one (`a6ef…` → `f8e3…`) does not.
- So the method fits a loop that edits one skill at a time, not release-to-release campaigns.

**Not possible for old runs:** all 69 recorded sandboxes are gone from the temp root. Savings start with the second campaign after the change lands.

## Effect on the measurement

- **Paired plans, new vs old version:** less noise if the plan drives the verdict. Simulated SD of (new − old) solved out of 45 (`stat.py`, probit model on recorded solve rates): independent 3.58; shared plan 3.32 if the plan carries 30% of the latent variance, 2.83 if 60%, no change if 0%. The share is **unknown**: no recorded pair has one plan and two continuations.
- **One plan for all 3 reps of a version** is a different use. It would save $15.26 per campaign (cold) for any change, but reps become correlated: variance of the arm's score grows by 1 + 2·ICC, where ICC is the verdict correlation caused by the plan. Break-even is ICC ≈ 8%. Reject until ICC is measured.
- **Bias:** the old arm ran without interruption, the forked arm is resumed. Resume may drop old thinking blocks, live background shells and file-read state. This difference is confounded with the framework change and offline data cannot size it. Re-forking the old version as a control costs about $85 and cancels the first saving.
- **Blinds:** interaction between a new implement skill and new plans; model or service drift since the snapshot. Repeated tuning on the same 45 plans overfits them, so a final claim needs a full run.
- **Accuracy against the full design:** not measurable offline. `-record` vs `-record2` differ in implement, so their verdict difference is only an upper bound on noise, not a retest.

## Live probe

**Result, 2026-12-23:** probe 1 passed. Both resumes named the approved variant; the cold one read 24,625 and wrote 65,110 tokens, the warm one read all 89,735 from cache. Probe 2 was not run.

1. **Mechanics, ready now:** `probe.ts` cuts a recorded transcript at the end of `/plan`, resumes it twice through the bridge and prints first-call usage. Type-checked and dry-run only.
   `F=$(ls ~/.flowai-dev/bench/agronholm__anyio-1134-41856b6c/claude-projects/*sandbox/*.jsonl); deno run -A --config deno.json <m11>/probe.ts "$F"` from the repo root.
   2 one-call sessions, about $0.40 (up to $0.80 if both are cold), a few minutes. It recreates the old temp sandbox directory; remove it afterwards.
   Pass: both answers name the recorded variant; cold read+write ≥ 85% of 86,315 tokens; warm read share ≥ 0.85. Fail on either → reject.
2. **Same-version control, after implementation:** pygeoapi-2338, pdm-3759, pennylane-9298: 1 full run and 2 forks at `/implement` each, same tree. 9 sessions, about $18.6, ceiling 2 h at concurrency 3.
   Pass: fork cost before the first new output ≤ $0.45 median; no fork fails to start; forked patches non-empty wherever the full run's is. It catches breakage, not a small bias.

## Verdict

- **Saving per 45-session re-run:** low $0 (plan, rules or listing changed), likely $22.6 (19%) for an implement change, high $71.0 (60%) for a review-only change. Averaged over past benchmark-visible single commits: about $11 (9%). For batched releases: $0.
- **Evidence level:** L1 for cost, L0 for verdict equivalence.
- **Effort:** about 6 files, 250 lines. **Reversibility:** full; the key field is optional.
- **Wall clock:** saves 199 session-minutes at `/implement`, 647 at `/review`.
- **Risk:** the resumed session is not the same treatment as an uninterrupted one.
- **Conflicts:** overlaps any method that cuts plan cost or cache writes (count the plan once); a 5m cache cuts the rewrite from $14.35 to $8.83. The in-image runtime (`/testbed` as a fixed cwd) removes the path restriction and suits this method.
- **Recommendation: adopt with limits.** Use it only as a screen inside a one-skill improvement loop, after probe 1 passes; confirm any winner with a full run. Take the free part now: skip the benchmark when a change touches nothing it loads (35% of past commits; 22% if any listing text counts as loaded).
