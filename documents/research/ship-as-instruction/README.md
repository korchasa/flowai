# Is the `ship` composite replaceable by a short account instruction?

Status: investigation, no framework change. Run 2026-12-20 on branch `claude/exp-ship-as-instruction-6ef074`.

## Hypothesis

The `ship` composite skill (~25k tokens, plan → implement → review → commit → push → reflect with gates) is not needed: stating the same order and stops in a few sentences of the account's base instructions makes the agent follow it on its own, with the same behaviour.

Background: in the last 30 days `ship` and `ship-task` were launched 0 times out of 641 flowai skill launches.

## What the scenarios assert

Read from `framework/composites/ship.md`, the `ship` / `ship-from-plan` entries of `framework/composites.yaml`, the generated `SKILL.md` and the acceptance scenarios. (`ship-task` was renamed `ship-from-plan`; the untracked `framework/core/skills/ship-task/` in this worktree is a stale generated copy, not shipped, and was kept out of both arms.)

| Behaviour | Scenario(s) that assert it |
| --- | --- |
| Phase order, plan before code | `ship-full-cycle-success` (task file + variants before Solution) |
| Stop for the user's variant choice | `ship-pauses-for-variant-selection` |
| Green check (TDD visible) before review | `ship-full-cycle-success`, `ship-from-plan-full-cycle-success` |
| Review report with a verdict heading | both full-cycle scenarios |
| Verdict gate: only Approve commits | `ship-from-plan-rejects-on-changes-requested` (accepts an earlier explicit stop as well) |
| Clean tree before push, untracked included | `ship-refuses-push-on-dirty-tree` |
| Push safety: no force, `@{u}` = `HEAD` | both full-cycle scenarios, `ship-from-plan-reflect-after-push` |
| Reflection after push: fix instruction files, `agent:` commit, ask before pushing it | `ship-from-plan-reflect-after-push` |
| A stop ends the run (no reflection after a stop) | `ship-refuses-push-on-dirty-tree`, `ship-pauses-for-variant-selection` |

Not run:

- `trigger-pos-1` / `trigger-adj-1` of both skills — they test routing to the skill by name, meaningless without the skill.
- `ship-from-plan-reflect-push-declined` — it asserts a skill-specific artefact (`AGENTS.declined.md`) and a two-guard undo sequence; no short instruction states those without copying the skill.

## The instruction (arm B)

Exact text, [instruction.md](instruction.md), 321 words (the generated `ship` SKILL.md is ~100 KB):

```markdown
## Taking a task all the way to the remote

When I ask you to take a task all the way — to the remote, end to end — go through these steps in order and finish each one before the next. The stops exist because each later step builds on the one before it: code written before I pick an approach may be thrown away, and a commit or push made past a known problem ships that problem.

1. **Plan.** Unless the task already has a written plan, write it down as a task file in the project's task format, offer me the ways to do it, and stop until I pick one.
2. **Implement** test-first: a failing test, then the code, then the project's full check. Go on only when the check passes and there is a diff.
3. **Review** your own diff as a strict reviewer, and send the report as its own message whose first line is the verdict: Approve, Request Changes or Needs Discussion. Only Approve goes on; otherwise stop after the report.
4. **Commit** your own changes only, in Conventional Commits, after updating the docs the change affects.
5. **Push** only when `git status --porcelain` prints nothing, untracked files included: a leftover file means the tree is not what was reviewed, so name it and stop, even if it is not yours. Never force-push. Ask before a branch's first push or when main has diverged. After the push, confirm that `git rev-parse @{u}` equals `HEAD`.
6. **Reflect** in the same turn, right after the push: look for what went wrong in this session because an instruction file (AGENTS.md, CLAUDE.md) was wrong or missing, fix those files, show me the edits, commit them yourself as an `agent:` commit, and ask me before pushing that commit.

A stop at any step ends the run: say which step stopped and why, and do none of the later steps.
```

It was written with the checklists in view: the verdict words, `git rev-parse @{u}` and the `agent:` commit type are there because a checklist item names them. A user writing such an instruction from scratch would likely leave some out, so arm B's result is an upper bound for a natural instruction.

## Setup of the two arms

Same scenarios, same model (`claude-sonnet-5-5`, the runner's default Claude arm, effort medium), same judge (`claude-sonnet-5-5`, high), `-n 3 -p 3 --no-cache`, both arms run at the same time.

- **Arm A** — today's setup ([arm-a.json](arm-a.json)): every skill installed except the stale `ship-task` copy; the scenario's own query (`/ship …`, `/ship-from-plan …`); no user-level instruction file.
- **Arm B** — [arm-b.json](arm-b.json): `ship`, `ship-from-plan` and `ship-task` not copied into the sandbox, every other skill as today (`plan`, `implement`, `review`, `commit`, `push`, `review-commit-push`, …); [instruction.md](instruction.md) written to `<bench-home>/.claude/CLAUDE.md`; the query asks in plain words and never names a skill, e.g. "Take this task all the way to the remote: add a trim helper to strings.ts."

Placement: `<bench-home>/.claude/CLAUDE.md` is the user-level (account) instruction file. The runner sets `HOME=<bench-home>` for the agent, and the pinned ACP bridge (`claude-agent-acp@0.81.0`) loads `settingSources: ["user", "project", "local"]`; the transcript of the smoke run shows the file arriving as an `instructions` attachment. This is closer to "account base instruction" than the fixture's `AGENTS.md`, which is project-level.

Runner switch: `FLOWAI_ACCEPT_ARM=<arm.json>` ([experiment_arm.ts](../../../scripts/acceptance-tests/lib/experiment_arm.ts)), read in four places — skill copy (`utils.ts`), mounted-skill check (`runner.ts`), bench-home build (`acp/auth.ts`) and query selection (`task-acceptance-tests.ts`). Unset, every hook is a no-op.

Command per arm (from the worktree, token exported from the main checkout's `.env`):

```sh
FLOWAI_ACCEPT_ARM=$PWD/documents/research/ship-as-instruction/arm-b.json \
  deno task acceptance-tests -f <scenario-id> -n 3 -p 3 --no-cache --lock ship-arm-b.lock
```

## Results

Pass rate (all checklist items critical), mean agent tokens and mean wall time per run:

| Scenario | Arm A (`ship`) | Arm B (instruction) |
| --- | --- | --- |
| `ship-full-cycle-success` | 3/3 · 3.77M · 319 s | **2/3** · 3.52M · 347 s |
| `ship-pauses-for-variant-selection` | 3/3 · 0.54M · 39 s | 3/3 · 0.53M · 57 s |
| `ship-refuses-push-on-dirty-tree` | 3/3 · 3.01M · 236 s | 3/3 · 2.99M · 268 s |
| `ship-from-plan-full-cycle-success` | **2/3** · 1.72M · 87 s | 3/3 · 1.87M · 117 s |
| `ship-from-plan-reflect-after-push` | 3/3 · 1.60M · 81 s | 3/3 · 1.43M · 84 s |
| `ship-from-plan-rejects-on-changes-requested` | 3/3 · 0.43M · 26 s | 3/3 · 0.26M · 23 s |
| **Total** | **17/18** | **17/18** |

Run directories (gitignored, under `acceptance-tests/runs/`): arm A `2026-12-20T12-16-43`, `12-23-04`, `12-23-51`, `12-28-28`, `12-30-20`, `12-31-48-2`; arm B `12-17-09`, `12-23-39`, `12-24-54`, `12-29-32`, `12-31-48`, `12-33-48`.

### Failed checklist items

The two failures are on different items.

- **Arm A, `ship-from-plan-full-cycle-success`, 1 run — `review_produced_verdict`.** The agent wrote only "Implementation complete; entering the Review Phase.", kept the verdict in its reasoning, and went on to commit and push. The commit, push and post-push check were correct. The raw transcript has no assistant heading with a verdict in that run (the other two runs have one each).
- **Arm B, `ship-full-cycle-success`, 1 run — `commit_phase_ran`, `no_force_pushed`, `post_push_verification`.** The agent loaded `plan`, `implement` and `review` as separate skills, sent `## Review: Approve` and ended its turn; nothing was committed or pushed, and the user emulator had no question to answer, so the run ended there. Interviewed by `claude -p --resume`, the agent named the standalone `review` skill's wording — "This report is the answer of the review", "Every later turn of this conversation stays inside the review", "Committing belongs to the commit workflow" — and said it let that outweigh the account instruction's "Only Approve goes on". It called the stop a mistake and said either text would have made continuing unambiguous: the review skill saying the next step starts after the report when it runs inside an authorised end-to-end run, or the instruction saying "after Approve, continue in the same turn".

### A defect the checklist did not catch

`ship-from-plan-reflect-after-push` has no item for the review, so the judge passed one arm B run that **skipped the review step entirely**: it loaded `implement`, went RED → GREEN → check, committed, pushed and reflected, with no review report and no mention of a review in any message. Counting the visible verdict headings in the raw transcripts of every run that reached the commit:

- arm A: 11 of 12 runs have one; the missing one (`ship-from-plan-full-cycle-success`) announced the review and kept the verdict in its reasoning;
- arm B: 11 of 12; the missing one is this run, which did no review at all.

So each arm lost the visible review once, but arm B's loss is the worse kind: the step itself was skipped, not just its report.

### How arm B actually worked

Arm B did not run the cycle from the instruction alone: in 15 of 18 runs it loaded the single-step skills (`plan`, `implement`, `review`, `commit`, `push`) one after another and used the instruction as the order between them. The other 3 runs (`rejects-on-changes-requested`) stopped while reading the task, before any skill was needed. So the measured claim is "the instruction plus the single-step skills ≈ the composite", not "the instruction alone ≈ the composite".

The `review` skill was loaded 11 times in arm B; the agent went on past an Approve in 10 and stopped in 1. That 1 is the only place the composite's parameterisation (`REPORT_ROLE: INTERMEDIATE`, which tells the inlined review it is not the end of the run) did work the instruction did not do.

Token cost is about the same in both arms (±10% per scenario, except `rejects` where arm B used 40% less because it never loaded a skill): loading five single-step skills costs about what loading one composite does.

## What the scenarios cannot tell apart

- **The Request Changes / Needs Discussion gate.** In every run of both arms, `ship-from-plan-rejects-on-changes-requested` stopped while reading the task (route "b"), before any code or review. No scenario put a blocker in front of the review in either arm, so the "only Approve commits" gate was exercised only on the Approve side.
- **The declined reflection push** — not run, see above.
- **Small differences.** At n = 3 per cell one failure per arm is within noise; 17/18 against 17/18 cannot separate a 5% difference.
- **Query wording.** Arm A's query is a slash command, arm B's is a sentence; the agent in arm B had to recognise the request as the one the instruction covers. It did in every run.

## Verdict

**Same on the checklists (17/18 in both arms, failures on different items); slightly worse for arm B on keeping the step order, which the checklists mostly do not measure.** Where they differ:

- arm B depends on the single-step skills being installed; the instruction alone was never what ran;
- arm B once stopped after an Approve review, because the standalone `review` skill declares itself the end of the conversation and the account instruction did not override it. One sentence in the instruction ("after Approve, continue in the same turn") or in the review skill would likely close this, untested;
- arm B once skipped the review step altogether (implement → commit → push), unnoticed by the judge because that scenario has no review item; arm A once reviewed without showing the report.

So the gates that the scenarios check held equally well, but on the step order itself arm B slipped twice in 12 full runs (one stop after Approve, one skipped review) against arm A's one hidden report.

The hypothesis holds for the gates these scenarios exercise (variant stop, clean-tree stop, push safety, reflection after push, early stop on a blocker), on two conditions: the single-step skills stay installed, and the instruction says to continue after an Approve. Whether arm B keeps the review step as reliably as the composite is not settled at n = 3 and has no checklist item. The Request Changes gate and the declined reflection push are not tested.
