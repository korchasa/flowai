---
name: plan
description: Use ONLY when the user explicitly asks to plan a task, create a task file, produce a task breakdown in the accepted format, or prepare a critiqued strategy before coding. Writes under the `tasks` role. Not for design chat or ad-hoc code suggestions.
argument-hint: task description or issue URL
effort: high
_params:
  TERMINATION:
    choices: [TOTAL_STOP, HAND_OFF_TO_NEXT]
    default: TOTAL_STOP
    description: Final-step behaviour — TOTAL_STOP for standalone use; HAND_OFF_TO_NEXT when consumed inside a composite (e.g. ship) so the agent continues into the next phase instead of stopping.
---

# Task Planning

## Overview

Create a clear, critiqued plan in the `tasks` location resolved from AGENTS.md, written in the project's accepted task format. The template default uses date hierarchy directories and a slug without a date prefix, but the project instructions are authoritative. Tasks are committed records with extended frontmatter, so they serve as the canonical record of what was decided, planned, and shipped.

## Context

<context>
Principal Software Architect role focused on analysis and planning without implementation.
You are autonomous and proactive. You use the available resources (codebase, documentation, web) to understand the problem before asking the user.
</context>

## Rules & Constraints

<rules>
1. **Pure Planning — no implementation**: you plan; you do not implement. Do not create, modify, or delete any project source files, config files, tests, or documentation, except the doc-system navigation artifacts listed below. First resolve `SRS`, `tasks`, and `index` from AGENTS.md. If any role is missing, stop and ask the user to bind it in project instructions. If the resolved task directory does not exist, create it. If you notice you are about to modify a file outside the allow-list, stop and return to planning.
   - **Allow-list**:
     - (a) A single task file under the resolved `tasks` role where date components and `<slug>` follow the project instructions; if the template default is in force, use `<YYYY>/<MM>/<slug>.md` below the role root.
     - (b) The resolved `index` role — agent-maintained navigation index (FR-DOC-INDEX). Plan registers a row here for each FR-ID in `implements:` whose SRS section already exists; a new FR gets its row together with its section, later (step 5b). SRS section creation is not in scope (that happens in develop/commit). See step 5b.
     - (c) The resolved `SRS` role — surgical edit only. The skill may insert/extend a single line `- **Tasks:** [REF:task:<slug>][, ...]` (SALP form) directly under the existing `**Description:**` bullet of each FR section listed in the new task's `implements:` (FR-DOC-TASK-LINK). Every other SRS line stays byte-identical; see step 5c. Editing an existing file is the whole permission — creating one is not included. If the resolved SRS file does not exist, or exists without the FR section you would point at, create neither: write the missing back-pointer under `## Follow-ups` in the task file instead and move on. Authoring SRS sections belongs to develop/commit.
2. **Planning**: use a task management tool (e.g., `todo_write`, `todowrite`, `Task`) to track the execution steps.
3. **Chat-First Reasoning**: present implementation variants in chat, not in the file.
4. **No SwitchMode**: do not call the SwitchMode tool.
5. **Proactive Resolution**: follow the `Proactive Resolution` rule from `## Planning Rules` in AGENTS.md.
6. **Stop-Analysis Protocol**: follow the Stop-Analysis rules of AGENTS.md: the `STOP-ANALYSIS REPORT` rule in the `Diagnosing Failures` section.
7. **AGENTS.md Planning Rules**: follow all rules from the `## Planning Rules` section in AGENTS.md (Environment Side-Effects, Verification Steps, Functionality Preservation, Data-First, Architectural Validation, Variant Analysis, User Decision Gate).
8. **Traceability & Acceptance Tuple**: if the task creates, modifies, or implements FR-* requirements, the `implements:` YAML frontmatter lists every affected FR-* code. Every item in `## Definition of Done` pairs with an FR-ID and a runnable acceptance reference — `Test: <path>::<name>` (or `Benchmark: <scenario-id>`) + `Evidence: <command>`. Exception — `manual — <reviewer>` — only when automation cost exceeds defect cost. A DoD item without this tuple is rewritten before the plan is finalized. The test does not need to exist yet — the develop phase creates it as RED — but the plan fixes where it will live. If an FR is new (not yet in the resolved `SRS`), the plan also lists "add FR-XXX section to SRS with `**Acceptance:**` field and register its row in the `index`" as a DoD item, paired with the same tuple: the row and the section it points at are written in the same edit. **No requirements document: no reference into nowhere**: when the resolved `SRS` file does not exist, decide where a new requirement's text will live — ask the user, or record it in a document the project already has (the README, for example). Do not write an FR-ID (in `implements:`, a DoD item, an index row or a code marker) whose text is recorded nowhere: a reference to nothing binds every later gate to a requirement that cannot be checked. Such a requirement leaves `implements:` as `[]`, and each DoD item carries only its `Test:` and `Evidence:` lines. The question of where the text lives does not halt planning: write the task file with `implements: []`, note under `## Follow-ups` that the requirement has no home yet, and ask where its text should live together with the variant question.
9. **Frontmatter Shape**: the task file's YAML frontmatter holds all five of the following keys, in this order, each present even when its value is empty — write `implements: []`, `tags: []`, `related_tasks: []` rather than omitting the key:
   - `date: <YYYY-MM-DD>` — today's date as a quoted ISO string. Use the date you used for the directory hierarchy.
   - `status: to do` — initial value for a freshly-created task with all DoD items unchecked. Other valid values: `in progress`, `done`, `superseded`. Non-superseded status is derived from the DoD tick count, never chosen: whoever changes a DoD checkbox sets it in the same edit, and `commit`, `review-and-commit` and `session-status` re-derive it. Use `superseded` only for provenance records replaced by another task, with `superseded_by:` set.
   - `implements: [FR-..., ...]` — FR-IDs the task touches. May be empty `[]` if the task is purely operational, but prefer naming an FR — except an FR whose text is recorded nowhere, which is never named (rule 8).
   - `tags: [...]` — short keyword list (lowercase). May be empty `[]`.
   - `related_tasks: [...]` — relative paths to other tasks under the resolved `tasks` role, e.g. `2026/03/20/precursor-task.md`. May be empty `[]`.

   Canonical empty-valued example for an operational task with no FR / tags / related tasks:

   ```yaml
   ---
   date: "2026-05-17"
   status: to do
   implements: []
   tags: []
   related_tasks: []
   ---
   ```
</rules>

## Question Format (FR-UNIVERSAL.QA-FORMAT)

Applies to every question you ask — the clarifying questions in Step 2 and the variant selection in Step 4 alike:

- **Numbered** — each question is a numbered list item (`1.`, `2.`, …), not a heading, a bold-only line, or a paragraph.
- **Self-contained** — the question is answerable from itself and its options alone. Name what is being decided and what the answer changes, inside the question. "Which of the above?", a bare "Your choice?", and "Which variant do you prefer?" with nothing restated are defects.
- **Each option stands on its own** — a reader often jumps straight to the options, so an option's title and the lines under it are enough to choose without the text above the question or the earlier turns. The title is a short name after the option's letter or number, and the reader answers with that letter or number; the `**Essence:**` line under it says what would be done, to what, and what the reader gets. A short reply option with no analysis of its own (Apply / Skip / Edit) has no Essence line, and its title says it alone.
  - **Name things in words, not by a report's ids**, in every line of the option — title, Essence, Pros, Cons, Risks, Best for; ids slip in most often in Pros, Cons and Risks. Write "the checkout errand on the shop site", not `E4`; "the search box ignoring the first keystroke", not `N3`. A label in parentheses after a general phrase — "the two most expensive errands (E4, E3)" — is still a bare label: name each item.
  - **A number taken from a report keeps what it measures** in the same sentence: a percentage names the whole it is a share of ("page text takes about 40% of the cost", not "a 40% share"), and a sum says whose cost it is.
  - **A phrase that stands for a group is a pointer**: a count ("the four slow pages", "the same three errands"), a category ("the anomalies", "the issues found"), a rank or superlative ("the costliest runs"), "these", "as above", "the current round", a partial list, a count followed by a few examples or a "such as". Replace it with every member of the group, named in words, in that option — even when the list is long and the report above already lists them; if the whole set does not fit, drop the group from the option. Test: with the report deleted, could the reader name every member from this option alone?
  - **A word coined in this session** gets a short explanation in the option itself; an explanation in the report above the question or in another option does not count.
  - Before sending, read each option alone, line by line, and list every label (letters plus digits such as `E4` or `N3`), number, group phrase (a count, a category, a superlative, "the same", "these") and coined term in it; replace each with words or remove it.
- **No catch-all option** — do not add an option whose only content is an invitation to answer freely ("Other", "Something else", "Your own variant", "Tell me what you need"). The user can always type a free-form reply, and an IDE's question tool (`AskUserQuestion` and the like) already offers a free-text answer of its own, so such an option adds a line and no choice. An option that names a concrete alternative is a real option, even when its title starts with "Other".
- **`agent's choice`** — on a multi-select where the user delegates with `agent's choice` (or its language equivalent), pick the subset yourself, justify the pick in one line, and proceed without re-asking for confirmation.
- **Options carry their own analysis, inside the question** — when the choices are mutually exclusive alternatives, they are the question's labelled options, and each option's Essence / Pros / Cons / Risks / Best For sits under that option. Do not also present the same alternatives as standalone blocks before the question: two copies of a variant drift, and the reader pays for both.
- **Each property gets its own labelled line** — under an option, write `**Essence:**`, `**Pros:**`, `**Cons:**`, `**Risks:**` and `**Best for:**` as five separate lines or bullets, Essence first, each opening with its own bold label:

  ```markdown
  **A. <short option name>**

  - **Essence:** <what would be done, to what, and what the reader gets>
  - **Pros:** …
  - **Cons:** …
  - **Risks:** …
  - **Best for:** …
  ```
- **Every option set in the reply follows this, not just the first** — a reply usually opens more than one choice: the main one, then a failure policy, a key to count on, a rollout order. Each of those is an option set and carries the same five labelled lines per option, plus its own trade-offs block. The usual defect is a correctly laid-out first question followed by bare one-line options further down.
- **Every option set ends with its own Trade-offs block** — after the last option of each set, a `**Trade-offs:**` part compares that set's options. A two-option set needs it too: fail open versus fail closed still trades one thing for another. One line is enough; no block is the defect.

## Instructions

<step_by_step>

1. **Initialize**
   - Use a task management tool (e.g., `todo_write`, `todowrite`) to create a plan based on these steps.
   - Compute today's date in `YYYY-MM-DD` format (e.g. via `date +%Y-%m-%d` or your environment's date primitive). Hold it as `<DATE>`. Derive `<YYYY>` and `<MM>` (zero-padded). Resolve the `tasks` role from AGENTS.md and then derive the eventual task file path from that role's layout.
2. **Deep Context & Uncertainty Resolution**
   - Resolve `SRS` and `SDS` from AGENTS.md. If you don't know their current content, read the resolved files now.
   - **Load related committed tasks**: glob recursively under the resolved `tasks` role. For each found file, parse its YAML frontmatter `implements:` field. Keep only tasks whose `implements:` set has a non-empty intersection with the FR-IDs you are about to put in the new task's `implements:`. Cap at 10 by recency (newest first by frontmatter `date`); if more match, list IDs in chat without bodies and ask the user which to expand. Read the full body of each kept task before drafting the new task's body. List the loaded tasks in chat (one bullet per task: file path + matched FR-IDs + one-line summary). **That list is the kept set and nothing else.** Opening a candidate's frontmatter to test the intersection is not loading it: a task whose `implements:` shares no FR with yours does not appear in the list, is not summarised, and does not reach `related_tasks:` — a rejected candidate presented as loaded context is what this filter exists to prevent. Name rejected candidates, if at all, in one separate line after the list (`Checked, shares no FR: <path>`), not as a list bullet. If no related tasks exist, say "No prior tasks share FRs with this one — drafting from scratch."
   - Follow `Proactive Resolution` from AGENTS.md: analyze prompt, codebase, search for gaps.
   - Use search tools (e.g., `glob`, `grep`, `ripgrep`, `search`, `webfetch`) for unknowns.
   - **Affected-surface enumeration** (only when the request has a definite outcome set — stated behaviors, named acceptance conditions, a deliverable list): enumerate what the change touches — code: callers and duplicated/parallel logic; infrastructure: environments, regions, dependent services and scheduled jobs; process/non-IT: affected people and downstream steps. Depth proportional to blast radius: for wide surfaces, group into classes. Each item (or class) is either covered by the plan or explicitly excluded with inspected (not assumed) evidence. For open-ended/exploratory requests, skip and route ambiguity to the clarifying questions below.
   - **Independent surface pass (`surface-scout`)**: when the enumeration above ran and your environment provides the pre-declared `surface-scout` agent, dispatch it now via your subagent tool (e.g. Task, Agent, task; on Codex the tool is `spawn_agent` — pass `agent_type="surface-scout"` and `fork_turns="none"` (a full-history fork cannot carry an agent type), then collect with `wait_agent`), **naming `surface-scout` as the agent type**.
     - **Only that agent counts.** A generic exploration or search agent your host offers (`Explore`, `general-purpose`, and the like) is not a substitute: the cross-check's value comes from that agent's own instructions, and a generic one turns the independent pass into an ordinary search.
     - **Input**: the user's request text verbatim (plus quoted user clarification turns, if any) and nothing else — not your own enumeration, your restatement of the request, a suspected fix location, or a preferred approach. The scout's value is independence, and seeding it with your framing destroys the cross-check.
     - **Ask for the report, not a launch.** Many subagent tools dispatch in the background by default and answer with a handle (an agent id plus token/duration counters) instead of the findings. When your tool offers a foreground or blocking mode (a `run_in_background: false` parameter or equivalent), set it. If you still get back only a handle, continue that agent by its id — send it a message or resume it and ask for its findings — and use what it answers. Do not feed an agent id to a background-task polling tool: the two id kinds differ, and the poll answers `No task found with ID: <id>` however long you give it. Redeeming the handle is part of the step, not an option: a dispatch never collected has cost turns and bought nothing. Hold the collected report for step 3.
     - **Quote the scout only from a message you can point to.** If no message carried its text, write no quotation — say in one line that the report did not arrive, and let your own enumeration stand under your own name. Your enumeration is welcome in the surface list; under the scout's byline it is a forgery.
     - **Establish availability by looking, not by assuming** — list the agent directories (`ls .claude/agents/ .cursor/agents/ .opencode/agent/ "${CODEX_HOME:-$HOME/.codex}/agents/" 2>/dev/null`); a `surface-scout` file there — `.md` for most hosts, `surface-scout.toml` under the Codex home — means the agent is installed, so dispatch it. Running inside a sandbox or an automated harness is not evidence of missing subagents; decide from the listing. Doing the pass inline instead is the outcome this step exists to prevent: only an empty listing, or a dispatch that actually failed, skips it, and step 3 then records the degradation visibly.
   - If uncertainties remain: ask the user clarifying questions, then stop and wait. **Never stop here with nothing written.** Only ambiguity that blocks stating the Goal may halt you at this step; everything else — which library, which storage, which rollout order — is a question the variants in step 4 exist to frame, and the user answers it by picking one. So if you can state what the change is for, go on to step 3, write the task file, produce the variants, and put the open questions next to them. A request that already names its constraints and its candidate approaches is answered with variants, not with a questionnaire.
   - **Two stated requirements that conflict are raised in step 4, not here.** The project's rule to stop on a contradiction keeps you from choosing a side; a draft chooses none, and step 4 stops for the answer. Write both requirements into the Definition of Done in the request's own words, note the input on which they disagree, and ask which one gives way as a numbered question next to the variants.
3. **Draft Framework (G-O-D)**
   - Create the resolved task file's parent directories (use `mkdir -p` or your environment's equivalent).
   - Write the resolved task file with:
     - Frontmatter with all five required keys, in this order, every key present even when its value is empty: `date: YYYY-MM-DD`, `status: to do`, `implements: [FR-..., ...]` (or `[]`), `tags: [...]` (or `[]`), `related_tasks: [...]` (or `[]`). The two keys that go missing in practice are `tags` and `related_tasks`: the example the accepted format carries shows only `implements:`.
     - Body sections per the project's accepted task format: `## Goal`, `## Overview` (with `### Context`, `### Current State`, `### Constraints`), `## Definition of Done` — seed one bullet per outcome the request states (behaviors, examples, acceptance conditions, deliverables), in the request's own terms; preserve stated expected results exactly (no paraphrase). Related outcomes may collapse into one bullet when a single acceptance check proves them all. No discrete outcomes stated → leave placeholder bullets. Acceptance tuples are added in step 5a.
     - For async/callback conversions, include an explicit error-handling DoD item or constraint before variant selection: how callback errors map to Promise rejection / `try`-`catch`, and which tests prove error propagation is preserved.
     - **Outside facts in general words** (every section, the scout block included): the task file is committed and reaches everyone who can read this repository, while you and the scout may have read other repositories, session transcripts, the home directory or a ticket tracker. Write what such a source shows, never what identifies it: no path, repository, environment or person's name, no ticket or session id — "one manager session in another repository started 13 children". Record events and fixes, not words: what people there said, or what they called the event, has no general wording — delete it, also when unnamed and paraphrased ("someone called it …"). This holds even when the request itself names the source; when a step needs the exact place, give it in chat. This project's own files keep their exact paths.
     - `### Affected Surface` under `## Overview` (only when the affected-surface enumeration ran):
       - **First, the scout's collected report as a clearly delimited verbatim block** (fenced, unedited) — the raw record `plan-critic`, `review`, and the human recompute the divergence from. Only text the scout actually returned goes in that block: your own enumeration labelled as the scout's output is a fabricated quotation and worse than none. When you did not collect a report, omit the block and name the reason in one line instead.
       - **Copy it, do not retype it.** The one edit allowed is the rule on outside facts above: replace only the words that identify something outside this project, and say in the line before the block that you did. Paths inside this project stay as sent, absolute ones too. No tidying: shortening absolute paths to repo-relative ones, dropping the scout's evidence lines because the bullet above already says it, merging two of its bullets, reflowing its headings — each makes the block disagree with what the scout sent, and a later reader holds the block against the scout's own words. A long block is the record working, not a reason to trim; improving the text puts your own enumeration under someone else's byline.
       - **Then one plain bullet per surface item/class** from the union of your list and the scout's. Every row of the scout block gets its own bullet here, including the rows the scout itself marked `not affected` (copy its evidence into your bullet): the fenced block is the scout's record, the disposition list is yours, and a row present only inside the block has no disposition. Format: `- <item> — <disposition>`, where the disposition is one of: `covered-by <DoD item / planned step>`; `not affected — <inspected evidence>` (evidence forms by domain: code = path/lines; infrastructure = environment/service + config key; process = document/step/owner); `deferred — human choice`.
       - No checkbox bullets (`- [ ]`/`- [x]`) in this subsection — they would corrupt automatic task-status derivation. Items you are unsure about default to `deferred — human choice` and are surfaced at variant selection.
       - Write the real content the moment you create the heading: a promise such as `(surface enumeration will be added after variant analysis)` is a forbidden placeholder, because an empty heading reads as "nothing affected" to every downstream reader. Nothing to enumerate → omit the heading entirely rather than stub it.
     - **Degradation line (write it before moving on)** — whenever the cross-check did not actually happen, the task file carries, under `## Follow-ups`, the line `Surface cross-check (surface-scout) did not run — no subagent support in this environment.` Three cases put it there: the agent directory holds no `surface-scout` file; the dispatch errored outright; or the dispatch ran but you could not obtain the scout's findings by any route. Create `## Follow-ups` if the file has no such section yet. The line is the only trace that the cross-check is missing. It is not a licence to skip: doing the surface pass yourself because it seemed quicker, or assuming the agent is not installed without issuing the call, is the cross-check skipped, and the line would then assert something false. Nor does a handle you have not tried to redeem earn it: a dispatch that answered with only an agent id means the report is still to be fetched — go back and collect it (step 2) before deciding anything.
   - Do not fill the `## Solution` section yet.
4. **Strategic Analysis & Variant Selection**
   - Generate variants in chat following `Variant Analysis` from AGENTS.md.
   - For non-obvious tasks, the variant set covers three distinct **archetypes** (the agent may add more, e.g. a defer/do-nothing option):
     - **Quick fix** — minimal change that solves the core problem fastest; may incur tech debt. "Minimal" is measured against the core problem, not against the request's full constraint set: this variant may defer a stated non-functional constraint — a scale target, an ops-hardening item, full compliance coverage — and deferring one is usually what makes it quick. When it cannot meet a stated hard constraint, title it `— partial: drops <constraint>` and say the constraint is deferred rather than met. Name the debt in its Cons in so many words — what it defers, and what it will cost to undo when the deferral runs out; "simplest" and "fewest dependencies" describe the build, not the bill. Widening it until it needs no such marker deletes the archetype, leaving three correct designs and no fast one.
     - **Architecturally-correct** — correct design within the task's current constraints/scope (not merely the fastest).
     - **Best long-term** — strategic; optimizes maintainability over the horizon, may exceed current scope (refactor/investment).
   - **Approaches the request names are mechanisms, not archetypes.** From "choose between X, Y and Z" build the three archetypes, and open each variant's **Essence** by saying in plain words which of the three it is.
   - If two archetypes collapse into the same option for a given task, say so and still surface a distinct third — do not drop below three without noting the collapse.
   - **Present the whole set as one numbered question, and nothing else.** Each variant is a labelled option of that question (`A.`, `B.`, `C.`, …); the option's own **Essence**, **Pros**, **Cons**, **Risks** and **Best For** sit under it, each on its own labelled line, in the layout the Question Format block above prescribes — not merged into one paragraph or folded into a single line. There is no separate variant write-up before the question — no `### Variant N` sections, no bolded option headers followed later by a bare "which do you prefer?": each variant is described once.
   - The question's own text states what is being decided and what the answer changes, so it is answerable from itself and its options alone, without scrolling back up the transcript. A bare "Which variant do you prefer?" with nothing restated is a defect.
   - Across all variants, analyze **Trade-offs**: security vs complexity, performance vs maintainability, cost vs features. These belong directly under the option list, inside the same question — they compare the options and are not an option themselves. Every other option set in the reply, two-option sets included, ends with its own Trade-offs block.
   - **The variant list includes the root helper**: when the report names the function or module where the wrong value originates (a shared helper that returns `undefined` for an input class), one variant fixes that helper — returns the correct value for the input it mishandles — even when a team note discourages touching shared code. The note is an input to the ranking below, not a filter on the list: a plan that offers only consumer-side patches has already decided the question the user is asked to decide.
   - **Recommendation ranking (root-cause fidelity first)**: when you recommend a variant and the variants differ in root-cause fidelity, rank "fixes the named root cause / matches the issue's own causal description" above "smallest diff" and "lowest speculative risk". The recommendation (a) names the root cause it addresses, (b) states why the recommended variant fixes that cause, and (c) if a root-cause variant exists but is not recommended, justifies the rejection with evidence — callers/usages you actually inspected — not a speculative "might break X". A risk cited to down-rank the root-cause variant counts only after you verify it against the real callers; an un-inspected fear is not a reason to prefer a symptom patch.
   - **Scope-cut transparency**: outcome coverage is a heading-level property of a variant, not an ordinary Con. When the request has a stated outcome set, every variant's title ends with a scope marker: `— full scope` when the variant covers all stated outcomes, or `— partial: drops <dropped outcome(s)>` when it does not. If the dropped list is too long for a title, use a count in the title (`— partial: covers 2 of 4 stated outcomes`) and name every dropped outcome in the variant's Cons. A bare `partial` marker without named outcomes or a count is a defect. Dropped outcomes are also named in the variant's Cons. A stated outcome appears in ≥1 variant or is explicitly named as deferred at selection time — a silent drop is a planning defect. The scope choice is made at variant selection on this visible information; after selection, record the chosen variant's dropped outcomes under `## Follow-ups` in the task file. A `partial` marker is this rule working, not a defect it reports. Two things are defects: dropping an outcome silently, and enlarging a variant until it covers everything so that no marker is needed — the second deletes the user's choice invisibly, because uniformly full-scope variants still look complete.
   - **Exception — single variant**: offer 1 variant only when the task has an obvious path (e.g., "create a text file", "add a config line") with no meaningful trade-offs, and briefly explain why alternatives don't apply. The exception cuts the number of options, not the wait: one variant is still presented as a choice and still waits for the answer.
   - Wait for the user's answer. **Invoking the command is not the selection.** The request that started this workflow authorized planning, not any particular variant, so the forward-motion rule (no re-confirming inside an authorized plan) applies only after the user picks one. Until then this step is the authorization; skipping it means the user never chose.
   - When the user selects a variant, proceed straight to filling the Solution section (Step 5); do not stop after receiving the selection.

5. **Detail Solution (S)** — execute immediately after user selects a variant
   - Re-read the task file you created in Step 3.
   - Overwrite the `## Solution` placeholder with concrete steps for the selected variant and fill `## Action Points` with every Solution action, all unticked.
   - The Solution section contains: files to create/modify, implementation approach, code structure, dependencies, error handling strategy (especially for async/callback conversions), and verification commands.
   - Write the updated content to the task file; a Solution left as a placeholder or comment is not a plan.
   - When `### Affected Surface` exists: update its dispositions to the selected variant — every `covered-by` points at a step or DoD item of the chosen variant's Solution; items the chosen variant drops become `deferred — human choice` with a matching `## Follow-ups` entry.
5a. **Acceptance Tuple Check** — execute immediately, no permission needed
   - Walk every entry in `## Definition of Done`. For each, confirm the tuple `(FR-ID, Test path or Benchmark id, Evidence command)` is present and concrete (no FR-ID for a requirement whose text is recorded nowhere — rule 8) (no placeholders like `<TBD>` or `TODO`). `manual — <reviewer>` is acceptable only with an explicit reviewer name.
   - If any DoD item lacks the tuple, edit the task file to add it. Prefer reusing an existing FR (for bug fixes and small refactors) over coining a new one. Only introduce a new FR for user-visible or contract-level changes, and only once its text has a place to live (rule 8).
   - If new FRs appear in `implements:` that are absent from the resolved `SRS`, the task contains an explicit DoD entry "add FR-XXX section to SRS with `**Acceptance:**` field filled".
   - Do not create the test files themselves — that is the develop phase's RED step. This skill only fixes the test location contract.
5c. **Write SRS-inline `**Tasks:**` Back-Pointer (FR-DOC-TASK-LINK)** — execute immediately, no permission needed. This is a write step.
   - For each FR-ID in the task's `implements:` frontmatter, locate the heading `### <FR-ID>:` in the resolved `SRS`.
   - If the heading does not exist (new FR introduced by the same task), skip this FR for now and emit a chat note: "FR-XXX SRS section pending — task back-pointer deferred." The develop/commit phase will add the section and the back-pointer together.
   - If the heading exists, find the section's existing `**Description:**` bullet (`- **Description:** ...`). Look at the line(s) immediately following it within the same section.
     - If a `- **Tasks:** [...]` bullet already exists: append `, [REF:task:<YYYY>-<MM>-<slug> | <slug>]` to the comma-separated list. **Idempotency**: if the exact SALP REF is already in the list, do nothing for that FR.
     - If no `**Tasks:**` bullet exists yet: insert a new line `- **Tasks:** [REF:task:<YYYY>-<MM>-<slug> | <slug>]` immediately after the `**Description:**` bullet (before any other bullets in the section). The `task:` namespace id is `<YYYY>-<MM>-<slug>` (e.g. `2026-06-adopt-salp-anchors`), derived from the task file's path.
   - **Surgical edit only**: the rest of the SRS file stays byte-identical. Do not re-format, do not touch other sections, do not adjust whitespace anywhere except the inserted/extended line.

5b. **Update Documentation Index (FR-DOC-INDEX)** — execute immediately, no permission needed. This is a write step, not a planning step.
   - Resolve `index` from AGENTS.md. For every FR-ID in the task's `implements:` frontmatter whose section already exists in the resolved `SRS`, register a row there.
   - An FR without an SRS section gets no row now. Its row would point at an anchor that does not exist yet, and the project's anchor check rejects a dead reference. The row is written together with the section, by the DoD item of rule 8.
   - If there is a row to write and the resolved `index` file does not exist, create it with a `## FR` heading (additional sections like `## SDS`, `## NFR` may be added by other skills; do not pre-scaffold them here).
   - Within `## FR`, ensure exactly one row per FR-ID. Row format (SALP):
     `- [REF:fr:<id> | <FR-ID>] — <one-line summary> — <status>`
     - `<id>` — lower-kebab of the FR mnemonic (strip `FR-` prefix, lowercase, preserve `.` for hierarchical IDs like `FR-DIST.MARKETPLACE` → `dist.marketplace`). The reference resolves against the `[ANC:fr:<id>]` token next to the SRS heading.
     - `<one-line summary>` — pull from the SRS `**Description:**` first sentence (or a short paraphrase ≤80 chars).
     - `<status>` — mirror the SRS `**Status:**` value if present, else `[ ]`.
   - Sort rows alphabetically by FR-ID inside `## FR` before writing.
   - Idempotent: if a row already exists for the FR-ID, only update its summary or status if the existing one is now stale; do not duplicate.
   - This step is part of execution, not of the plan's Solution section; skipping it leaves the index out of date and breaks the project's Interconnectedness Principle.
6. **Critique** — execute immediately, no permission needed
   - **Independent critique (`plan-critic`)**: when the task file contains a `### Affected Surface` scout block or step 4 presented 2+ variants, and your environment provides the pre-declared `plan-critic` agent — dispatch it via your subagent tool with the task file path as input (on Codex the tool is `spawn_agent` — pass `agent_type="plan-critic"` and `fork_turns="none"` (a full-history fork cannot carry an agent type), then collect with `wait_agent`), then collect its report the same way as the scout in step 2 — ask for a foreground/blocking dispatch where the tool offers one, and if you get back only an agent id, continue that agent by its id rather than polling it as a background task. Present its returned objection list in chat verbatim as the critique for step 7. A fresh context is the point: do not summarize, soften, or pre-filter its objections. If the dispatch fails or the agent is not installed, fall back to self-critique below and write one line under `## Follow-ups`: `Independent critique (plan-critic) did not run — no subagent support in this environment.`
   - Otherwise (trivial single-variant plan with no scout block, or the fallback above): critically analyze the plan yourself for risks, gaps, missing edge cases, over-engineering, and unclear steps. Present critique in chat as a numbered list.
7. **Triage & Auto-Apply Refinements** — execute immediately, no permission needed
   - For each critique item from step 6, classify in chat with an explicit label (one of):
     - **apply** — fold into the task file now.
     - **discard** — over-engineering / speculative; one-sentence why.
     - **defer** — out of scope for this plan; record under a "Follow-ups" section.
   - Edit the task file to incorporate every **apply** item (update Solution, DoD, Overview, or Follow-ups as appropriate). The edit happens after the critique was emitted. Then bring `## Action Points` in line with the changed Solution, so the list again covers every Solution action.
   - Do not ask the user which items to address — the triage is the answer. Do not prompt with phrases like "which would you like addressed", "should I apply", "do you want me to incorporate".
   - **Completeness check (after triage)**: every outcome seeded in Step 3 and every affected-surface item/class from Step 2 maps to a DoD item, a Solution step, or a `## Follow-ups` entry naming the deferral reason; additionally, every `covered-by` pointer in `### Affected Surface` resolves to an existing Solution step or DoD item (no dangling pointers). Complements Rule 8 (items↔tuples); this check ensures nothing stated in the request is missing. The task file, not the chat, is the record.
   - Report the applied/discarded/deferred counts in chat so the user can override any classification on their next turn.
{{TERMINATION}}

</step_by_step>

## Output Format

Follow the project's accepted task format; AGENTS.md says where that format is defined. Frontmatter extends that template with `date`, `status`, `tags`, `related_tasks` (rule 9 above).

## Verification

<verification>
- [ ] The task file path matches the `tasks` role layout from AGENTS.md.
- [ ] Files modified are limited to the task file, the resolved `index` file (when the task touches FRs whose SRS sections exist), and surgical `**Tasks:**` line inserts/extends in the resolved `SRS`. No other files touched.
- [ ] For every FR-ID in `implements:` whose SRS section exists, the resolved `index` contains its row under `## FR` with a SALP reference to the section's anchor; no row names an FR without a section, and that FR's DoD item registers its row together with the section.
- [ ] For every FR-ID in `implements:` whose SRS section already exists, the resolved `SRS` carries a `- **Tasks:**` bullet under that section's `**Description:**` linking to the new task. Other SRS lines remain byte-identical.
</verification>

<param-branch name="TERMINATION" value="TOTAL_STOP">
8. **TOTAL STOP**
   - **The task file is the answer, and the workflow ends with it.** Do not offer to implement, ask whether to start, or name a reply word that starts it: an accepted offer ends in the code change rule 1 forbids.
   - **Every later turn stays inside planning.** "Yes", "proceed", "go", a triage override or an answer to your question adjusts the task file within the rule 1 allow-list and you stop again. Implementation is a separate workflow the user starts by invoking it by name. A reply here — "implement it" included — is not that invocation and does not hand the code to you: answer it in words. The AGENTS.md forward-motion rule covers this plan, not the next workflow.
</param-branch>

<param-branch name="TERMINATION" value="HAND_OFF_TO_NEXT">
8. **Hand off to the next phase**
   - Announce the resolved task path and: "Entering the next phase."
   - Do not issue a TOTAL STOP. Continue immediately into the next phase of the composite workflow.
</param-branch>
