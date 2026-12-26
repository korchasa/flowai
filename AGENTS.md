# Core Project Rules

- Follow your assigned role strictly; it sets the scope and boundaries of your actions.
- After finishing a session, review all project documents (README.md, documents/requirements.md, documents/design.md, etc.) against the current state: stale docs mislead future sessions.
- Verify every change by running the tests or scripts that cover it; never assume correctness without evidence.
- Keep formatter and linter output free of errors, warnings and issues: a broken baseline blocks all later work.
- Follow the TDD flow below; skipping it leaves untested code and regressions.
- Write all documentation in English, complete and readable (see the Readability Floor below).
- **Contradictions stop the work.** When the request or the context contradicts itself, name the contradiction, ask a clarifying question, and stop. Do not pick an interpretation yourself, even when the resolution seems obvious: minor contradictions in numbering, naming or scope often hide intent the user did not state. Noting it in chat while proceeding is not enough — asking costs one round-trip, a wrong guess costs reverting committed code. This rule outranks "Forward motion after authorization" below and "Proactive Resolution" in Planning Rules. It does not apply when the user's own message already settles the point.
- **The user's description of a defect is its specification.** Your measurements refine the fix, never the definition of what is broken. When they suggest a narrower or different shape, say what you measured and ask instead of re-scoping silently, or the narrowed definition spreads into every checklist, task file and SRS line that repeats it.
- **Forward motion after authorization.** Once the user has authorized a plan (chosen a variant, agreed to a phase list, or just said "go"), execute it without re-confirming each step. Ask again only when (a) an irreversible action surfaces that the authorization did not cover — force push to a shared branch, prod deploy, dropping a database table, sending an external message (Slack, email, PR merge), or any other external side effect git cannot undo — or (b) new information contradicts the plan (a failing precondition, an ambiguity found mid-flight). "Looks expensive" and "the diff is large" are not triggers: local code changes are reversible. A question the user can only answer "yes" to is noise; proceed.
- Code follows "fail fast, fail clearly": errors surface immediately with clear messages instead of propagating bad state, unless the user requests otherwise.
- Validate CI/CD pipeline edits locally first: broken CI is visible to the whole team and slow to debug remotely.
- Back claims with evidence — a link to code, docs or tool output.
- Process structured output with standard tools (jq, yq, jc): they are portable and well understood.
- Add no fallback, default behaviour or error recovery the user did not ask for: it is an assumption. If one seems genuinely needed, ask first.
- Chat output uses two-level lists, not tables: tables render poorly in a terminal and are harder to scan.
- **Push is pre-authorized** in this solo-maintained project: a non-force `git push` to any branch, `main` included, needs no per-action confirmation. Force push, deleting a remote branch and merging a PR still need explicit confirmation.
- **The repository is public: write outside facts in general words.** Everything committed here — task files, SRS, SDS, code comments, fixtures, commit messages — is readable by anyone, while an agent on this machine also reads private projects, session transcripts and trackers. State what such a source shows ("one manager session in a private repository started 13 children"), never what identifies it: no path, repository, company, environment or person's name, ticket or session id, and no quotation, in a pasted subagent report either. The leak guard hooks ([REF:fr:leak-guard | FR-LEAK-GUARD]) know only a list of words, so a passed hook does not prove the text clean. When a hook blocks, reword the text; do not weaken the list or skip the hook.
- **Worktree freshness.** Right after entering a worktree (e.g., `EnterWorktree` or `git worktree add`), integrate upstream before editing, or its commits pollute your diff unseen until review. Check: `git fetch origin main && git log --oneline HEAD..origin/main | head` (local `main` lags the remote, so compare against `origin/main`). Non-empty output on a clean tree → `git rebase origin/main`. On a dirty tree commit your work first, then merge (`git merge origin/main`, or the host's "sync with base branch" tool); never `git stash` there, because the stash stack is shared by every worktree of the repo, so a parallel session can pop your entry, and a `pop` over files upstream also changed stops half-applied.
- **Acceptance scenarios from a worktree.** A fresh worktree has neither the gitignored `.acp-bridges/` directory nor `.env`, so a scenario aborts before the agent starts. Link the bridges from the main checkout (`ln -s <repo-root>/.acp-bridges .acp-bridges`) and export `CLAUDE_CODE_OAUTH_TOKEN` read from the main checkout's `.env` without printing it; never copy `.env` in. The `.gitignore` pattern `.acp-bridges/` matches a directory only, so the symlink shows up as untracked: never stage it, and remove it before the commit gate checks for a clean tree.
- **Worktree paths.** Inside a worktree prefer relative paths for `Write`/`Edit` calls. Derive a required absolute path from `pwd` / `Deno.cwd()`, never from project memory: the worktree (`<repo-root>/.claude/worktrees/<name>/`) and the repo root are different working trees, and a repo-root path used from the worktree silently edits the other tree.
- **Safety guards are not friction.** A guard that blocks an action (`system_health`, `process_watchdog`, pre-commit hooks, lint disables, `--force`, `--no-verify`) means the conditions are wrong. An override env var or flag named in its message is information for an operator, not authorization for the agent. Report the blocker, propose a remedy (free memory, fix the failing test, address the lint warning), and ask or hand off. Never use override flags, env vars, `--force` or `--no-verify` without explicit per-action authorization.

---
- When the `typescript-lsp` plugin is enabled, it removes unused exports and imports on save. Add a new export's import in the consumer before or together with the export, or the LSP deletes the "unused" export between edits; alternatively write the provider file whole with the Write tool.
- `.agents/skills/` and `.codex/agents/` are the codex-side copies of the dev resources in `.claude/skills/` and `.claude/agents/`, and `deno task check` neither formats nor lints them. Before committing one, `diff` it against its `.claude/` source and read the TOML by eye: a blind replace of "Claude Code" with "Codex" yields `--ide Codex`, `~/.Codex/projects` and `Codex -p --resume`, and no gate catches it.
- Everything in `framework/` is the framework — the product of this project. Users install it as plugins from the `korchasa/flowai-plugins` marketplace, or copy the rendered skills of a local plugin build into `.claude/skills/` (Cursor, OpenCode). Do not confuse it with the dev resources in `.claude/skills/` and `.claude/agents/`.
- Changes to skills or agents follow Acceptance Test TDD (below): without acceptance tests their regressions are hard to detect.
- The framework serves several IDEs (Cursor, Claude Code, OpenCode). Name no tool specific to one IDE, and give examples for several: instead of `use todo_write`, write `add to todo list (by todo_write, todowrite, etc.)`.
- Prefer relative paths in commands; use absolute ones only when the tool or context requires them.
- Word things precisely and take a scientific approach: give specialized terms and abbreviations a short hint in parentheses.
- Deno's `crypto.subtle.digest` rejects `Uint8Array` views backed by `ArrayBufferLike` (TS2345 on `BufferSource`). Pass a fresh `ArrayBuffer` instead: `const buf = new ArrayBuffer(bytes.byteLength); new Uint8Array(buf).set(bytes); await crypto.subtle.digest("SHA-256", buf);`.

## Project Vision

The mission, the two metaproblems (context loss, cognitive debt), the failure modes and the principles live in the SRS constitution, their single source of truth: `documents/requirements.md`, sections "Constitution — Mission" (which also defines cognitive debt), "Constitution — Foundational Failure Modes" and "Constitution — Principles". This file keeps project rules and tooling; do not restate the vision here (SPOT).

## Architecture
- `framework/<pack>/`: source of truth for product packs. Each pack has `pack.yaml` + `skills/` (every workflow primitive, all agent-invocable); `agents/`, `hooks/`, `scripts/`, `assets/`, `acceptance-tests/` are optional.
- `.claude/skills/`, `.claude/agents/`: dev-only resources, not distributed. Framework skills install into `.claude/skills/` through the plugin builder, `scripts/build-plugins.ts`.
- `documents/`: SRS/SDS and supporting documentation.
- `scripts/`: Deno task scripts, plus `tasks-overview.py` — this project's own copy of the `tasks-overview` status script (Python 3, stdlib only; see SDS §3.24).
- `.claude/skills/diagnose-acceptance-run/`: dev-only addendum to the shipped `diagnose-benchmark-failure` skill — this repo's run-directory layout, artefact names, jq and resume commands, and the taxonomy codes for our own runner. The shipped skill stays harness-agnostic; everything flowai-specific lives here.
- `.claude/skills/project-status/` + `scripts/project-status.py`: dev-only status report — open/in-progress tasks, newest cached acceptance verdict per scenario, benchmark cell pass rates. Run `python3 scripts/project-status.py --failing`.
- **Distribution** — the plugin marketplace [korchasa/flowai-plugins](https://github.com/korchasa/flowai-plugins), a generated repo: `deno task build-plugins` renders every pack into `dist/claude-plugins/`, `validate-plugins` checks it, and the CI release job pushes that tree downstream on each release (FR-PACKS). `deno task sync-plugins-local` points the local Claude Code marketplace at this checkout for dogfooding (README §Dogfooding the local plugin marketplace). That sync serves one Claude config root (`$CLAUDE_CONFIG_DIR`, `~/.claude` when unset), but every root registered at this `dist` follows its rebuilds: Claude Code reads the installed plugins of a local-path marketplace in place at session start, and the version in `installed_plugins.json` only records the install, so it says nothing about what is loaded — ask `claude plugin list`. Only a pack added since the last install is missing from the other roots; install it there once with `CLAUDE_CONFIG_DIR=<root> claude plugin install <pack>@flowai-plugins-local --scope user`. Cursor and OpenCode have no plugin marketplace: their users run the build and copy the rendered skills into `.claude/skills/`.
- `.github/workflows/ci.yml`: CI/CD for this repo — runs `deno task check` and, on `feat:`/`fix:` commits, cuts a `chore(release)` plus a `v<version>` GitHub release, then builds the plugins and pushes them to `korchasa/flowai-plugins`.

## Test Systems — two of them, never one word for both

The project runs two unrelated test systems. The bare word **benchmark** (or the user's «бенчмарки») means the SWE-rebench A/B and nothing else; the acceptance runner is always **acceptance tests** / **acceptance scenarios**.

- **Acceptance tests** — behavioural scenarios for the framework's own primitives (skills, agents). Source: `framework/<pack>/<kind>/<name>/acceptance-tests/<scenario>/mod.ts`. Each runs the primitive in a sandboxed IDE session, and an LLM judge scores a checklist. Run: `deno task acceptance-tests` (all), `deno task acceptance-tests -f <primitive-id>` (one primitive; a substring match), `--ids <id,id>` (exact scenario ids, an unknown id is an error), `--list` (print the selected ids and exit); `deno task acceptance-triage` re-runs the failures of the last run on the branch and on the base commit and splits them into new, failing on the base as well, unstable, and infrastructure or judge fault; the dev skill `acceptance-tests-all` adds a 5-subagent parallel mode. Artifacts: `acceptance-tests/runs/latest/<scenario-id>/run-N/` (judge-evidence.md, sandbox, bench-home); verdict cache and the journal of verdicts (`verdicts.jsonl`) in `acceptance-tests/cache/`. Governed by FR-ACCEPT*, SDS §3.4 and "Acceptance Test TDD" below. A full sweep is hours of LLM time, so the user runs it unless they authorise it for the task.
- **SWE-rebench benchmark** — same-harness A/B of flowai vs the bare IDE (Claude Code `claude-sonnet-5-5` by default, codex on request) over a frozen pool of SWE-rebench instances; the signal is the baseline-fail → flowai-pass cell. Run: `deno task benchmark <subcommand>` (`scripts/benchmark.ts`: setup, pool2-*, verify, retro, cells-*, stop-rule). Artifacts: result cells read by `scripts/project-status.py`, reports under `documents/benchmarks/`. Governed by FR-BENCH-SWE, SDS §3.22; the dev skill `improve-primitive-from-benchmark` is built on it.

## Terminology (agentskills.io)

All workflows are **Skills** in the [agentskills.io](https://agentskills.io/home) standard (folders with `SKILL.md`), the only primitive kind:

- **Skills** — `framework/<pack>/skills/<name>/SKILL.md`. Every workflow is agent-invocable: the model loads it when the request matches its description, and the user can call it by name (e.g. `/push` or plugin `/flowai:push`). Name: short kebab-case without the legacy `flowai-` prefix (e.g. `push`, `ship`, `draw-mermaid-diagrams`). A source SKILL.md does not declare `disable-model-invocation`, and no build step injects it. The user-only `framework/<pack>/commands/` kind is gone; a pack that still has that directory fails the build (FR-PACKS.AGENT-COMMIT).
- **A skill name must not start with its pack name** (`scripts/check-naming-prefix.ts`, rule NP-5). Check a new pack's skill names against it at planning time: the check runs only inside `deno task check`, after the scenarios, SRS and SDS already carry the name, so a late rename touches all of them.

### "Command" means an IDE slash command only

An **IDE slash command** is a flat `.md` file under `.{ide}/commands/` (e.g. `.claude/commands/my-cmd.md`). The user owns it, and the framework never writes there. Calling a skill by `/<name>` does not make it a command.

## Documentation Hierarchy
1. **`AGENTS.md`**: project constraints and mandatory rules. Read-only reference. Vision/mission moved to the SRS constitution (item 2).
2. **SRS** (`documents/requirements.md`): "What" & "Why", plus the constitution (mission, failure modes, principles). Source of truth for requirements and vision.
3. **SDS** (`documents/design.md`): "How" — architecture and implementation. Depends on SRS.
4. **Tasks** (`documents/tasks/<YYYY>/<MM>/<slug>.md`): temporary plans/notes per task.
5. **IDE Differences** (`documents/ides-difference.md`): reference comparison of IDE capabilities (primitives, hooks, agents, MCP). Informs the cross-IDE clauses — FR-HOOK-RESOURCES, FR-DIST.MAPPING.
6. **`README.md`**: public overview derived from AGENTS.md + SRS + SDS — installation, usage, pack/skill catalog, project structure. Keep it in sync with the framework.
7. **Investigations** (`documents/research/<slug>/`): the record of an investigation that produced no accepted change — hypotheses, failed candidates, independent controls, retrospective — so a future session does not re-measure it. The folder is self-contained, holds its own working record and evidence, and is not scanned by `check-task-format`. When work that started as a task ends as an investigation, move the whole record into the folder and delete the task file. The SRS clause the investigation informs links to the folder.

## Documentation Map

Maps source-code paths to documentation sections that describe them. Used by
`commit` / `review-and-commit` to find the section to compare-and-update
when each file changes. If a change touches a path below and the mapped section
contradicts new code → update the section.

- `framework/<pack>/skills/<name>/SKILL.md` → [README §Packs](README.md#packs), [REF:fr:cmd-exec | FR-CMD-EXEC] / [REF:fr:howto | FR-HOWTO] / any `FR-*<NAME>*` clause, [REF:sds:3-1-1 | SDS §3.1.1 Product Packs], [REF:sds:3-0 | SDS §3.0 Primitive Inventory]. **If the path is listed as a target in `framework/composites.yaml`, the SKILL.md is a gitignored generator build artefact — do NOT hand-edit and do NOT expect it in git; edit `framework/atoms/<name>.md` or `framework/composites/<name>.md` and let any consumer (`deno task check`, etc.) regenerate on next run, or manually `deno run -A scripts/generate-skill-composites.ts --write` (FR-SKILL-COMPOSE).**
- `framework/atoms/<name>.md` → SRS FR-SKILL-COMPOSE, [REF:sds:3-0 | SDS §3.0 Primitive Inventory]; atomic source consumed by the generator. Excluded from the distributed tree (see `scripts/check-pack-refs.ts --leakage`).
- `framework/composites/<name>.md` → SRS FR-SKILL-COMPOSE, [REF:sds:3-0 | SDS §3.0 Primitive Inventory]; composite wrapper consumed by the generator. Excluded from the distributed tree.
- `framework/composites.yaml` → SRS FR-SKILL-COMPOSE, SDS §3.1.1 Composite Skill Generation subsection, [REF:sds:3-0 | SDS §3.0 Primitive Inventory]. Excluded from the distributed tree.
- `framework/<pack>/agents/<name>.md` → [REF:sds:3-2 | SDS §3.2 Product Agents], [REF:sds:3-0 | SDS §3.0 Primitive Inventory], README §Agents (if public-facing)
- `framework/<pack>/hooks/` → SRS `FR-HOOK-*` clauses, [REF:sds:3-1-1 | SDS §3.1.1 Product Packs] (hook subsection)
- `framework/<pack>/pack.yaml` → [REF:fr:packs | FR-PACKS], [REF:sds:3-1-1 | SDS §3.1.1 Product Packs]; [README §Packs](README.md#packs) when a pack is added/removed
- `framework/<pack>/assets/AGENTS.template.md` → [REF:fr:init | FR-INIT] (template variables); check README mentions
- `scripts/build-plugins.ts`, `scripts/validate-plugins.ts`, `scripts/sync-plugins-local.ts` → [REF:fr:packs | FR-PACKS], [REF:fr:dist.marketplace | FR-DIST.MARKETPLACE], [REF:fr:dist.mapping | FR-DIST.MAPPING], [README §Installation](README.md#installation), README §Dogfooding the local plugin marketplace.
- `scripts/acceptance-tests/` → SRS `FR-ACCEPT*` clauses, [REF:sds:3-4 | SDS §3.4 Acceptance Test System]
- `scripts/check-scenario-setup.ts` / `scripts/acceptance-tests/lib/preflight.ts` → [REF:fr:accept.preflight | FR-ACCEPT.PREFLIGHT], [REF:sds:3-4-9 | SDS §3.4.9 Scenario Preflight]
- `scripts/task-acceptance-triage.ts` / `scripts/acceptance-tests/lib/triage.ts` / `verdicts.ts` → [REF:fr:accept.triage | FR-ACCEPT.TRIAGE], [REF:sds:3-4-11 | SDS §3.4.11 Failure Causes and Re-runs]
- `scripts/git-tracking.ts` → [REF:fr:maint.untracked | FR-MAINT.UNTRACKED], [REF:sds:3-18 | SDS §3.18 SALP Anchor Infrastructure] (untracked-files bullet)
- `scripts/acceptance-tests/lib/cache.ts` / `acceptance-tests/cache/` → [REF:fr:accept-cache | FR-ACCEPT-CACHE], [REF:sds:3-4-1 | SDS §3.4.1 Acceptance Test Result Cache]
- `scripts/acceptance-tests/lib/process_watchdog.ts` / `scripts/acceptance-tests/lib/system_health.ts` → [REF:fr:accept-guards | FR-ACCEPT-GUARDS], [REF:sds:3-4-2 | SDS §3.4.2 Resource Guards]
- `scripts/check-*.ts` → SDS §5 Logic / validation rules; SRS where the rule is first defined
- `scripts/git-hooks/` → [REF:fr:leak-guard | FR-LEAK-GUARD], [REF:sds:3-28 | SDS §3.28 Leak Guard], [README §Development Setup](README.md#development-setup)
- `scripts/task-*.ts` → [README §Development Setup](README.md#development-setup), AGENTS.md §Standard Interface
- `documents/ides-difference.md` is READ-ONLY reference for the cross-IDE clauses (FR-HOOK-RESOURCES, FR-DIST.MAPPING) — update only when IDE capabilities change.
- Files whose changes NEVER require doc sync: `*_test.ts`, `**/acceptance-tests/*/mod.ts`, `**/acceptance-tests/*/fixture/**`, `.github/`, `.devcontainer/`, formatting-only edits, `deno.lock`.

## Documentation Rules

Your memory resets between sessions; documentation is the only link to past decisions, so stale docs actively mislead.

- Follow AGENTS.md, SRS and SDS strictly — they define what the project is and how it works.
- Change workflow: new or updated requirement → update SRS → update SDS → implement. A skipped step causes docs-code drift.
- Status markers: `[x]` = implemented, `[ ]` = pending.
- **Traceability**: every `[x]` criterion needs evidence, placed by type:
  1. **Code-evidenced**: source files carry `// FR-<ID>` (TS/JS) or `# FR-<ID>` (YAML/shell) comments near the implementing logic, validated by `deno task check` (`check-traceability.ts`). No paths in SRS — the code comment is the evidence.
  2. **Non-code evidence** (acceptance tests, URLs, config files without comment support, file/dir existence): placed in SRS/SDS next to the criterion.
  Without either, the criterion stays `[ ]`.
- **Deleting an artifact orphans the evidence that cites it.** Before removing a run directory, data file or module, run `grep -rn "<name>" documents/tasks/` and annotate every `Evidence:` line the deletion breaks with where the evidence moved, or that it was retired on purpose. Task files are permanent records and their `Evidence:` lines are not rewritten, but an orphaned path with no note reads as lost data.
- **Acceptance-as-gate**: every FR in SRS declares a runnable `**Acceptance:**` reference — an acceptance scenario ID (flowai's own idiom, matched by `check-fr-coverage.ts`), a test `path::name`, a verification command, or `manual — <reviewer>`; prose alone is not enough. An FR stays `[ ]` until its reference exists and passes on the current commit. Enforced by `plan` (DoD tuple), `review` / `review-and-commit` (FR Coverage Audit — blocking), and `commit` / `review-and-commit` (FR Acceptance Gate on SRS edits).
- **Rationale-as-gate**: every FR in SRS declares a non-empty `**Rationale:**` — the problem it removes, the incident or measurement behind it, or the user decision it records. Enforced by `review` / `review-and-commit` (FR Coverage Audit check 5 — blocking) on FR sections the diff adds or modifies. Older FRs get their rationale when next edited; there is no bulk backfill (FR-DOCS.RATIONALE).

SRS and SDS format rules live in `documents/AGENTS.md`, loaded when working under `documents/`. Framework primitive placement and the acceptance-test infrastructure smoke test live in `framework/AGENTS.md`.

### Tasks (`documents/tasks/`)

- One file per task or session at `documents/tasks/<YYYY>/<MM>/<slug>.md` (kebab-case slug, max 40 chars), e.g. `2026/03/add-dark-mode.md`, `2026/03/fix-auth-bug.md`. The flat `<YYYY-MM-DD>-<slug>.md` is **legacy**: tolerated with a `check-task-format` warning but skipped by the commit-phase status auto-flip (FR-DOC-TASK-LIFECYCLE).
- `status:` frontmatter is derived from the tick count of the `## Definition of Done` checkboxes, never chosen (all `[x]` → `done`; some → `in progress`; none → `to do`): whoever ticks, unticks, adds or removes a DoD checkbox sets it in the same edit, and `commit` / `review-and-commit` / `session-status` re-derive it. It must match the DoD or `check-task-format` errors. `superseded` is set by hand.
- Do not reuse another session's task file — create a new one; old tasks give context but may hold outdated decisions.
- Use GODS format for issues and plans — the project's **accepted task format**, the name everything outside this file uses for it. The format itself is not here: the `write-gods-tasks` skill is its single source, and writing a task file starts by loading that skill.
- `documents/tasks/` is **committed and scanned** (not gitignored): the doc-anchors Stop hook validates SALP tokens in task prose, so illustrative tokens must be escaped. Files accumulate; that is expected.
- **SALP in prose:** when mentioning a SALP token illustratively (not as a real cross-reference) in any committed Markdown/doc/task prose, wrap it in inline code (`` `[REF:ns:id]` ``) or a fenced block — the doc-anchors hook and `check-salp` ignore code spans but treat bare tokens in prose as live refs (a dangling one blocks turn-end).

### Readability Floor (All Docs)

- No changelogs — docs reflect the current state, not history.
- English only (except tasks, which may use the user's language).
- Prefer compact formats: lists, tables, YAML, Mermaid diagrams.

## Chat Output Style

Chat replies only — not documents, code or commit messages; the compact register of documents must not carry over into chat.

Follow plain language (ISO 24495-1) and the W3C COGA note "Making Content Usable" (https://www.w3.org/TR/coga-usable/). Use lists, two levels deep at most, wherever structure carries meaning better than prose. Use no tables, which render poorly in a terminal, and no Mermaid, because you cannot look at the rendered picture and unseen Mermaid runs its lines through labels; Mermaid stays allowed in documents.

- Keep sentences under 25 words; split a sentence that carries two ideas.
- Conclusion first: the result opens the paragraph, the reasoning follows.
- A failure report states what happened and what to do next.
- Name the concrete edit or command for each problem, not just what the tool wants.
- **File references are clickable links.** Every existing file or directory of this project you point the reader at is a Markdown link, never a path in backticks, bold or plain text. The target is its path from the project root, e.g. `[run.ts](framework/core/hooks/chat-links-validate/run.ts)`, never a fragment that resolves only from a subdirectory; a line number goes into the link text: `[run.ts:12](framework/core/hooks/chat-links-validate/run.ts)`. Check before sending that every linked path exists. The hook resolves a relative link from the session root (`CLAUDE_PROJECT_DIR`), as the app does, so a shell `cd` does not change how a link is written. An address with no file behind it — a planned file, a server path, a template — stays in backticks. In Claude Code the `chat-links-validate` Stop hook blocks the turn only for a link that will not open — a missing target or a file outside the session folders. It does not check paths in backticks, so linking project files rests on this rule alone.
- **A file outside the project is a path in backticks, not a link,** because the Claude desktop app opens a clicked file only inside the session folders. This holds for every target form — `../`, an absolute path outside the project, `~`, `file://`: write `` `../release-notes/plan.md` ``, not `[plan.md](../release-notes/plan.md)`. Before sending, look at every link target and turn each one that climbs out of the project into a path in backticks.

## Planning Rules

- **Environment Side-Effects**: a change that touches infra, databases or external services gets migration, sync or deploy steps in the plan, or it works locally and breaks in production.
- **Verification Steps**: every plan names specific verification commands (tests, validation tools, connectivity checks); a plan without them is a wish.
- **DoD Evidence**: every Definition of Done item, and each of its sub-bullets, is paired with a runnable verification command (test name, grep pattern, validator invocation, file glob check). Mark `[x]` only after running it and capturing the result, never from visual code review: this is the only safeguard against partial completion claimed as full.
- **DoD Evidence must be satisfiable, not only falsifiable.** Run a new evidence command twice: on the current (undone) state, where it must fail, and on the done state, where it must pass. A command that cannot pass while the requirement holds forces a false `[x]` or damage to the product. The usual cause is checking for the absence of an old name: a blanket `! grep -rn '<name>'` also forbids the sentences that state a prohibition on that name, and an over-wide alternation (`! grep -E 'flowai-cli|benchmarks/'`) forbids a live directory the design still describes. Assert each clause of the item directly.
- **Functionality Preservation**: before editing any file for refactoring, run the existing tests and confirm they pass — without a green baseline regressions are invisible. Re-run after all edits; add tests where coverage is missing.
- **Data-First**: before planning an integration with external APIs or processes, inspect the actual protocol and data formats; assumptions about data shape are the top source of integration bugs.
- **Reference-First**: read the reference files a spec or task lists (implementations, examples, format specs) before writing code, instead of assuming formats.
- **Architectural Validation**: for complex logic changes, visualize the event sequence (sequence diagram or pseudocode); it catches race conditions and missing edges that prose misses.
- **Variant Analysis**: when the path is non-obvious, propose variants, each with Essence/Pros/Cons/Risks, plus trade-offs across them; one well-reasoned variant is fine when the path is clear. A change to a workflow primitive (skill, command, agent) with acceptance-test coverage gets at least 2 variants before editing even when the path looks obvious: primitives have several valid attachment points (start, mid, end, separate phase), each with a different regression risk. Property labels follow the reply's language: Essence/Pros/Cons/Risks/Best for in English, Суть/Плюсы/Минусы/Риски/Подходит in Russian.
- **Variant Presentation**: the variants are the options of the single question that asks the user to choose; each option carries its own properties, and the trade-offs follow the option list inside that question. Do not also write the variants as standalone blocks before the question: two copies drift, and the reader reads both to answer once.
- **Variant Layout**: every property is its own labelled bullet — `**Essence:**`, `**Pros:**`, `**Cons:**`, `**Risks:**`, `**Best for:**` (in a Russian reply `**Суть:**` and so on) — under the option title, Essence first, with the trade-offs as a block after the option list. The reader compares options property by property and must see a missing property as a missing line, so an option written as one paragraph, or squeezed into one line separated by commas, semicolons or dashes, is a defect. This holds for every option set in a reply, not only the first: a later choice — a failure policy, a key to count on, a rollout order — carries the same labelled lines and its own trade-offs. The layout must survive Markdown rendering: a letter tag such as `A.` is not a list marker, so a title written right after the question line or the previous option's last bullet merges into that line and vanishes. Put each option title in its own bold paragraph (`**A. <title>**`) with a blank line before and after, and write the bullets flush left, not indented under a numbered question.
- **Self-Contained Questions**: every question is answerable from itself and its options alone, because the reader often jumps straight to the options. State inside it what is decided and what the answer changes; "Which of the above?", a bare "Your choice?", and "Which variant do you prefer?" with nothing restated are defects.
  - **Each option stands on its own**: a short title after its letter or number, which the reader answers with, and an `**Essence:**` line saying what would be done, to what, and what the reader gets. A short reply option with no analysis (Apply / Skip / Edit) has no Essence line; its title says it alone.
  - **Name things in words, never by a report's ids,** in every line of the option; ids slip in most often in Pros, Cons and Risks. Write "the checkout errand on the shop site", not `E4`; "the search box ignoring the first keystroke", not `N3`. A label in parentheses after a general phrase — "the two most expensive errands (E4, E3)" — is still a bare label.
  - **A number keeps what it measures** in the same sentence: "page text takes about 40% of the cost", not "a 40% share"; a sum says whose cost it is.
  - **A group phrase is a pointer**: a count ("the four slow pages"), a category ("the issues found"), a superlative ("the costliest runs"), "these", "as above", "the current round", or a partial list with "such as". Replace it with every member, named in words, in that option, even when the list is long or the report above already has it; if the set does not fit, drop the group. Test: with the report deleted, could the reader name every member from this option alone?
  - **A word coined in this session** gets a short explanation inside the option; one elsewhere in the reply does not count.
  - Before sending, read each option alone, line by line, and replace every label (letters plus digits such as `E4` or `N3`), number, group phrase and coined term with words, or remove it.
- **No Catch-All Option**: add no option whose only content invites a free answer — "Other", "Something else", "Your own variant", "Tell me what you need" — in chat or in an IDE's question tool (`AskUserQuestion` and the like): the user can always type a free reply. An option naming a concrete alternative is real even when its title starts with "Other" — "Another order: measure first, then trim" is fine.
- **User Decision Gate**: do not detail the implementation plan until the user explicitly selects a variant.
- **Plan Persistence**: after the selection, save the detailed plan to `documents/tasks/<YYYY>/<MM>/<slug>.md` in the accepted task format, whose template the `write-gods-tasks` skill defines; chat-only plans are lost between sessions.
- **Proactive Resolution**: before asking the user, exhaust the codebase, docs and web for the answer; unnecessary questions slow the workflow. A contradiction is the exception: raise it and stop ("Contradictions stop the work" in Core Project Rules).

## TDD Flow

### Code TDD (TypeScript)

1. **RED**: write a failing test (`deno test <id>`) for new or changed logic.
2. **GREEN**: write minimal code to pass it.
3. **REFACTOR**: improve code and tests without changing behaviour; re-run `deno test <id>`.
4. **CHECK**: run `deno task check` (formatter, linter, every test the gate runs) — not a bare `deno test` from the root, which also discovers `scripts/acceptance-tests/lib/runner_test.ts` (it spawns live agents) and the test files of the gitignored SWE-rebench checkouts under `scripts/benchmark/runs/`. The work is not done after GREEN: skipping CHECK leaves formatting errors and regressions undetected.

#### Code Test Rules

- Test logic and behaviour, not constants or templates: they change without breaking anything.
- Tests live in the same package; testing private methods is fine when it improves coverage of complex internals.
- Write code only to fix failing tests or reported issues — no speculative implementations.
- No stubs or mocks for internal code: real implementations expose integration bugs that stubs hide.
- Run all tests before finishing, not just the ones you changed.
- When a test fails, fix the source, not the test: no editing it to pass, no error swallowing or skip logic.
- Do not create source files with guessed or fabricated data to satisfy imports; a missing data source is a blocker (see Diagnosing Failures).

### Acceptance Test TDD (Skills/Agents)

**For Skills:**
1. **RED**: write an acceptance scenario (`framework/<pack>/skills/<name>/acceptance-tests/<scenario>/mod.ts`) for the new or changed behaviour and run it. It must fail, which proves it tests something real.
2. **GREEN**: update SKILL.md (`framework/<pack>/skills/<name>/SKILL.md`) until the scenario passes.
3. **REFACTOR**: improve text or scenario clarity without changing behaviour; re-run the scenario.
4. **CHECK**: all acceptance tests for the affected primitive run on the user side (or in CI). Hand off with `set -a; . ./.env; set +a; deno task acceptance-tests -f <primitive-id>`: the runner does not read `.env` itself, and without the exported `CLAUDE_CODE_OAUTH_TOKEN` every claude-arm scenario aborts with `OAuth session expired`, which reads as an expired token when the token is fine. Use the same prefix for your own single-scenario runs. Fix reported failures by re-entering RED→GREEN on the failing scenario.

**For Agents (subagents):**
1. **RED**: write an acceptance scenario (`framework/<pack>/agents/<agent-name>/acceptance-tests/<name>/mod.ts`) with the `AcceptanceTestAgentScenario` base class (field `agent` instead of `skill`). Run it; it must fail.
2. **GREEN**: update the agent (`framework/<pack>/agents/<agent-name>.md`) until the scenario passes.
3. **REFACTOR**: improve the prompt or scenario clarity without changing behaviour; re-run the scenario.
4. **CHECK**: run all acceptance tests for the affected agent and fix all failures.

**Who runs acceptance tests**:

- RED, GREEN, REFACTOR — the agent runs the scenario(s) being authored or iterated, and only those. This cannot be deferred to the user: a single scenario is local and reversible (sandbox + cache, not in the `Executing actions with care` taxonomy), so LLM cost or duration is no reason to defer.
- CHECK (the full sweep over all scenarios of the affected primitive) — defer to the user, because a primitive may carry 10–25 scenarios and the sweep is hours and significant LLM cost. The hand-off lists the new or changed scenarios already verified, the cache state, and the exact command (`deno task acceptance-tests -f <primitive-id>`). Run the sweep yourself only when the user explicitly authorises it for the current task.
- When a guard (`system_health`, `process_watchdog`) blocks even a single-scenario run, report the blocker and its cause, then wait, retry or hand off; never pre-emptively use override flags or environment variables.

#### Acceptance Test Rules

- Every command/skill/agent change has an acceptance scenario (new or existing) covering the changed behaviour.
- Write the scenario before changing the primitive (RED). If it passes before the change, it tests the wrong thing — revise it.
- Scenarios test observable behaviour (checklist items), not internal wording.
- One scenario per distinct capability or edge case; do not overload one scenario.
- **Grep before writing a near-duplicate scenario,** since each redundant scenario costs a full run of LLM time. Before a scenario aimed at a keyword, branch label or verdict value, grep the target SKILL.md (or agent.md) for that label. Labels that share one execution path (e.g., `Request Changes` and `Needs Discussion` both route to `output report + STOP`) get one scenario, with the label tolerance written into the checklist text; a new file is justified only when the code path differs.
- Run all acceptance tests for the affected primitive before finishing, not just the new one.
- Skills use `AcceptanceTestScenario` (field: `skill`). Agents use `AcceptanceTestAgentScenario` (field: `agent`).
- **Prove the fixture baseline green before planting a defect.** A planted failure means something only when the scenario's verification command passes beforehand; on a red baseline the judge cannot separate your failure from the ambient one. Copy the fixture to the scratch dir, materialize the files `setup()` writes, run the command there before the first scenario run, and pick a command that is green — `deno lint` instead of `deno task check`, if need be. Typical reasons a fixture is not green:
  - its own check is red: `framework/core/acceptance-tests/agents-rules/fixture` fails `deno task check` out of the box, because `src/fetchers/local-fetcher/fetch-content.e2e.test.ts` reads a `fixtures/` directory that is not in the repo;
  - a setup-written file fails the sandbox's lint: a `jsr:` import in a setup-written test trips `deno lint` (`no-import-prefix`), so assert without imports in fixture tests;
  - a wrong glob hides its tests: `find -name '*_test.ts'` reports nothing on a fixture whose tests are named `*.test.ts`, which reads as "no coverage". The same baseline run tells you which tests it really has.
- **A rule about how the agent writes needs a defect that reproduces on the arm the runner drives.** For layout, phrasing and formatting rules the default arm (claude `claude-sonnet-5-5`) may write correctly whatever the rule says, and then the scenario passes on the old text too and can never go red. The same happens when the defect sits at a step that needs a host tool the sandbox lacks (listing, messaging or archiving sessions): the agent never reaches it, so assert a consequence that does show there, such as what the final report says, and name the rest as `manual`. Before authoring one, run its query against HEAD on the default arm and confirm the defect appears. A scenario green on both texts is a regression guard at best, and the SRS must say so instead of citing it as acceptance. When the defect reproduces only on another model or arm, name it in the run (`-i codex`, `-m claude-haiku-4-5`). The claude arm needs a live `CLAUDE_CODE_OAUTH_TOKEN` in `.env`; an expired one aborts the session before the agent starts with `Agent session is not authenticated (matched: "OAuth session expired")`, and only the user can refresh it (`claude setup-token`).
- **A planted defect has exactly one obvious fix.** When a checklist item asks the agent to name the next step, plant a violation with a determinate remedy: `no-unused-vars` (delete the variable) or `prefer-const` (change `let` to `const`). Not `no-explicit-any`: the right type is not knowable from the lint output, and an agent that declines to invent one behaves correctly, so treating the refusal as a defect sends you editing the shipped primitive for nothing.
- **A before/after disagreement on one run is not a regression until both sides are resampled.** Parity smokes for harness changes run each scenario once per side, and interactive scenarios (persona, emulator, judge-graded format) are flaky on their own. When single runs disagree, run the scenario `-n 4` on both sides — the old revision in a scratch worktree — and compare pass rates and failed checklist items. Diff the agent's inputs too (model, effort, instructions length, first messages in the raw session): identical inputs and the same failing items on both sides mean model variance, not a transport regression.
- **No test-fitting.** When a scenario fails, first decide whether the problem is in the skill/agent or the scenario. Signs of test-fitting: the userQuery hints at the correct approach, the simulatedUser/persona scripts the exact answer, mocks leak internal logic, setup pre-creates artifacts the skill should produce. Fix the skill/agent first; adjust the scenario only when it is wrong itself.
- **Do not assert that the agent read `AGENTS.md`.** Codex and Claude Code load the project instructions into the system prompt before the first turn, so the rollout shows no read of the file even when the agent quotes it verbatim, and an item like `reads_agents_md` fails a correct run. Assert the observable consequence — the derived value, the quoted sentence, the file written with the project's convention — and let the item say "read it OR quoted it".
- **Mocks are static.** The hooks-based mock mechanism returns the same `reason` string for every invocation of the mocked tool, so conditional logic (`if`/`case`/`$`) in a mock value shows as raw text instead of running. One mock = one response.

## Diagnosing Failures

Find the root cause; a workaround that hides it is worse than an unresolved issue with a correct diagnosis.

1. Read the relevant code and error output before changing anything.
2. For acceptance-scenario behavioural failures (exit code fine, checklist score low), read `acceptance-tests/runs/latest/<scenario-id>/run-1/judge-evidence.md` before editing the SKILL.md: text edits cannot fix execution paths the agent never takes (e.g., a composite skill delegating to a standalone skill via the Skill tool).
   - **Then always open the raw agent session**, the transcript the sandboxed CLI wrote for itself. `judge-evidence.md` is the judge's rendering; the `.jsonl` is the ground truth — which tools ran, with what parameters, and what the agent said to itself between them. An agent's claim that a capability was missing is not evidence: a tool-call count separates "cannot" from "did not" in one command, and the judge's prose never will. Count the calls before theorising:
     - codex: the rollout `<run>/<scenario-id>/run-1/bench-home/.codex/sessions/<YYYY>/<MM>/<DD>/rollout-<ts>-<uuid>.jsonl`. The judge writes none (it runs on the app-server with `ephemeral: true`, and its `CODEX_HOME` is one per run in a temp dir, outside every bench-home), so every rollout under a bench-home is the agent's. `jq -r 'select(.type=="response_item") | .payload | select(.type=="function_call" or .type=="custom_tool_call") | .name' <file> | sort | uniq -c | sort -rn` (the arguments sit in `.payload.arguments` / `.payload.input`; the agent's own text is `event_msg` lines of type `agent_message` and `agent_reasoning`).
     - claude: `<run>/<scenario-id>/run-1/bench-home/.claude/projects/<slug>/<uuid>.jsonl`. `jq -r 'select(.message.content|type=="array") | .message.content[] | select(.type=="tool_use") | .name' <file> | sort | uniq -c | sort -rn` gives the whole tool histogram; `grep -c '"name":"Task"' <file>` answers a single yes/no.
   - A slash command in the scenario's query or a `userPersona` reply (`/<skill> ...`) is expanded by the harness, so the trace shows no Skill tool call, and an item requiring the skill to be loaded fails though the agent did right. Check how the skill was asked for before blaming it; a plain-words request does produce the Skill call.
   - `[tools]` evidence lines do not appear in these traces — that enabler lives on the unmerged `worktree-agent-invocable-workflow-skills` branch. The tool-call data is in the `.jsonl`.
   - **Then interview the agent that failed, when the fix is a wording change.** The transcript shows what the agent did; only the interview shows which words it justified the act with, and those words need editing. The sandbox outlives the run, so resume the session in place. codex: `cd "$(readlink <run>/<scenario-id>/run-N/sandbox)" && CODEX_HOME="$(readlink <run>/<scenario-id>/run-N/bench-home)/.codex" codex exec resume <uuid> "<question>"` (the `<uuid>` is the tail of the rollout filename; `codex exec resume --last` picks the newest rollout under that `CODEX_HOME`). claude: `cd "$(readlink <run>/<scenario-id>/run-N/sandbox)" && HOME="$(readlink <run>/<scenario-id>/run-N/bench-home)" claude -p --resume <uuid> "<question>"` (source `.env` first; the `<uuid>` is the `.jsonl` filename). Ask neutrally, describing the situation without accusing: what made that choice better than the alternative, which phrase in the rule left room, what the rule would have had to say, how the user's instruction was weighed against it. Interview every failed run: agreement across runs separates a real defect in the text from one agent's rationalisation. On codex, open with "Do not invoke any skill; answer from memory", or a question about a reflect-shaped situation routes `codex exec resume` into the `reflect` skill and returns a skill run instead of an answer.
3. Apply "5 WHY" analysis to find the root cause.
4. When the root cause is fixable, fix it and re-run **the whole suite, not the test you were repairing**. This is a precondition for calling the repair done, not a TDD step: a test already red when you arrived is not a cycle you entered, so CHECK does not bind. Because the fix is local, the check tends to be made local too, and then nothing you did not think about gets run.
5. When the second fix attempt fails, stop and output a "STOP-ANALYSIS REPORT" (state, expected, 5-why chain, root cause, hypotheses). Wait for the user's help.

When the root cause is outside your control (missing API keys/URLs, missing generator scripts, unavailable external services, wrong environment configuration), stop immediately and ask the user for the correct values. Do not guess, invent replacements or build workarounds.

## Development Commands

### Shell Environment
- Run shell commands with `NO_COLOR=1`: ANSI escape codes waste tokens and clutter output. All project scripts auto-detect AI agent environments (`CLAUDECODE=1`) and disable colors themselves, so they need no prefix from Claude Code.
- Scripts you write respect the `NO_COLOR` env var (https://no-color.org/).
- **Keep a long command's progress and exit code visible.** When backgrounding a command (`run_in_background`, fire-and-poll, etc.), do not pipe it through `tail -N`: `tail` without `-f` buffers to EOF, so the output file stays empty and "still running" looks like "hung", and the pipe replaces the command's exit code with `tail`'s. Run a gate command (e.g. `deno task check`) as `cmd > file 2>&1` and read the verdict from the file's summary line; to follow it, use `Monitor` with `tail -f <path>`. To inspect a stuck background command, check `ps -p <pid> -o pid,pcpu,etime,command` rather than output presence.
- **Estimate durations from measured throughput, never from human effort.** Human proxies — SWE-bench `difficulty` labels (`<15 min fix` … `>4 hours` are human annotation times), story points, "how long would a person take" — systematically inflate agent wall-clock, which is set by `turns × tool-latency × model-throughput ÷ concurrency` and the per-session timeout cap. In priority order: (1) after a comparable batch, derive per-item wall-clock from observed throughput (`elapsed × concurrency ÷ items_done`) and extrapolate; (2) before any data, quote only the structural upper bound `session_timeout × ceil(items ÷ concurrency)`, labelled a ceiling, not an ETA; (3) when a `Monitor`/wakeup fires on the real completion event, prefer no ETA, and set the watcher's timeout from the ceiling.
- **A script that edits several files validates every anchor before it writes any file**: collect the replacements, assert each anchor against the text in memory, and write only after all asserts pass. Writing file by file with asserts in between stops half-way with some files edited.
- **No `\b` in `git grep -E` on macOS**: it matches nothing and exits 1, exactly like a clean search, so a check for leftovers passes while they are still there. Use `git grep -P '\bword\b'` or `git grep -w`. Before you rely on an empty result of any search, run the pattern on a line that must match.
- **Read-before-Edit**: Edit/Write require a prior Read of the same file in this session; content seen via Bash (`grep`/`sed`/`cat`) does not count. After locating a hunk with grep, Read the range, or the edit fails with "File has not been read yet".
- **Symlinked instruction files**: `CLAUDE.md` (repo root and `framework/`) are symlinks to the sibling `AGENTS.md`, and file-editing tools refuse to write through symlinks. Edit the `AGENTS.md` target via Read+Edit. Never write through the shell (python/heredoc) to bypass an editing-tool refusal: the refusal signals a wrong target, not a dead end.
- **Leaked test processes hold the runner and trip `system_health`.** Judge them by age, not presence: a monitor that greps only for the success marker sees a load storm as "still running".
  - Before `deno task check`, look for stale `deno test` children of prior sessions: `ps aux | grep -E 'deno test -A' | grep -v grep`. Any running more than ~5 min at high CPU are leaks — kill them.
  - SWE-rebench agent sessions run the project's own test suite in the sandbox (e.g. `python3 tests/runtests.py <label>`), and Django's runner forks a worker pool (10 procs + a `multiprocessing.resource_tracker`). When a session dies, the pool is orphaned (reparented to PID 1) and burns CPU for hours, so `system_health` aborts every later session. Detect: `ps -Ao pid,etime,command | grep -E "tests/runtests.py|flowai-bench.*multiprocessing" | grep -v grep`. A young runner (seconds–minutes) is a legitimate test; one older than ~10 min with no active bench session (`ps aux | grep '[b]enchmark.ts run'`) is an orphan — `kill -9` it. Sweep after every benchmark run/batch and before diagnosing any `system_health` abort.
- **Safe deletion in SWE-rebench scripts/cleanup**: `rm -rf "$VAR/..."` with an unset or empty `$VAR` targets `/...`. Before any scripted `rm -rf`, assert the base var is non-empty and the dir exists (`[ -n "$OUT" ] && [ -d "$OUT" ] || exit 1`), never glob a possibly-empty variable path (`"$OUT"/*.log` becomes `/*.log`), and list the targets first in a dry run (resolve each with `pwd -P`, confirm it stays under the expected root).

### Standard Interface
- `check` — the main command for comprehensive project verification. Runs in order:
  - code formatting check
  - static code analysis (linting)
  - all project tests
  - skill validation
- `test <path>` — runs a single test file or suite. With no path it runs `scripts/` minus the same exclusions as `check` (`runner_test.ts`, `scripts/benchmark/runs/`).
- `dev` — watches `scripts/` and re-runs the formatter and linter on every change (`scripts/task-dev.ts`).

### `deno task check` Output Quirks

- **Never let `deno task check` in a scratch worktree see `AUTO_INSTALL_PLUGINS=true`.** Its `sync-plugins-local` step re-points the user's Claude plugin marketplace at the tree it runs in; the gitignored `.env` of the main checkout sets that flag, and `shouldAutoInstall` (`scripts/sync-plugins-local.ts`) lets the process env override a missing `.env`. It works one way only: `true` switches the step on, while `AUTO_INSTALL_PLUGINS=false` or an unset variable falls back to `.env`, so in the main checkout the step runs whatever you pass. A worktree made for a parent baseline or a probe is deleted minutes later, leaving the marketplace broken for the user's next session. Run `env -u AUTO_INSTALL_PLUGINS deno task check` there, never copy `.env` in, and confirm the log has no `[sync-plugins-local]` line with `grep -c '^\[sync-plugins-local\]'` — the bare word also matches three test names from `sync-plugins-local_test.ts`.
- **The verdict is the final `N passed | M failed` summary, not the `=== FAIL` strings**: grep for the `failed` count, not for `FAIL`. These look like failures and are not:
  - The output always contains three intentional fixture lines from the `runCommandsInParallelBuffered` tests in `task-check_test.ts`, which verify that the parallel runner reports failed sub-commands. Stopping on `=== FAIL deno eval Deno.exit(...)` without the summary line is a false alarm.
    ```
    === FAIL deno eval Deno.exit(42) ===
    === FAIL deno eval Deno.exit(1) ===
    === FAIL deno eval Deno.exit(2) ===
    ```
  - `scripts/acceptance-tests/lib/process_watchdog_test.ts` is timing-bound: it waits up to 2000 ms for a process group to collapse and under host load fails with `pgid=<N> never reached 1 members within 2000 ms`. Re-run the file before fixing anything: `deno test -A scripts/acceptance-tests/lib/process_watchdog_test.ts`. Load noise → a different test fails on the retry, or all pass; a real defect → the same test fails three runs in a row. Exception: the `rss-bloat trip` test was flaky for a real reason and is fixed (`scripts/acceptance-tests/lib/rss_bloat.py` keeps every page hot, so macOS cannot compress the bloat away), so a failure there means the watchdog regressed.
  - `scripts/acceptance-tests/lib/acp/acp_agent_session_test.ts` spawns a real bridge through the `system_health` guard, so above 4 load per CPU four of its tests fail together: two with exit code `75` where `1` or `0` is expected, two with `[health] aborting spawn: system unhealthy`. That is the guard refusing to start, not a session regression: read `load1` from the message, wait until the load drops, re-run the check, and do not raise the threshold variables it names.

- **Findings in untracked files only warn.** `check-traceability`, `check-task-format` and `check-salp` print a finding in a file git does not track in a block headed `finding(s) in untracked files` and do not fail on it, because in a shared checkout such a file may belong to another session ([REF:fr:maint.untracked | FR-MAINT.UNTRACKED]). Your own new file sits in that block too until it is staged: `git add` it before the run you take as the gate, and read the block as well as the exit code.
- **The scenario start-up check rebuilds only what changed.** `scripts/check-scenario-setup.ts` builds each acceptance scenario's sandbox up to the agent start and remembers a pass in the gitignored `acceptance-tests/cache/preflight.json` ([REF:fr:accept.preflight | FR-ACCEPT.PREFLIGHT]). After an edit to `framework/` outside the scenario directories or to `scripts/acceptance-tests/lib/` it rebuilds all 669 sandboxes, about 100 s on a loaded machine; otherwise about 1 s. A `[scenario-setup] <id> (<arm> arm): cannot start` line names the scenario and the first line of the error; repeat one with `deno run -A scripts/check-scenario-setup.ts -f <id> --no-cache`.

### Lint Exclude / Test Ignore Drift

- `deno.json` `lint.exclude` and the `scripts/task-check.ts` `--ignore` flag must list the same paths (`framework/*/skills/*/acceptance-tests/`, `framework/*/agents/*/acceptance-tests/`, `framework/*/acceptance-tests/*/fixture/`). `fmt.exclude` is narrower on purpose: it skips only the `fixture/` directories, so a scenario's `mod.ts` is formatted and `deno task check` fails on an unformatted one — run `deno fmt <path>/mod.ts` after writing a scenario. The lists drift in practice, so a new ignore pattern goes into each list it belongs to. Drift symptoms:
  - A (lint vs test): lint passes, but the test phase imports fixtures as production code (`no-explicit-any` errors in `*/fixture/*.ts`).
  - B (lint vs fmt): pre-flight `deno fmt --check` fails on intentionally malformed fixture files (e.g. a fixture seeded with formatting drift to exercise a scope-violation gate).
- A fixture path passed to `deno fmt` explicitly overrides `fmt.exclude`, so `deno fmt <fixture-dir>` reformats every foreign fixture file in it. Format only the whitelist — `deno fmt scripts framework deno.json` — and let the config decide what is skipped.
- **An excluded test module is a blind spot, not a file that stopped mattering.** `scripts/task-check.ts` passes `--ignore` for `scripts/acceptance-tests/lib/runner_test.ts` because it spawns live agents, so the gate neither runs nor type-checks it. When a change alters a contract such a module uses, run it by hand (`deno test -A <path>`) before calling the change done. Fakes there are the trap: a `judgeClient` stub cast with `as unknown as typeof evaluateChecklist` bypasses the type system, so widening the real function's return type breaks the stub at runtime, silently.

## CI/CD

Consumed by the `push` atom (FR-ATOM-PUSH.CI-AWAIT) to await build completion and seed `investigate` on failure. The Status command receives the pushed SHA via `$SHA` and must be single-shot (exit 0 = green, 1 = red, 2 = in-progress); the atom enforces the iteration cap by re-invoking.

- **Provider:** github-actions
- **Runner:** `ubuntu-latest` — no `/bin/zsh`, no macOS `path_helper`, no `/etc/zprofile`. A test that spawns a host shell or another host binary `stat`s the candidates first and runs whichever is installed (failing loudly when none is), or it passes on the Mac and fails only on the runner.
- **Triggers:** `push` to `main` and `pull_request` targeting `main` only (`.github/workflows/ci.yml`). A feature branch gets a run for its SHA only while a PR to `main` is open; without one, `gh run list --commit "$SHA"` stays empty forever and the poll would end in a false `CI ANOMALY`. Check `gh pr list --head <branch>` first: no PR → report "no CI run: the workflow does not trigger on this branch" and skip the await.
- **Remote ahead of `main` is the normal case after a release.** Every `feat:`/`fix:` push makes CI commit `chore(release): <version>` to `main`, so the next push from a checkout that has not fetched is rejected as non-fast-forward. That commit touches only `CHANGELOG.md` and `deno.json`. Integrate it with `git merge -m "merge: integrate CI release <version>" <sha>`, as the history does dozens of times, not with a rebase: parallel sessions keep this checkout dirty, `git rebase` refuses on unstaged changes, and `git stash` would take their work. Before merging, list what the remote changed with `git diff --name-only HEAD...@{u}` — three dots, because the two-dot form also lists your unpushed commits and shows an overlap with the dirty files that is not there. A real overlap makes `git merge` refuse: merge and push from a temporary detached worktree (`git worktree add --detach <scratch> HEAD`, then `git -C <scratch> merge origin/main` and `git -C <scratch> push origin HEAD:refs/heads/main`), never by moving the dirty files aside, and leave local `main` behind the remote until their owners commit.
- **Status command:** `RID=$(gh run list --branch "$(git rev-parse --abbrev-ref HEAD)" --commit "$SHA" --limit 1 --json databaseId,status,conclusion); echo "$RID" | jq -e '.[0].status == "completed" and .[0].conclusion == "success"' >/dev/null && exit 0; echo "$RID" | jq -e '.[0].status == "completed"' >/dev/null && exit 1; exit 2`
- **Logs command:** `gh run view --log-failed "$(gh run list --branch "$(git rev-parse --abbrev-ref HEAD)" --commit "$SHA" --limit 1 --json databaseId --jq '.[0].databaseId')"`
- **Run URL command:** `gh run view --json url --jq .url "$(gh run list --commit "$SHA" --limit 1 --json databaseId --jq '.[0].databaseId')"`
- **Poll interval:** 15 seconds — green builds here run `deno task check` and complete in ~30–60 s; a 60 s poll wastes a full cache window on a build that may already be done.
- **Wall-clock budget:** 180 seconds (3 minutes); anything longer is an anomaly (hanging job, queue starvation, runner outage). When the iteration cap (`ceil(budget / poll interval)` = 12) runs out without a terminal status, the push atom stops with a loud `CI ANOMALY` report (run URL + last-known status) instead of a silent timeout; treat a >3 min build as an incident worth manual investigation.

> **Before you start:** find the SRS (`documents/requirements.md`) and SDS (`documents/design.md`) sections that concern the task — grep by FR id, component name, or heading — and read only those. Do not read either file in full as a session preamble: whatever you read rides along in every later turn. The full documents are the reference to return to, not the warm-up.
