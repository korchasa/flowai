# 15. Relevance fingerprint

Key a flowai result cell by a hash of the framework content a benchmark session can actually see, so a framework change outside that content reuses the recorded cell instead of buying a new campaign.

## Mechanism

- Cost item: the whole flowai arm, $107.96 of the $118.61 campaign. It is all or nothing: a hit saves the arm, a miss saves $0. The baseline arm ($10.65) is already reused this way (`framework: null` in its key).
- Today `frameworkFingerprint` (`scripts/benchmark/cells.ts`) returns the git tree hash of all of `framework/`, so an edit to another pack, an acceptance scenario or a unit test starts a new cell although `runArm` installs only the `core` pack, without `acceptance-tests/` and `*_test.ts`.
- If everything a session sees is byte-identical, the two cells sample the same distribution. A second campaign then measures only noise and service drift.

## Design

- **What a session sees** (45 campaign sessions plus 24 from `-record`/`-record2`, all Claude Code 2.1.280):
  - `CLAUDE.md` rendered from `core/assets/AGENTS.template.md`: every main and subagent session.
  - Name and description of all 23 skills (5.6k characters) and of all agents (7.0k characters with the IDE's own): every main session. Unused skills are therefore part of the input.
  - Skill bodies: `plan` 45/45, `implement` 45/45, `write-gods-tasks` 42/45, `review` 40/45. No other body was loaded as a skill.
  - Agents spawned in 45 sessions: `surface-scout` 45, `console-expert` 32, `plan-critic` 15.
  - Hooks: none. `runArm` copies them but never calls `registerClaudeSandboxHooks`; no hook event is in any transcript.
  - Leaks through project tools: `ruff check .` reported `skills/update/scripts/compare_rules.py` in 5 of 69 sessions; one more session grepped the text of every untracked file, the whole installed pack included.
- **Relevant hash** = sha256 over the installed bytes of: rendered rules and doc stubs (fixed placeholder repo and empty stack) plus `init/scripts/generate_agents.ts`; full directories of the four skills; the three agent files; name, description and tools of every other listed skill and agent; every installed `.py` file.
- **Hash what is installed, not the git sources.** Add `installedFingerprint(repoRoot, ide)` to `cells.ts`: run `copyFrameworkToIdeDir`, `renderAgentsMd` and `renderDocStubs` into a temp dir and hash that. Return two values, `installed` (all bytes) and `relevant`. This also covers two inputs no key holds today:
  - `scripts/benchmark/agents_md.ts`, which writes the rules' variable parts and the stubs, is in neither the framework tree nor `promptHash`.
  - `plan`, `implement` and `review` `SKILL.md` are gitignored build output. `pool2-run` does not regenerate them, and the content hash of a dirty tree excludes gitignored files, so a stale build would run under a fresh name. Read from code; no recorded case found (the disk copy of `plan` matches its atom today).
- **Lookup** in `scripts/benchmark.ts` before `runArmBatch`: find a cell with equal `relevant`, IDE, model, effort, budget, `promptHash`, emulator, task-set checksum, bridge version and Claude Code version, complete, and not older than the age limit. Print its path and stop; `--force` runs anyway. Claude arm only: the closure was not measured on codex.
- **Version fields:** `ideVersion` is `null` in every recorded cell and `bridgeVersion` is in the header but not in the key. Both must be filled and compared, or reuse can cross an IDE upgrade unseen. The value is in each transcript line (`version`).
- **Closure audit** after each campaign: scan transcripts for skill loads, agent spawns and tool results naming installed files outside the closure. Any new one widens the closure and marks the cell not reusable under the old one.
- **Cell-key impact:** none on directory names. The framework tree stays in the key as provenance; the two hashes are new header fields. The clean cell `568cb28dbe61` can be backfilled; the two `-record` runs cannot from git, because their tree was dirty.

## Offline evidence

Scripts: `/private/tmp/claude-501/s/019009806038/scratchpad/m15/` — `loaded.py`, `expose.py` (what was seen), `validate.py`, `bodies.py` (recorded text against rendered trees), `replay.ts` then `stats.py`, `stats2.py` (history). Git was only read.

- **Replay check:** all 176 skill bodies in the 45 campaign transcripts start with the text rendered from tree `568cb28dbe61`, and the skill listing names the same set.
- **The present label failed once, on record.** `-record` and `-record2` both say `c017321c4139-dirty`, but their `implement` bodies differ (10,693 and 11,419 characters, sha1 `f88edb98` and `a7a69b5e`). Neither text equals any committed tree since 2026-08-01. An uncommitted edit in `cells.ts` now names a dirty tree by content, which fixes this case without this method.
- **History, 2026-08-01 to 2026-12-23** (non-merge commits):
  - 117 commits touch `framework/core`; all change the current fingerprint, 69 (59%) change the relevant one.
  - 165 commits touch `framework/`, atoms included; 100 change the installed bytes, 78 (47%) the relevant hash, 79 with the `.py` files.
  - Causes among the 78: rules template 33, `plan` 30, `review` 26, listing 17, `write-gods-tasks` 8, `implement` 6. 10 commits changed only a listing; ignoring descriptions would hide them and lower the count to 68.
  - On main's first-parent line the current fingerprint lives 0.9 days on average, the relevant one 1.9 days.
- **Naive reading, not a saving:** 87 commits keep the relevant hash, 87 x $107.96 = $9.4k. Nobody runs a campaign per commit.
- **Campaigns really run:** kept flowai cells since 2026-08-01 are `a6ef462a6b49` (codex, 08-09), `f8e33db899f4` (codex, 09-12) and `568cb28dbe61` (Claude, 10-21); one codex campaign on `44d8965a5ce4` (08-03) was retired; two 12-session runs followed on 10-23. The relevant hash changed at every step, so **0 campaigns would have been avoided**. HEAD differs from the October cell in rules, `plan`, `implement`, `review`, `write-gods-tasks` and the listing, so the next campaign is a miss too.
- **By cadence** (main tip sampled every N days, averaged over start offsets), avoided campaigns relevant / current fingerprint:
  - every 7 days: 6.3 / 4.6 of 20.4, a gain of 1.7 campaigns or 8% of runs;
  - every 14 days: 0.93 / 0.36 of 10.2, a gain of 6%;
  - every 28 days, close to the real pace: 0 / 0 of 5.1.

## Effect on the measurement

- **Accuracy:** a true hit reports the old verdicts. A repeat of an unchanged configuration would move by chance alone: resampling the 45 recorded flowai verdicts gives sd 2.6 solved of 45, 95% range -5 to +5 (probably low, since 3 reps per instance understate variance). Reuse removes that false delta.
- **Stability:** no added variance, but the old cell's luck is carried into every later comparison and never averaged out. Two versions sharing a cell are one measurement, not two.
- **Bias from an incomplete closure:** until a session opens a file outside the closure, its input is identical in both versions. After adding `.py` files, 1 of 69 recorded sessions saw outside content (95% upper bound 6.7%), so at most a few of 45 sessions could differ.
- **What it blinds:** a new skill or agent changes the listing, so it is caught. Not caught: IDE, bridge or service changes unless compared separately.
- **Drift limits reuse age.** Anthropic states that a dateless model ID is a fixed snapshot, but that serving infrastructure (router, safety classifiers, sampling logic) can change and cause minor behaviour differences (https://platform.claude.com/docs/en/about-claude/models/model-ids-and-versions). No recorded pair measures this drift. Proposed limit, a judgement and not a measurement: reuse freely to 30 days, to 90 days only after a passing sentinel, never across a Claude Code or bridge version change. The same limit should apply to the baseline cell, which is reused today with no age check and is 63 days old.

## Live probe

Reuse itself needs no live run; the open question is drift. Sentinel: the 5 instances bare Sonnet solved 3/3 in October, 3 reps, into a separate cells root.

```sh
for r in 1 2 3; do deno task benchmark pool2-run --arm baseline --rep $r \
  --pool scripts/benchmark/pools/codex-terra-medium.json \
  --instance geopython__pygeoapi-2338 --instance schemathesis__schemathesis-3933 \
  --instance schemathesis__schemathesis-3778 --instance tobymao__sqlglot-7457 \
  --instance zarr-developers__virtualizarr-979 \
  --out scripts/benchmark/runs/drift-sentinel --cells /tmp/drift-cells; done
```

- 15 sessions, about $3.6 (the same 15 cost $3.58 in October), 30-40 minutes with grading. Command read from the CLI options, not run.
- Before starting, compare the bridge and Claude Code versions with 0.81.0 and 2.1.280; a difference makes this a version test, not a drift test.
- Pass: 13 or more of 15 solved. Fail: 12 or fewer, then re-measure the baseline.
- Power: false alarm 4% at a true rate of 95%, 18% at 90%. It detects a 30-point drop with 87% probability, a 20-point drop with 60%. Smaller drift stays invisible.

## Verdict

- **Expected saving per campaign:** low $0, likely $0, high $9 (8%, only at a weekly cadence, before sentinel cost). On the campaigns really run since August: $0.
- **Evidence:** L1 for closure, history and avoided campaigns; L0 for drift.
- **Effort:** about 4 files, 150-200 lines with tests (`cells.ts`, `benchmark.ts`, `cells_test.ts`, a transcript audit). Estimate.
- **Wall-clock:** a hit saves the arm's 5.5 hours of rep time; a miss adds seconds.
- **Risk:** low for the hashes as extra provenance; medium for automatic reuse, because a wrong hit is silent.
- **Reversibility:** full; header fields are additive and `--force` bypasses the lookup.
- **Conflicts:** multiplies with methods that make a campaign cheaper (a hit then saves less). Any method that changes prompts, rules or installed files starts a new cell first. Installing fewer skills shrinks the listing and makes hits more frequent.
- **Recommendation: adopt with limits, as a correctness fix and not as a saving.** Record the installed and relevant hashes, the Claude Code version and the age; report a match, do not skip automatically. Do not count dollars for it in the combined plan.
