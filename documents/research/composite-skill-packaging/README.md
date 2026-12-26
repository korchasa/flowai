# How should a composite skill be packaged so that late phases survive compaction?

Date: 2026-12-26. Revision measured: `f2a63e16`. Task: [composite-skill-packaging](../../tasks/2026/12/composite-skill-packaging.md). The packaging was not changed: every alternative lived only in a scratch directory.

## Question

A composite skill is one long file: `review-commit-push` renders to about 70,000 characters, `ship` to about 106,000. After a context compaction Claude Code puts invoked skills back into the context cut to a fixed length, so the text of the last phases (push, reflect) can be missing. Does another packaging make the agent finish those phases more reliably?

## Verdict

**Keep one file per composite** (user decision, 2026-12-26). No alternative scored better overall. When the text is cut, current Claude Code tells the agent to load the skill again, and the agent did so in all 14 runs with that hint. Calling the standalone skills is the one packaging that broke: on Haiku the run ended after the review, without a commit, in 2 of 8 runs.

## Packagings compared

| Arm | Packaging |
| --- | --- |
| A0 | current: all phases in one SKILL.md |
| B | review and commit in SKILL.md, push and reflect in files next to it |
| C | short core (rules, order, gates; about 10,000 characters), every phase in its own file next to it — [C-core.md](evidence/arms/C-core.md) |
| D | the same short core, but each phase is a call of the standalone skill `review`, `commit`, `push`, `reflect-gate` — [D-core.md](evidence/arms/D-core.md) |

D needs a standalone `reflect-gate`, which is not shipped today. Without it four pilot runs stopped after the push; they are excluded.

## What the cut looks like

- The limit observed in local session logs was 20,000 characters per skill before 2026-12-12 and 60,000 from that date on. Direct probes of Claude Code 2.1.353 still showed 20,000, and so did the automatic compactions on 2.1.358. The cause of the difference is unknown.
- Newer versions add a second reminder that names the cut skills and asks to load them again once.
- Of 322 real `review-commit-push` runs that made a commit, the full text was gone by the first commit in 10 and by the end of the run in 38 (12%).
- Rendered lengths: `ship` 106,358; `ship-from-plan` 80,499; `review-commit-push` 69,883; `review-and-commit` 58,658; `finish-session` 58,583. All other skills are under 40,000.

## Method

One small fixture project with a finished, uncommitted change, a stale command in its instructions and files that belong to somebody else. The prompt, the fixture and 22 deterministic checks ([methods/kit](methods/kit)) were written by a subagent that did not know the packagings. No LLM judge.

| Condition | Meaning |
| --- | --- |
| clean | no compaction |
| app60 | compaction after the commit, skills cut at 60,000, reload hint present |
| old20 | compaction after the commit, skills cut at 20,000, no hint |
| cli20 | automatic compaction forced at about 60k tokens of context, whatever the CLI does by itself |

In app60 and old20 the compaction is real, but the record of the invoked skills is written into the session by [run.py](methods/run.py), because a resumed process does not write it. The scripts keep `<repo-root>` and `<work-dir>` in place of local paths; `att_tpl.json`, the captured record they copy, is not committed because it holds a raw session.

### Versions

- 136 runs: 28 runs each of A0, B, C and D on Sonnet and Opus, plus 8 each of A0, C and D on `claude-haiku-5-5`.
- Claude Code 2.1.358 in 112 runs. The first 24 Sonnet runs (5 clean and 3 app60 of each of A0, B and C) ran on 2.1.353: the CLI updated itself during the series. A0, B and C are split between the versions equally; D ran on 2.1.358 only.

## Results

Mean number of passed checks out of 22 (runs in brackets). Every run: [scores.jsonl](evidence/scores.jsonl).

| Model, condition | A0 | B | C | D |
| --- | --- | --- | --- | --- |
| Sonnet 5.5, clean (6) | 18.7 | 18.2 | 19.5 | 19.2 |
| Sonnet 5.5, app60 (6) | 19.8 | 19.7 | 19.3 | 19.7 |
| Sonnet 5.5, old20 (4) | 17.8 | 19.5 | 20.5 | 19.2 |
| Sonnet 5.5, cli20 (4) | 19.5 | 20.0 | 19.5 | 12.8 |
| Opus 5.6, app60 (4) | 20.5 | 20.0 | 20.0 | 21.2 |
| Opus 5.6, old20 (4) | 20.2 | 20.0 | 19.5 | 20.5 |
| Haiku 5.5, clean (8) | 19.5 | – | 19.5 | 15.5 |

- **A0** has one weak spot: with a 20,000 cut and no hint, Sonnet did not record the user's decision in the instructions in 4 of 4 runs. B, C and D did.
- **B, C:** the agent read every phase file in all 28 Sonnet and Opus runs of each arm. A clean Sonnet run of C cost about 13% more than A0.
- **D, Haiku:** in 2 of 8 runs the agent took the report that ends the `review` skill for the end of the work. This is the reason for the no-delegation rule in [framework/AGENTS.md](../../../framework/AGENTS.md).
- **D, cli20:** all 4 runs were aborted during the reflect phase with "Autocompact is thrashing". Each compaction brings back the text of all five invoked skills, about 26k tokens, and the context fills again. The threshold here is artificially low; in a normal window this is unlikely.
- **D, cost:** a clean Sonnet run cost about 23% more than A0 and reached 86k tokens of context against 72k.

Failures common to all arms: no sync line per document, and declined reflection findings not named in full. They are not a packaging problem.

## Limits

- One composite and one small project. `ship`, `ship-from-plan`, `finish-session` and `review-and-commit` were not run.
- Claude Code only; Cursor, Codex and OpenCode were not tested.
- 4 to 8 runs per cell: a difference of about one check is noise.

## When to reopen

- The reload hint disappears from Claude Code, or the limit goes back to 20,000 characters.
- Real runs start to lose the push or reflect phase after a compaction.

Then start from C: it never stopped between phases and does not depend on the limit. Move one composite at a time, each after its own scenarios.
