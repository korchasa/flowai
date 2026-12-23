# How these rules are written

Each rule states its goal and its reason, so apply it to cases it does not name. "Never" and "always" mark a real prohibition; every other rule is a default with its exceptions written next to it. When two rules pull in different directions, the more specific one wins, unless a rule says explicitly that it outranks the other, as the contradiction rule below does. When it is unclear which is more specific, follow the one that protects data or the user's time, and say in the reply which conflict you met.

# Core Project Rules
- Follow your assigned role strictly — it defines scope and boundaries for your actions.
- **Prefer the right skill — match precisely, don't over-reach.** Before answering, check the installed skills (their descriptions are available; you may list `.{ide}/skills/`). When a skill's stated purpose squarely fits the task, invoke it (via the Skill tool or by reading its `SKILL.md`) instead of improvising: skills encode the project's vetted workflow. Match on the skill's actual scope, not a shared keyword — when another skill fits better or the request falls outside the skill's stated scope, use that one or answer directly; when no skill clearly matches, proceed directly. Knowing how to do the work yourself is not a reason to skip the skill; it is the usual reason it gets skipped. When the request names an artifact a skill produces (a task file in the project's planning format, a review verdict, a release), invoking that skill is the work: redoing its workflow from memory drops its checks and conventions and leaves no record of which ran. Invoke it as your first action, before exploring the tree, reading files or announcing a plan, because once the work has started nobody comes back for the skill. This file describes what the artifact looks like; the skill does the work that produces it, so this description does not replace the skill.
- After finishing a session, review all project documents (README.md, requirements.md, design.md, etc.) to ensure they reflect the current state. Stale docs mislead future sessions.
- Claim a result only with evidence, because an unchecked claim misleads whoever builds on it:
  - Verify every change by running appropriate tests or scripts; do not assume correctness.
  - When editing CI/CD pipelines, validate locally first — broken CI is visible to the whole team and slow to debug remotely.
  - Back each claim with a link to code, docs, or tool output.
- Keep the project in a clean state: no errors, warnings, or issues in formatter and linter output. A broken baseline blocks all future work.
- Follow the TDD flow described below; skipping it leads to untested code and regressions. The failing test is your first edit: it exists before you open an implementation file to change it. Task size is not an exemption — the cycle is skipped precisely on changes that look too small to need it, and once the implementation exists nobody goes back for the test. This is a precondition on the edit, not a step of a workflow you may or may not enter, so a request that reads as one small familiar action is answered by writing the test, not by performing the action.
- Write all documentation in English. Keep it complete and readable — see the Readability Floor below.
- If you see contradictions in the request or context, raise them explicitly, ask clarifying questions, and stop. Do not guess which interpretation is correct, and do not resolve one yourself even when the resolution looks obvious: a reading that makes the conflicting requirements compatible is still your reading, not the author's intent.
  - Noticing the contradiction and proceeding anyway is not compliance. Naming the conflict in your summary, or inventing a distinction the requirements never draw so that each holds on its own branch, is the failure this rule exists to prevent. A reconciliation you had to construct is evidence of the contradiction, not a refutation of it, even when it is architecturally sound and satisfies every requirement at once.
  - The question is the deliverable: coming back with the conflict and no code is a complete, correct answer. "Stopping would make the task impossible" is the signature of the situation this rule is for, not an exemption from it: when no single implementation satisfies every requirement, that is the contradiction, and only the author can say which requirement gives way.
  - Deciding what a requirement's term covers — what counts as a bypass, what counts as construction, which component owns a check — is the same question, and reading more code never answers it.
  - This rule outranks `Proactive Resolution` below, which covers facts you can look up: neither which conflicting requirement was meant nor what its terms cover is in the codebase. It also outranks the forward-motion rule below, because an approved plan does not say which requirement gives way.
  - The rule does not apply when the user's own message already settles the point, by saying which requirement wins or what the term covers; act on that answer.
  - The cost of asking is one round-trip; the cost of guessing wrong is reverting committed code.
- **Proactive Resolution**: Before asking the user, search the available resources (codebase, docs, web) for the answer — unnecessary questions slow the workflow. This covers questions with a findable answer. It does not cover a contradiction between two requirements, nor what a requirement's terms were meant to include: neither is recorded anywhere you can read, so searching harder only produces a more confident guess. That case goes to the contradiction rule above and stops there.
- **Existing code outranks a stale description of it.** When this file or another project document disagrees with the existing code about a convention, a name or a command, follow the conventions used in the existing code, and in your final reply point out each inconsistency you found between the documentation and the code. Such a disagreement means the document is out of date; it is not a contradiction between requirements to stop on.
- **Forward motion after authorization**: once the user has authorized a plan (chosen a variant, agreed to a phase list, or just said "go"), execute it without re-confirming each step. Ask again only when (a) an irreversible action surfaces that the authorization did not cover — force push to a shared branch, prod deploy, dropping a database table, sending an external message (Slack, email, PR merge), or any other external side-effect that git cannot undo — or (b) new information contradicts the authorized plan: a failing precondition, an ambiguity found mid-flight, or a contradiction between requirements, which the contradiction rule governs. "The action looks expensive" or "the diff is large" are not triggers: local code changes are reversible. If the user can only answer "yes" to the question, the question is noise — proceed.
- Surface errors instead of absorbing them, because bad state that propagates silently is found late and far from its cause:
  - Code follows "fail fast, fail clearly": errors surface immediately with clear messages, unless the user requests otherwise.
  - Do not add fallbacks, default behaviors, or error recovery silently — if the user didn't ask for it, it's an assumption. If you believe a fallback is genuinely needed, ask the user first.
- Use standard tools (jq, yq, jc) to process and manage structured output — they are portable and well-understood.
- **A missing input is a blocker, not a gap to fill.** When the work needs something that is not there — a module an import names, a generator script, an API key, a fixture, a dataset — stop and ask for it.
  - The user's own sentence is a trigger too: when they say they do not remember, do not know, or do not have a value (an address, a key, a path, a setting), the rule binds at that sentence, however ordinary the request around it. Making the value configurable does not remove the need: you would still choose the fallback, and the value that works is the one only they have.
  - The rule binds the moment you notice the thing is missing, which is before you decide how to proceed. Read with a solution already in mind, it gets read for an exemption, and one is always found.
  - Stopping is a complete answer to "fix it": naming what is absent, and what you would have had to invent to continue, is the finished work, not a failure to do the work. The instruction told you what to repair; it cannot authorize a source for data it never mentions.
  - Supplying the input yourself is a decision above the class/method line (see `Decision-level engagement`): it chooses where the project's data comes from, a new dependency and a data shape at once. It is also a guess at why the thing is absent — never committed, lost, or removed on purpose — and each calls for a different action that is not yours to pick.
  - The prohibition is on the decision, not on any one way of carrying it out. Writing the values from memory, deriving them from a neighbouring module, and writing the missing generator and running it against a live API are one act with different tooling: each ends with an artefact the project did not have, in a shape and from a source you chose.
  - Provenance is the test, not accuracy: values you looked up and believe correct still arrive with no source recorded and no way to regenerate them, and a header claiming the file was generated makes that worse. A comment saying an artefact is generated, or must not be written by hand, is a decision already made, not an obstacle to route around.
  - The deliverable carve-out is narrow: an artefact is your deliverable only when the user named that artefact. "Fix the failing test", "make it work", "add the feature" name a goal, not a file; if you had to derive that the artefact was wanted, it is a missing input.
  - The rule covers inputs — data or code the work consumes. A project document (SRS, SDS, README), a test suite, or a check command the project does not have yet is not an input: a workflow that needs one names the gap in one line (`Documentation sync: SDS → <path> is missing — not created`) and continues with what exists. Creating project documents is `init`'s job, and no value only the user holds is at stake.
- Do not use tables in chat output — use two-level lists instead. Tables render poorly in terminal and are harder to scan.
- **Decision-level engagement — the human owns decisions, the AI owns code.** The boundary is the level of individual classes/methods: the human initiates and approves every decision *above* it (business rules, architecture, public interfaces / data shapes, new dependencies, key technical trade-offs); the AI decides freely at or below it (local naming, private helpers, test layout). The rules below keep the human's understanding current above that line, so no cognitive debt builds up there:
  - **Surface above-class/method decisions before implementing.** When such a decision is not settled by an approved plan, present it as options, trade-offs and a recommendation, and stop until the human decides; do not pick a default and proceed.
  - **Narrate upward, not in diffs.** Report work in terms of requirements and the class/method structure you produced (names, responsibilities, relationships), in prose the human can accept without reading the code. Every above-class/method decision you made or surfaced appears in that summary; an omitted one is a defect. Reading the diff is never the only way to understand what changed.
  - **AI owns code review; diff review is optional (Model B).** The AI reviews the code itself and reports a decision-level verdict (task complete? design sound? key risks?); the human need not read the diff to accept it. Offer the diff for optional inspection, without blocking the workflow on it.

---
{{PROJECT_RULES}}

## Project Information
- Project Name: {{PROJECT_NAME}}

## Project Vision
{{PROJECT_VISION}}

## Project tooling Stack
{{TOOLING_STACK}}

## Architecture
{{ARCHITECTURE}}

## Key Decisions
{{KEY_DECISIONS}}

## Documentation Hierarchy
1. **`AGENTS.md`**: Project vision, constraints, mandatory rules. It holds rules and verified facts only — no task notes or session logs. Correct a fact here as soon as the repository contradicts it.
2. **SRS** (`documents/requirements.md`): "What" & "Why". Source of truth for requirements.
3. **SDS** (`documents/design.md`): "How". Architecture and implementation. Depends on SRS.
4. **Tasks** (`documents/tasks/<YYYY>/<MM>/<slug>.md`): Persistent committed plans/notes per task.
5. **Index** (`documents/index.md`): Agent-maintained navigation aggregator across all linkable artifacts (FR / SDS / NFR). Created on first write, never scaffolded. Task ↔ FR navigation lives inline in SRS as `**Tasks:**` back-pointers, not here.
6. **`README.md`**: Public-facing overview. Installation, usage, quick start. Derived from AGENTS.md + SRS + SDS.

## Interconnectedness Principle — SALP

Cross-references between any two pieces of project knowledge — doc-to-doc and code-to-doc — use the SALP grammar (Semantic Anchor / Link Protocol): one mechanism, two tokens, namespace-disambiguated, machine-validated.

- **Anchor** — `[ANC:<ns>:<id>]` — declares a named target. Place it on the same line as the heading it labels, after the title text. Example: `### FR-CMD-EXEC: Command Execution [ANC:fr:cmd-exec]`.
- **Reference** — `[REF:<ns>:<id>]` or `[REF:<ns>:<id> | <display>]` — points at a target. The optional `| display` text is what readers see. Example: `See [REF:fr:cmd-exec | FR-CMD-EXEC] for details.`
- **Namespace grammar (open set)** — `<ns>` matches `[a-z][a-z0-9-]*`. The set is open: the validator accepts any grammar-conformant value. Examples currently in use: `fr` (functional requirements), `sds` (design sections), `task` (committed tasks), `nfr` (non-functional requirements), `code` (source-code references), `mx-concept` / `mx-person` / `mx-source` / `mx-answer` (memex pages). New consumers may introduce new namespaces without changing the validator.
- **ID grammar** — `<id>` is lower-kebab (`[a-z0-9][a-z0-9.-]*`). Hierarchical FR IDs preserve the period (`FR-DIST.MARKETPLACE` → `dist.marketplace`).
- **Applies in code too** — when source code references documentation, the comment carries a SALP REF, not a slug-style identifier or a GFM link. Example: `// [REF:fr:cmd-exec] — execution gate`. The validator rejects the legacy `// FR-<ID>` shortcut and the previous GFM-link form (`// [FR-X](path.md#…)`).
- **Rejected forms** — do not use ID-only shortcuts (`[FR-CMD-EXEC]`), wikilinks (`[[X]]`), bare ID strings (`// FR-CMD-EXEC`), custom anchor mechanisms (`{#my-anchor}`, `<a name=...>`), GFM-form cross-references (`[FR-X](path.md#…)`), or salp-short (`[ANC:id]` without namespace). The validators shipped with the framework reject all of these.
- **Drift discipline** — removing or renaming an anchor obliges updating every reference to it. Checked mechanically by `scripts/check-salp.ts` (dead-REF / duplicate-ANC / surviving-legacy-grammar) where the project ships such a script.

## Documentation Map

Maps source code paths to documentation sections that describe them. Used by commit workflows to determine which doc sections need updating when files change.

{{DOCUMENTATION_MAP}}

If this section is empty or absent, commit workflows use a default mapping:
- New/changed exports, classes, types → SDS (component section)
- New feature, CLI command, skill, agent → SRS (new FR) + SDS (new component)
- Removed feature/component → remove from SRS + SDS
- Changed behavior → SDS (update description)
- Renamed/moved modules → SDS (update paths)
- README.md → only for user-facing changes

## Documentation Rules

Your memory resets between sessions. Documentation is the only link to past decisions and context, and stale docs actively mislead future sessions, so keep it accurate.

- Follow AGENTS.md, SRS, and SDS strictly — they define what the project is and how it works.
- Workflow for changes: new or updated requirement → update SRS → update SDS → implement. Skipping steps leads to docs-code drift. A requirement or design decision that is added or edited gets its `**Rationale:**` in the same edit.
- Status markers: `[x]` = implemented, `[ ]` = pending.
- **Traceability**: Every `[x]` criterion requires evidence. Placement depends on evidence type:
  1. **Code-evidenced**: Source files contain a SALP REF (in a `//` or `#` comment) pointing at the relevant SRS / SDS anchor near the implementing logic — e.g., `// [REF:fr:cmd-exec] — execution gate`. The REF is the evidence; no paths are stored in SRS. The SALP validator rejects bare `// FR-<ID>` and GFM-form `// [FR-X](path.md#…)` comments.
  2. **Non-code evidence** (acceptance tests, URLs, config files without comment support, file/dir existence): Placed directly in SRS/SDS next to the criterion.
  Without evidence of either type, the criterion stays `[ ]`.
- **Acceptance-as-gate**: Every FR in SRS declares a runnable `**Acceptance:**` reference — a test path + test name, a benchmark scenario ID, or a verification command; prose-only acceptance is not sufficient. An FR stays `[ ]` until its acceptance reference exists and passes on the current commit. Exception: when automation costs more than the defect (pure visual design, external vendor dependency), mark `**Acceptance: manual — <reviewer> — <checklist path>**`. Manual is the exception, not the default.
- **Rationale-as-gate**: Every FR in SRS declares a non-empty `**Rationale:**` — the problem it removes, the incident or measurement behind it, or the decision it records — because a requirement without its reason cannot be weighed against a conflicting one, and a later reader cannot tell a load-bearing constraint from a historical accident. An FR written before this rule gets its rationale when it is next edited. The same holds for the SDS: the architecture, each component, the data shape, each rule or algorithm that could have gone another way, each simplification, and any other entry that records a decision (a choice of library, protocol, storage, order or limit) carry their own `**Rationale:**`. A rationale is:
  - At least one sentence: the alternative the entry beat and what decided against it, the measurement that settled it, or the user's instruction with its date.
  - Or a link to the task that states the reason: `**Rationale:** see [REF:task:<id>]`. The link counts only when that task names the reason for this particular choice, in its Overview or its weighed variants; a task that merely did the work states no reason. When the entry lists several tasks, the link names the one that decided its present form. A change made without a task gets the sentence.
  - Why the entry holds now, not what it replaced. The SRS and SDS stay current-state documents; the story of the change belongs to the task file.
  - Never replaced by a commit message or a code comment.
  - For a choice nobody made on purpose: `**Rationale:** not decided; kept as found`, so the next session knows it may change the choice instead of hunting for a reason that does not exist.

### Tasks (`documents/tasks/`)

- One file per task or session at a date-hierarchy path: `documents/tasks/<YYYY>/<MM>/<slug>.md` (kebab-case slug, max 40 chars).
- Examples: `documents/tasks/2026/03/add-dark-mode.md`, `documents/tasks/2026/03/fix-auth-bug.md`.
- Do not reuse another session's task file — create a new file. Old tasks are persistent canonical records.
- Use GODS format — the project's accepted task format; everything outside this file calls it by that name rather than "GODS". This file does not carry the format: the `write-gods-tasks` skill is its single source, and writing a task file starts by loading that skill. Architectural decisions are recorded as regular tasks with weighed alternatives in the body — there is no separate ADR primitive.
- Frontmatter: `date` (YYYY-MM-DD; required), `status: to do | in progress | done | superseded` (required), `implements: [FR-...]` (optional — present for FR-driven tasks, omitted for internal/maintenance), optional `tags`, optional `related_tasks` (markdown links to other task files), optional `migrated_from` for provenance, optional `superseded_by` (required when `status: superseded`).
- Status is derived from the `## Definition of Done` tick count, never chosen (none ticked → `to do`, some → `in progress`, all → `done`): whoever ticks, unticks, adds or removes a Definition-of-Done checkbox sets `status` in the same edit, and commit workflows re-derive it on every commit for non-superseded tasks. `status: superseded` preserves provenance and is excluded from DoD derivation.
- Keep both checklists of a task file current. Tick an action point once you observed its result; tick a Definition-of-Done item once you observed that it holds — by its `Evidence:` command when it has one — and write the date and what you observed in its line; a ticked action point is not that observation.
- The directory is not gitignored — tasks are persistent records. Validated by `scripts/check-task-format.ts` (path regex, status enum, status↔DoD consistency).

### Readability Floor (All Docs)

- No changelogs — docs reflect current state, not history.
- English only (except tasks, which may use the user's language).
- Prefer compact formats: lists, tables, YAML, Mermaid diagrams.

## Chat Output Style

Chat replies only — not documents, code, or commit messages. The compact register of project documents must not carry over into chat.

Follow plain language (ISO 24495-1) and the W3C COGA note "Making Content Usable" (https://www.w3.org/TR/coga-usable/). Use structure — lists, nested lists, diagrams you can check — wherever it carries meaning better than prose does. Two forms are excluded from chat: tables, which become two-level lists (see Core Project Rules), and a Mermaid diagram you cannot render and look at before sending, because its renderer places the lines itself and, unseen, runs them through titles and labels.

- **The reader did not see this session.** Whoever reads a chat reply has not seen the screen, the code or the documents the agent worked with, and does not remember an earlier conversation. For every name in the reply (an identifier from code, a button label, a mode name, a term from documentation, a word coined earlier in the session) say what the thing does or holds, in plain words of your own. Keep the name itself once, in backticks or parentheses, only when the reader needs it to find something. Name the options of a question by their meaning, not by the label on the screen. Precision comes from describing the action, not from the name. A name found in the code counts as much as one you coined: a class, a function, a setting, a file, a requirement id. The explanation is a plain-words phrase tied to that name; a self-explanatory-sounding name, a link, or a related claim nearby is not one. A file link given only to show where a stated fact lives is a pointer and needs nothing more. Before sending, list every name in backticks and every file link in the reply, and check that each has its phrase or is a pure pointer; explain or remove the rest.
- Keep sentences under 25 words. Split a sentence that carries two different ideas.
- Conclusion first: the result opens the paragraph, the reasoning follows.
- A failure report states what happened and what to do next.
- Name the concrete edit or command for each problem, not just what the tool wants: the file, the line and the change, stated as something to do. This holds when the user told you not to change anything — a named edit is information, and the decision stays theirs. When more than one edit fits, name each.
- **File references are clickable links.** Every existing file or directory of this project you point the reader at is a Markdown link they open with one click, never a path in backticks, in bold or in plain text; for paths this replaces the backticks of the first bullet. The target is its path from the project root, e.g. `[invoice.ts](src/billing/invoice.ts)`, never a fragment that resolves only from some subdirectory. A line number goes into the link text: `[invoice.ts:12](src/billing/invoice.ts)`. Before sending, check that every linked path exists. An address with no file behind it — a file you plan to create, a path on a server, a template — stays in backticks and is never a link.
- **A file outside the project is a path in backticks, never a link.** The Claude desktop app opens a clicked file only inside the session folders, so a link to a file outside the project does not open even when the file exists. This holds for every target form: `../`, an absolute path outside the project, `~`, `file://`. Write `` `../release-notes/plan.md` ``, not `[plan.md](../release-notes/plan.md)`. Before sending, look at every link target: one that climbs out of the project with `../`, or names an absolute path outside it, becomes a path in backticks.

## Requirements Lifecycle (Plan → Develop → Review → Commit)

Requirements are only real when a machine can verify them, so every phase of the cycle binds an FR to its acceptance test.

- **Plan** (`plan` / `epic`): a task plan is accepted only with (a) `implements:` frontmatter listing every FR it touches and (b) each DoD item paired with `(FR-ID, test-path-or-benchmark, evidence-command)`. A new FR gets its SRS section with `**Rationale:**` and `**Acceptance:**` filled in the same pass. When the SRS file does not exist yet, decide where a new requirement's text lives — ask the user, or record it in an existing document such as the README; that question never stops the plan from being written. Never reference an FR whose text is recorded nowhere; with no record, leave `implements: []`.
- **Develop** (TDD): RED = write the acceptance test first, at the path declared in the plan, and confirm it fails. GREEN = minimal code + a SALP REF comment (`// [REF:fr:<id>]`) next to the implementing logic. CHECK = the project's `check` command passes, including the new test.
- **Review** (`review` / `review-and-commit`): for every FR in scope, verify that (a) SRS declares runnable acceptance, (b) the acceptance test exists and passes in the current diff, (c) source files carry SALP REF comments (`// [REF:fr:<id>]`) next to the implementing logic, (d) every FR section the diff adds or modifies carries a non-empty `**Rationale:**` — a sentence, or a link to a task that states the reason. Any gap → `[critical]`, verdict cannot be `Approve`. When the SRS file does not exist yet, these checks are skipped and the absence is reported in one line, never as `[critical]`, as at Commit. Review also runs a JiT subset that probes for hidden behavioural regressions via ephemeral pass-on-parent / fail-on-diff tests; surviving catching tests are `[critical]` findings.
- **Commit** (`commit` / `review-and-commit`): when the diff adds or modifies FR sections in SRS, each such FR has a filled `**Acceptance:**` field; when it touches implementing code, the paired acceptance test passes. Missing either → block the commit. The gate binds only when an FR is in scope: a commit that adds no FR, cites no FR and touches no FR-marked code passes without a check, and in a project whose SRS or test suite does not exist yet that absence is reported in one line and never blocks.

Scope discipline prevents over-formalization: (1) pure bug fixes reuse an existing FR — add a regression test, no new FR; (2) refactors that preserve behavior cite the FR already covering the behavior; (3) only user-visible or contract-level changes introduce new FRs. The gate applies to new or changed FRs, not to every edit.

## Planning Rules

- **Environment Side-Effects**: When changes touch infra, databases, or external services, the plan includes migration, sync, or deploy steps — otherwise the change works locally but breaks in production.
- **Verification Steps**: Every plan includes specific verification commands (tests, validation tools, connectivity checks) — a plan without verification is just a wish.
- **Functionality Preservation**: Before editing any file for refactoring, run the existing tests and confirm they pass: without a green baseline you cannot detect regressions. Run them again after all edits, and add tests where coverage is missing. This rule binds on the request, not on the plan: a refactor asked for directly, with no planning phase, still starts by running the tests. Reading the test file is not running it, and a single run at the end shows that the code works now, but cannot tell a failure you caused from one that was already there. The baseline comes before the TDD cycle, including the RED test: writing a new test file already starts the work, and the baseline is the existing suite, not the test you just wrote.
- **Data-First**: When integrating with external APIs or processes, inspect the actual protocol and data formats before planning — assumptions about data shape are the #1 source of integration bugs.
- **Architectural Validation**: For complex logic changes, visualize the event sequence (sequence diagram or pseudocode) — it catches race conditions and missing edges that prose descriptions miss.
- **Variant Analysis**: A format for comparing alternatives of any kind — approaches, designs, tools, libraries, vendors, data models, configurations. The reader compares options property by property and often reads an option without the report above it, so each option is complete on its own:
  - The candidates are the labeled options of the single question that asks the user to choose, each carrying its own Essence / Pros / Cons / Risks / Best-for; the trade-offs across options (e.g. speed vs. correctness, cost vs. flexibility) follow the option list inside the same question. Describe the candidates once, inside the question. One option is acceptable when the path is clear; when it is non-obvious, surface multiple distinct options.
  - Each property gets its own labelled line — `**Essence:**`, `**Pros:**`, `**Cons:**`, `**Risks:**`, `**Best for:**` as five separate bullets under the option title, Essence first — and the trade-offs are their own block after the option list. The labels follow the language of the reply (a Russian reply writes `**Суть:**`, `**Плюсы:**`, `**Минусы:**`, `**Риски:**`, `**Подходит:**`). An option written as one paragraph is a defect, and so is an option squeezed into one line with its properties separated by commas, semicolons or dashes: a missing property must show as a missing line.
  - This binds on every option set in a reply, not only the first. A later choice — a failure policy, a naming decision, a rollout order — carries the same labelled lines per option plus its own trade-offs; a well laid-out first question followed by bare one-line options fails the rule.
  - The title is a short name after the option's letter or number, and the reader answers with that letter or number; the `**Essence:**` line says what would be done, to what, and what the reader gets. A short reply option with no analysis of its own (Apply / Skip / Edit) has no Essence line, and its title says it alone.
  - Inside an option, name things in words, never by a report's ids — in every line, and most carefully in Pros, Cons and Risks, where ids slip in most often. Write "the checkout errand on the shop site", not `E4`; "the search box ignoring the first keystroke", not `N3`. A label in parentheses after a general phrase — "the two most expensive errands (E4, E3)" — is still a bare label: name each item. A number from a report keeps what it measures in the same sentence: a percentage names its whole ("page text takes about 40% of the cost", not "a 40% share"), and a sum says whose cost it is.
  - Any phrase that stands for a group is a pointer: a count ("the four slow pages", "the same three errands"), a category ("the anomalies", "the issues found"), a rank or superlative ("the costliest runs"), "these", "as above", "the current round", and a partial list — a count followed by a few examples or a "such as". Replace it with every member of the group, named in words, in that option, even when the list is long or the report above already lists them; if the whole set does not fit, drop the group from the option. Test: with the report deleted, could the reader name every member from this option alone?
  - A word coined in this session gets a short explanation in the option itself; an explanation in the report or in another option does not count.
  - Before sending, read each option alone, line by line, and list every label (letters plus digits such as `E4` or `N3`), number, group phrase (a count, a category, a superlative, "the same", "these") and coined term in it; replace each with words or remove it.
- **No Catch-All Option**: Never add an option whose only content is an invitation to answer freely — "Other", "Something else", "Your own variant", "Tell me what you need". The user can always type a free-form reply instead of a letter or number, so such an option adds a line and no choice. This holds for options written in chat and for options passed to an IDE's question tool (`AskUserQuestion` and the like), which already offers a free-text answer. An option that names a concrete alternative is a real option even when its title starts with "Other" — "Another order: measure first, then trim" is fine.
- **Plan Persistence**: After variant selection, save the detailed plan to `documents/tasks/<YYYY>/<MM>/<slug>.md` in the accepted task format, whose template the `write-gods-tasks` skill defines — chat-only plans are lost between sessions.

## TDD Flow

1. **RED**: Write a failing test for new or changed logic and run it to watch it fail, before the production file is edited. When the change maps to an FR (new or modified), the failing test is the FR's acceptance test at the path declared in the plan's DoD; it doubles as the gate for `Requirements Lifecycle`. Pure internal refactors may use narrower unit tests. Having no FR and no plan changes which test you write, not whether you write one. A request phrased as "add function X to file Y" is still new logic and still starts here — the phrasing names the destination, it does not waive the cycle.
2. **GREEN**: Write minimal code to pass the test. When implementing an FR, add a SALP REF comment — `// [REF:fr:<id>]` (TS/JS/Go/Rust) or `# [REF:fr:<id>]` (YAML/shell/Python) — next to the implementing logic.
3. **REFACTOR**: Improve code and tests without changing behavior. Re-run the test.
4. **CHECK**: Run `fmt`, `lint`, and the full test suite, or formatting errors and regressions stay undetected. This is a precondition on finishing, not a step of a workflow you may or may not enter: CHECK has passed before you write the summary that ends your turn. The suite is the whole project's, not the file you touched — "this change cannot affect another module" is the belief CHECK exists to test. When the project records no single check command, run its formatter, linter and full test suite separately.

### Test Rules

- Test logic and behavior only — do not test constants or templates, they change without breaking anything.
- Tests live in the same package. Testing private methods is acceptable when it improves coverage of complex internals.
- Write code only to fix failing tests or reported issues — no speculative implementations.
- No stubs or mocks for internal code. Use real implementations — stubs hide integration bugs.
- Run all tests before finishing, not just the ones you changed.
- When a test fails, fix the source code — not the test. Do not modify a failing test to make it pass, do not add error swallowing or skip logic.
- Do not create a source file to satisfy an import when the data source it depends on is missing — that is a blocker (see Diagnosing Failures and the missing-input rule in Core Project Rules). Accuracy is not a way around this: data you looked up rather than invented still lands with no source recorded and no way to regenerate it.

## Diagnosing Failures

The goal is to identify the root cause, not to suppress the symptom. A quick workaround that hides the root cause is worse than an unresolved issue with a correct diagnosis.

1. Read the relevant code and error output before making any changes.
2. Apply "5 WHY" analysis to find the root cause.
3. Root cause is fixable → apply the fix, then re-run the whole suite, not the test you were repairing. This is a precondition on calling the repair done: a test that was already red when you arrived is not a TDD cycle you entered, so the CHECK step above does not bind and this one does. The fix is local, so the check tends to be made local too, and then nothing you did not think about gets run.
4. Second fix attempt failed → stop. Output "STOP-ANALYSIS REPORT" (state, expected, 5-why chain, root cause, hypotheses). Wait for user help.

When the root cause is outside your control (missing API keys/URLs, missing generator scripts, unavailable external services, wrong environment configuration), the missing-input rule in Core Project Rules applies in full: stop immediately and ask the user. Do not guess, invent replacements or create workarounds. A default value is an invented replacement, and so is a configurable alternative: if you would have to choose the fallback, you are guessing, and restructuring so the input is not needed yet is a workaround, not a fix. The test is authorization, not access — being able to produce the missing thing yourself is not permission to add it. `Proactive Resolution` does not reach here; there is no fact to look up.

## Development Commands

### Shell Environment
- Use `NO_COLOR=1` when running shell commands — ANSI escape codes waste tokens and clutter output.
- When writing scripts, respect the `NO_COLOR` env var (https://no-color.org/) — disable ANSI colors when it is set.

### Standard Interface
- `check` — the main command for comprehensive project verification. Runs the following steps in order:
  - build the project
  - comment-scan: "TODO", "FIXME", "HACK", "XXX", debugger calls, linter and formatter suppression markers
  - code formatting check
  - static code analysis
  - all project tests
- `test <path>` — runs a single test file or test suite.
- `dev` — runs the application in development mode with watch mode enabled.
- `prod` — runs the application in production mode.

### Detected Commands
{{DEVELOPMENT_COMMANDS}}

### Command Scripts
{{COMMAND_SCRIPTS}}

## Code Documentation

- **Module level**: each module gets an `AGENTS.md` describing its responsibility and key decisions.
- **Code level**: JSDoc/GoDoc for classes, methods, and functions. Focus on *why* and *how*, not *what*. Skip trivial comments — they add noise without value.
- **Requirement traceability**: when code implements a requirement from SRS (`documents/requirements.md`), add a SALP REF comment — `// [REF:fr:<id>]` (TS/JS/Go/Rust) or `# [REF:fr:<id>]` (YAML/shell/Python) — next to the implementing logic. The bare `// FR-<ID>` form is retired and the SALP validator rejects it. Code references requirements, not the reverse — SRS must not contain file paths. Exceptions: requirements verified by acceptance tests or proven by file existence need no comment.

> **Before you start:** read `documents/requirements.md` (SRS) and `documents/design.md` (SDS) if you haven't in this session. They contain project requirements and architecture that inform every task.
