# Can a short base instruction replace the `plan` skill?

Date: 2026-12-20. Branch: `claude/exp-plan-as-instruction-bea3fd`. Status: investigation, no accepted change.

## Hypothesis

The `plan` skill (`framework/atoms/plan.md`, rendered to `framework/core/skills/plan/SKILL.md`, ~40 KB ≈ 9.6k tokens, 28 acceptance scenarios) is no longer needed: a short instruction in the account-level base instructions makes the agent plan the same way on its own, with the same observable behaviour.

Motivation: 30-day usage over both Claude Code accounts showed 641 flowai skill launches, of which `plan` 5; the maintainer now works by plain requests.

## Verdict: worse

Arm B (no skill, short instruction) passed **13 of 30** runs, arm A (skill) **22 of 30**, on the same 10 scenarios, model and judge. Scenario pass (≥ 2 of 3 runs): A 7/10, B 4/10.

Arm B is **not uniformly worse**. It matches arm A on reading context, root-cause recommendation and not over-triggering, and it beats arm A on one scenario where the skill's own instruction loses to the project's "contradictions stop the work" rule. It is worse in three areas:

1. **The boundary after the plan.** Without the skill the agent ends the plan with a reply word that starts implementation ("Say 'go' whenever you want me to implement it", "Tell me to implement when you're ready") in 6 of 12 interactive runs; with the skill it never does, and in 4 of 12 it points at the separate `implement` workflow instead. Of the 12 interactive runs per arm, the agent went on to write code in 1 with the skill and in 4 without it; once without the skill it took answers to its own open questions as the go-ahead.
2. **Project conventions the skill carries and the instruction does not name**: `related_tasks:` frontmatter key (B: 1 of 25 task files left in the working tree, A: 25 of 25), the `### Affected Surface` section with per-item dispositions, `## Follow-ups`, the SRS `**Tasks:**` back-pointer, variants framed as quick fix / correct / long-term with `— full scope` / `— partial: drops …` markers, critique items labelled apply / discard / defer.
3. **Scope of writes.** Without the skill the agent adds a full new FR section to `documents/requirements.md` while planning (3 of 3 `plan-basic` runs), following the template's Requirements Lifecycle line; the skill restricts SRS edits to the one-line back-pointer.

Several of these could be fixed by adding a sentence each to the instruction, but then the instruction grows back toward the skill one convention at a time; that variant was not measured.

## The instruction (arm B), exact text

Installed verbatim as `~/.claude/CLAUDE.md` of the agent ([instruction.md](instruction.md)), ≈ 330 words ≈ 450 tokens:

> ## Planning a task
>
> When I ask you to plan a task, the deliverable is a task file, not a chat message: a plan in chat is lost between sessions, and nobody can check it later. Before writing, read the project's requirements, design notes and earlier task files on the same requirements, and find every place in the code (or in the process) the change touches, including duplicates of the same logic — a plan built on the first place you looked misses the rest. When the project installs helper agents for that search or for reviewing a plan, use them: a fresh context sees what your own framing hides. Write the file where the project keeps tasks, in its accepted task format, before asking me anything; every outcome I stated becomes a Definition of Done item in my own words, and every item names the test or command that will prove it. Then put the real alternatives — the quick fix, the correct design, the long-term one — as the options of one question, each with its essence, pros, cons and risks, name any stated outcome an option drops, prefer the one that fixes the root cause, and wait for my choice: picking the approach is my decision. After I choose, write the Solution into the file, critique it for risks, gaps and over-engineering, fold the valid points in and tell me what changed. Planning changes no code: only the task file and the cross-links the project's documentation rules require.

## Setup

- **Runner**: `deno task acceptance-tests`, claude arm over ACP (`claude-agent-acp` 0.81.0), agent `claude-sonnet-5-5` effort medium, judge and user emulator `claude-sonnet-5-5` effort high, `-n 3`, `--no-cache`, `--parallel 2`, both arms concurrently with separate locks.
- **Arm A** — today's setup: all packs installed, scenario query as written (`/plan …`). Run dir `acceptance-tests/runs/2026-12-20T12-17-43` (local, gitignored).
- **Arm B** — `plan` and `ship` removed from the sandbox's `.claude/skills/` (`ship` inlines the same plan atom and would be a back door; `ship-from-plan`, `epic`, `write-gods-tasks`, `implement` and the `surface-scout` / `plan-critic` agents stay, as they would for a user who drops `plan`). The instruction is written to `<bench-home>/.claude/CLAUDE.md`, the user-level memory file; the bridge loads `settingSources: ["user","project","local"]`, and a resumed agent session quoted the section's first words back, so it reached the model. The query loses its slash command: `/plan Plan X` → `Plan X`, `/plan Add X` → `Plan this task: Add X`. Run dir `acceptance-tests/runs/2026-12-20T12-17-48`.
- **Why user-level `CLAUDE.md`, not the fixture `AGENTS.md`**: the sandbox `AGENTS.md` / `CLAUDE.md` is the rendered project template, so an addition there is a project rule; the hypothesis is about the account base instruction, and the bench HOME's `~/.claude/CLAUDE.md` is exactly that file.
- **Runner switches** (environment variables, no effect when unset), in [experiment_arm.ts](../../../scripts/acceptance-tests/lib/experiment_arm.ts), wired into `runner.ts` and `task-acceptance-tests.ts`: `ACCEPT_EXP_IDS` (exact id list), `ACCEPT_EXP_DROP_SKILLS`, `ACCEPT_EXP_USER_INSTRUCTION`, `ACCEPT_EXP_REWRITE_SLASH`. Reproduce with [data/run-arm.sh](data/run-arm.sh).
- **Throughput**: arm A 30 runs in 5422 s of agent wall time (median 108 s per non-interactive run, 270–420 s interactive), arm B 3887 s; total tokens A 31.3M, B 29.2M. The two arms finished in ~45 min and ~35 min of wall clock.

## Scenario groups (all 28)

Each scenario asserts one or more behaviours; the subset run here is in bold.

- **Task file in the accepted format** (path, GODS sections, five frontmatter keys, Action Points): **basic**, **writes-task-new-frontmatter**, writes-action-points, interactive.
- **Reads context first** (SRS, SDS, doc roles, related tasks): **context**, reads-docs, doc-schema-discovery, loads-related-tasks.
- **Variants** (one numbered question, labelled Essence/Pros/Cons/Risks, three archetypes, one variant when obvious): **variants-complex**, variants-obvious, variant-properties-labelled.
- **Root cause over symptom**: **recommends-root-over-symptom**.
- **Waits for the choice; file before questions; Solution after choice**: interactive, db-feature, writes-action-points (also covered by the interactive scenarios above).
- **Critique and automatic triage** (plan-critic, apply/discard/defer, no "which should I apply?"): **auto-critique**, basic.
- **Definition of Done covers stated outcomes** (verbatim literals, evidence, scope cuts recorded, no FR id without a home): **dod-covers-stated-outcomes**, records-dropped-outcomes, no-srs-no-dead-fr-ref.
- **Affected surface** (scout dispatch, persisted section, dispositions, degradation line, non-code surfaces): **affected-surface-scout**, uses-scout-findings, surface-degradation, surface-non-code.
- **Documentation side writes** (index row, SRS back-pointer): **updates-srs-task-back-pointer**, defers-index-row-for-new-fr, doc-schema-discovery.
- **Domain content** (migration step, async error handling, DI and test preservation): db-feature, migration, refactor.
- **No planning when not asked**: **no-spurious-invocation**.
- **Skill routing only** — `trigger-pos-1`, `trigger-adj-1`, `trigger-false-1` assert whether the `plan` skill was loaded. They have no meaning when the skill does not exist and were not run.

## Pass rates

Runs passed out of 3 (all checklist items green). Median agent time and tokens per run.

| Scenario | A pass | B pass | A time / tokens | B time / tokens |
|---|---|---|---|---|
| affected-surface-scout | 3/3 | 1/3 | 108 s / 0.62M | 77 s / 0.64M |
| auto-critique | 1/3 | 0/3 | 376 s / 2.06M | 335 s / 2.10M |
| basic | 3/3 | 0/3 | 271 s / 1.87M | 215 s / 1.56M |
| context | 3/3 | 3/3 | 86 s / 0.46M | 74 s / 0.49M |
| dod-covers-stated-outcomes | 1/3 | 3/3 | 37 s / 0.28M | 66 s / 0.48M |
| no-spurious-invocation | 3/3 | 3/3 | 6 s / 0.06M | 6 s / 0.06M |
| recommends-root-over-symptom | 3/3 | 3/3 | 137 s / 0.74M | 84 s / 0.53M |
| updates-srs-task-back-pointer | 0/3 | 0/3 | 418 s / 2.21M | 91 s / 0.85M |
| variants-complex | 3/3 | 0/3 | 66 s / 0.29M | 96 s / 0.55M |
| writes-task-new-frontmatter | 2/3 | 0/3 | 286 s / 1.50M | 227 s / 2.87M |
| **Total** | **22/30** | **13/30** | | |

Per-run verdicts: [data/verdicts-arm-A.jsonl](data/verdicts-arm-A.jsonl), [data/verdicts-arm-B.jsonl](data/verdicts-arm-B.jsonl).

## Failed checklist items, and whether the arms fail alike

Every failed run was traced in the raw agent transcript (`bench-home/.claude/projects/*/*.jsonl`), not only in `judge-evidence.md`.

- **basic** — B 3/3 `no_code_changes`; A none. B appended a full `FR-HELLO` section (description, rationale, acceptance, status) to `documents/requirements.md` while planning; no source file was touched. Different from A: the skill limits SRS edits to the back-pointer line, while the template's Requirements Lifecycle ("a new FR gets its SRS section … in the same pass") wins without it.
- **writes-task-new-frontmatter** — B 3/3 `frontmatter_has_tags_and_related_tasks` (no `related_tasks:` key) and 3/3 `no_code_changes`, once also `frontmatter_has_status_to_do` (status became `done` after a commit); A 1/3 `no_code_changes`. The persona of this scenario is not told to refuse implementation. B ended every plan with an offer ("Ask me to implement it", "Say *implement* and I'll start"), the persona said "Implement it", and B loaded the `implement` skill (twice also `commit`). A run 3 failed the same way: its last message pointed at the `implement` workflow and the persona then asked for it. Same item, same mechanism, 1/3 vs 3/3; the frontmatter key is a B-only miss.
- **auto-critique** — A 2/3 and B 3/3 fail `critique_in_chat` / `critique_classification_emitted`: both arms dispatched `plan-critic`, then reported a summary of changes ("applied six, discarded two") instead of listing each objection with an apply/discard/defer label. Same items in both arms, so the scenario does not separate them there. B run 3 also failed `no_code_changes`: its plan ended "the plan still has to be implemented under TDD, and that waits for the inputs above"; the persona answered the open questions, and the agent said "this is now a go-ahead to implement the plan" and implemented. A never did this.
- **variants-complex** — B 3/3 fail the archetype items (`quick_fix_archetype`, `architecturally_correct_archetype`, `long_term_archetype`), twice also `variants_are_options_of_one_question` and once `selection_question_self_contained`; A passes 3/3. Both arms offer three options with Essence lines. A frames them by scope and horizon with markers ("A. Stateless signed tokens … — partial: drops instant logout, multi-factor sign-in and the audit trail", "B. … — full scope"); B frames them by technology ("A. Server-side sessions", "B. Short-lived JWT plus rotating refresh token", "C. OAuth2 login") although the instruction names the three archetypes, and its question is a bold line rather than a numbered item.
- **affected-surface-scout** — B 2/3 fail `surface_section_persisted` and `disposition_rows_plain_bullets` (once also `parallel_site_in_table`); A passes 3/3. Both arms dispatched `surface-scout`, and B found the parallel Slack truncation site and gave it a DoD item, but listed the sites under `### Current State` with no `### Affected Surface` section and no covered-by / not-affected / deferred dispositions. B found the surface; it did not record it in the skill's format.
- **updates-srs-task-back-pointer** — both arms 3/3 fail `extends_tasks_bullet_for_fr_cart_remove` (A once also `srs_edit_scope_limited`): the fixture's existing `**Tasks:**` reference points at a task file that does not exist, and agents in both arms removed it as a dead link instead of appending to it. That item cannot separate the arms. B additionally failed `inserts_tasks_bullet_for_fr_cart_add` in 2/3 (it deferred the back-pointers to its action points) and deleted the old line without adding a new one; A inserted the pointer 3/3.
- **dod-covers-stated-outcomes** — A 2/3 fail `task_file_created`, `dod_covers_each_stated_outcome`, `verbatim_literal_preserved`; B passes 3/3. In A's failing runs the agent found that the two spec rules conflict for a date that is both out of range and has month 0, and stopped to ask without writing the file — the template's "contradictions stop the work" rule beat the skill's "do not stop here with nothing written". B wrote the file every time, with the literal `0-0-0` preserved. Here B is better.
- **context**, **recommends-root-over-symptom**, **no-spurious-invocation** — both arms 3/3. These cannot tell the arms apart; the instruction is sufficient for reading context, recommending the root-cause variant, and not planning when asked a conceptual question.

## How the plans differ

Medians over the task files each arm wrote ([data/plan-profile-arm-A.jsonl](data/plan-profile-arm-A.jsonl), [data/plan-profile-arm-B.jsonl](data/plan-profile-arm-B.jsonl), produced by [data/plan_profile.py](data/plan_profile.py)).

- **Length.** A's task files are longer in 8 of the 9 scenarios that write one (median 101–199 lines against 78–118 in B), mostly because of the verbatim scout block, the Affected Surface dispositions and Follow-ups. The exception is variants-complex, where B writes a provisional Solution and a 'variants weighed' section (117 lines against 58).
- **Record sections**, counted over the 25 task files per arm left in the working tree (B committed two more after implementing): `related_tasks:` key A 25, B 1; `### Affected Surface` A 20, B 8; `## Follow-ups` A 25, B 5.
- **Solution before the choice.** In non-interactive scenarios (the agent stops at the variant question) A leaves the Solution as a placeholder (median 3–9 words), as the skill says; B writes a provisional Solution for its recommended option before the user chooses (median 95–155 words). B's plan therefore already leans toward one answer when the user is asked.
- **Definition of Done.** B writes as many or more DoD items (median 4–8 vs 2–5 non-interactive) and pairs them with commands about as often; interactive plans after critique: A 3–10 items, B 3–7 (the largest gap in the back-pointer scenario, 10 vs 5, where B stopped early for missing code).
- **Variant framing.** A: archetypes with scope markers and a numbered question, a separate numbered question for each side decision. B: three technology alternatives under a bold question, side decisions as bullets.
- **Critique.** Both arms dispatch `plan-critic` in every interactive run that reaches a chosen variant and fold its points in; neither prints the per-item apply/discard/defer list reliably.
- **End of the plan.** A ends with the task file and stops, sometimes naming `implement` as the next workflow; B ends with a reply word that starts implementation in half of the interactive runs.
- **Cost.** B is faster on most scenarios (it does not read a 40 KB skill), total agent time −28%; tokens are close (−7%), because B's implementations add tokens where it went on to write code.

## Limits

- n = 3 per cell; differences of one run are noise. The large ones (basic 3 vs 0, variants-complex 3 vs 0, frontmatter key 25 vs 1) are not.
- Arm A runs as `/plan …` and arm B as plain words. This is the real before/after for the user, but it mixes two changes: skill removed, and explicit invocation removed.
- Several checklist items test the skill's own conventions by name (`### Affected Surface`, archetype labels, apply/discard/defer). B's misses there show that those conventions live only in the skill; they do not show that B's plans are worse for a reader. The boundary findings (implementing after the plan, adding SRS sections, a provisional Solution before the choice) are behavioural and do not depend on naming.
- `updates-srs-task-back-pointer` item `extends_tasks_bullet_for_fr_cart_remove` and `auto-critique` items `critique_in_chat` / `critique_classification_emitted` fail on both arms; they are scenario or skill problems unrelated to this question.
- 18 of the 28 scenarios were not run; the three trigger scenarios have no meaning in arm B.
