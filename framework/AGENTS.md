# Framework (Product)

Source of truth for end-user packs (skills, agents) distributed via [flowai](https://github.com/korchasa/flowai).

## Responsibility

- `<pack>/pack.yaml` — pack manifest (name, version, description, scaffolds).
- `<pack>/skills/` — every workflow primitive, all **agent-invocable** (`SKILL.md` directories), named in short kebab-case. Source files do not declare `disable-model-invocation`, and no writer injects it. There is no user-only `commands/` kind; a pack that still has one fails the build (FR-PACKS.AGENT-COMMIT). Benchmark scenarios are co-located in `<pack>/skills/<skill>/acceptance-tests/`, in two categories per skill:
  - **Execution scenarios** (1+ per skill): the skill produces correct results when triggered.
  - **Trigger scenarios** (FR-ACCEPT.TRIGGER): description matching is correct. One positive (`trigger-pos-1/mod.ts`) the skill should activate on is required. Two negatives are optional: an adjacent-negative (`trigger-adj-1/mod.ts`) where a different skill is the right match, and a false-use-negative (`trigger-false-1/mod.ts`) inside the skill's domain but with the wrong intent. Write a negative only for a genuine neighbour or the boundary between two skills, never for an off-domain query or one that tells the agent not to use the skill. Coverage is gated by `scripts/check-trigger-coverage.ts`; authoring guidance is in `write-agent-benchmarks` §6.1.
- `<pack>/agents/` — canonical, IDE-agnostic agent definitions (`<agent-name>.md`): `name` + `description` frontmatter and a shared system prompt body. The plugin build (`scripts/build-plugins.ts`) does the IDE-specific transformation. Benchmark scenarios are co-located in `<pack>/agents/<agent-name>/acceptance-tests/`.
- `<pack>/assets/` — shared templates (AGENTS.md templates) used by several skills and the acceptance test runner.
- `<pack>/acceptance-tests/` — pack-level acceptance scenarios (e.g., AGENTS.md rules verification) with shared fixtures.

### Installation shape

`<pack>/skills/` installs into `.{ide}/skills/`. IDE-level native slash-command directories (`.{ide}/commands/`) belong to the user — the framework never writes there.

## Packs

- `core` — base workflows (commit, plan, review, push, ship, init, session-status, etc.) + core agents.
- `devtools` — skill/agent authoring tools.
- `engineering` — procedural engineering knowledge (deep-research, write-prd, etc.).
- `swarm` — one manager session and its child sessions: the manager's task file is the ledger; each child keeps its state in an ignored working file `.swarm/<slug>.md` and gets no task file (three skills: start-child, children-status, close-swarm; each child records its state with `session-status` from `core`). Session control exists only in the Claude desktop app; elsewhere each skill does its file-side work and says what it could not do.
- `modes` — reply modes for the current session (five skills: concise-mode, explanatory-mode, learning-mode, proactive-mode, default-mode). A mode is a standing instruction until another mode skill or `default-mode`; it never relaxes safety, confirmation or verification rules.

## Key Decisions

- Scripts in `<pack>/skills/*/scripts/` are standalone-runnable: a Deno script uses `jsr:` specifiers and no import maps; a Python script uses the standard library only. Prefer Python for a script a skill step tells the user's agent to run: the framework cannot assume Deno is installed there, and a script that fetches a missing runtime over the network can blow the step's timeout and leave the agent shipping a broken result.
- Nothing shipped under `<pack>/skills/<name>/` spells out this repo's own documentation layout: `check-skills.ts` (FR-UNIVERSAL.DOC-SCHEMA) rejects the literals `documents/tasks/`, `documents/requirements.md` and `documents/design.md` in every file there, bundled `scripts/*.py` and their `*_test.ts` included; only `acceptance-tests/` paths are exempt. Write "the `tasks` role from AGENTS.md" in prose, and in a test build the path from parts (`["documents", "tasks"].join("/")`) when a fixture needs the default.
- Skills follow the [agentskills.io](https://agentskills.io/home) standard.
- Agent format is canonical (IDE-agnostic); the plugin build adds IDE-specific frontmatter.
- Scaffolded artifact mapping is declared in the `pack.yaml` `scaffolds:` field (primitive-name → artifact paths).

## IDE Behavior Notes

- **Claude Code skill routing has two surfaces**: the model's preloaded skill catalog (frontmatter `description`) and a runtime directory listing of `.claude/skills/` that the agent can read mid-conversation, which lets it invoke a `Skill` tool call by directory name even when the description does not match the query. Consequences: (1) descriptions cannot fully suppress activation — the directory name is also a routing key; (2) trigger acceptance tests (FR-ACCEPT.TRIGGER) treat "agent reads `SKILL.md` to answer a meta-question about the skill" as a positive, not a false-use trap; (3) description quality controls *preference* among installed skills, not absolute *availability*.

## Composite Skill Authoring (FR-SKILL-COMPOSE)

Composite and atomic SKILL.md files are **gitignored build artefacts**: never hand-edit them, and do not expect them in git. Source of truth: `framework/atoms/<name>.md` atom files + `framework/composites/<name>.md` composite wrappers + the `framework/composites.yaml` manifest, all consumed by [scripts/generate-skill-composites.ts](../scripts/generate-skill-composites.ts). Every consumer — `deno task check`, `deno task acceptance-tests`, `deno task build-plugins`, and the CI `Build framework tarball` step — runs `--write` before reading SKILL.md, so the rendered output is always current and no tracked copy can drift. Manual regeneration: `deno run -A scripts/generate-skill-composites.ts --write` (idempotent). A test file run by hand (`deno test <path>`) is not such a consumer: in a fresh worktree run the generator first, or tests that read the packs fail with `missing SKILL.md in …`, which reads as a defect of the change and is not one. The generated paths (`--list-targets` prints them) are listed in `.gitignore`; the generator's `checkGitignoreParity` fails the build when that list and `--list-targets` disagree.

The rules below describe what the generator emits and what its canon validator enforces. They are for the maintainer who edits `framework/atoms/*.md` or `framework/composites/*.md`, not for the agent that runs the SKILL.md.

1. **No delegation** _(machine-enforced)_: generated SKILL.md contains a `**No delegation**` rule in `<rules>` telling the agent to execute the inlined steps directly and not invoke the source primitives via the Skill tool. The wrapper's `<rules>` block supplies the text; the canon validator rejects a composite without it.
2. **No source-skill names in description** _(machine-enforced)_: the frontmatter `description:` names no atom from the manifest, because a named source skill prompts the model's classifier to invoke it via the Skill tool. The canon validator greps the description against the `framework/composites.yaml` `atoms:` keys and fails the build on a match.
3. **Self-contained marker** _(machine-enforced)_: the description includes the exact phrase "Self-contained — execute the inlined steps directly", so the agent treats the composite as terminal. The canon validator rejects a composite without it.
4. **Verdict Gate explicitness** _(machine-enforced)_: an inter-phase verdict gate tells the agent what to do on each verdict, the success case included (e.g., "Approve → DO NOT commit yet. Continue with the Commit steps below."). Gate text lives in `<gate after="N">…</gate>` blocks inside the wrapper; the canon validator requires Approve and a reject path (Request Changes / Needs Discussion / Reject) in the same gate.
5. **One `<step_by_step>` per atom slot**: each atom source contains exactly one `<step_by_step>` block, and the atom canon validator rejects more. The composite renderer extracts that block per phase and emits it under a `### <title>` heading.
6. **Token budget**: a rendered composite SKILL.md stays under `SKILL_MAX_LINES` (currently 700), an atom source under `ATOM_MAX_LINES` (currently 1000). Their single source of truth is `scripts/lib/skill-limits.ts`, imported by both the generator canon and `scripts/check-skills.ts`, so a bump goes into that one file. The 10000-token cap from `FR-UNIVERSAL.DISCLOSURE` (`SKILL_MAX_TOKENS`) is relaxed for composites; the exempt list is derived live from `framework/composites.yaml` via `scripts/lib/composite-list.ts`, so a composite added to the manifest is exempt automatically.
7. **Size budget — for atom editors**: rendered composite size = wrapper base + Σ (each atom's `<step_by_step>` block size) + per-phase heading. Edits to an atom outside its `<step_by_step>` block (frontmatter, Context, Rules, Verification) do not inflate composites. Before growing an atom, estimate the impact: `awk '/<step_by_step>/,/<\/step_by_step>/' framework/atoms/<id>.md | wc -l` × (number of composites consuming the atom) + current `wc -l framework/core/{skills,commands}/<composite>/SKILL.md`. A composite hitting `SKILL_MAX_LINES` is the moment to weigh compressing the step_by_step block against bumping the cap.
8. **Atom phrasing — anchor pronouns explicitly** _(authoring rule)_: LLM-driven execution resolves words like "SAME / above / earlier / this" against the most recent context entry, which may not be the antecedent the author meant. When writing or editing atoms:
   - "Run the SAME command" → "Run the SAME `test`/`check` command from step 2a"
   - "as above" → "as in step N"
   - "this directory" → "the session-id'd scratch dir from Rule 10"
   - "the same way" → name the prior step explicitly.
   Cover every step that says "SAME / above / earlier" with at least one acceptance scenario that executes it, as `review-no-change-no-alarm` does for the JiT-subset Step 2b.
9. **No wrapper-level params** _(machine-enforced)_: `_params:` blocks are allowed only inside `framework/atoms/*.md`. Declaring `_params:` in a `framework/composites/*.md` wrapper frontmatter makes the generator fail with `wrappers MUST NOT declare _params: (use atom-level params instead)` (see `scripts/generate-skill-composites.ts` function `renderCompositeTarget`). So composites cannot be parametrized at the wrapper level (e.g., "ship with-or-without Plan phase via a flag"): a new SDLC-cycle variant is a separate composite in `framework/composites.yaml`, as `ship-from-plan` sits next to `ship`.
10. **A block branch stands on a line of its own** _(machine-enforced)_: a `<param-branch>` that spans several lines brings its own list number, emphasis and sub-bullets, so its `{{PARAM}}` placeholder is the only thing on its line. Wrapped in a marker (`6. **{{TERMINATION}}**`) it renders a step numbered twice; quoted inside a sentence it pastes the whole block into that sentence. `parseAtomSource` rejects such a placeholder for every choice of the parameter, and the canon validators reject a rendered list item that opens with a second number. To refer to that step from another step, write its number ("continue to step 7").

To add a composite: write `framework/atoms/<name>.md` files for any new phases (or extend an existing atom with a new `<param-branch>` value), write a `framework/composites/<name>.md` wrapper (frontmatter + body with a `{{PHASES}}` marker + `<inline-phase index="N">` and `<gate after="N">` blocks as needed), add the entry to `framework/composites.yaml`, then run the generator and `deno task check`.

## Benchmark Fixture deno.json Contract

When an acceptance scenario runs `deno task check` (or any project-check command) inside the sandbox, the fixture's `deno.json` excludes the copied framework and bench artefacts from fmt/lint/test:

```json
"fmt":  { "exclude": [".claude/", "documents/", "acceptance-tests/"] },
"lint": { "exclude": [".claude/", "documents/", "acceptance-tests/"] },
"test": { "exclude": [".claude/", "acceptance-tests/"] }
```

Otherwise the sandbox's `deno fmt --check` and `deno lint` apply to the copied `framework/`-as-`.claude/` tree, which drifts from the sandbox project's formatting and lint rules, and a happy-path item like `check_gate_enforced` fails with the agent reporting an fmt diff in files it never touched. The template is `framework/core/skills/implement/acceptance-tests/tdd-cycle-completes/fixture/deno.json`.

### Framework primitive placement

Every new workflow primitive goes to `framework/<pack>/skills/<name>/` with a short kebab-case name, including one the user mostly calls by `/<name>` (`push`, `ship`, `update`). Its description carries a WHEN-trigger and names the neighbouring primitive it is not for, and it ships a positive trigger scenario, plus negatives only where a genuine neighbour exists (FR-ACCEPT.TRIGGER). Never set `disable-model-invocation` in source: `check-skills.ts` and the plugin build both reject it.

Choose the pack by who can use the skill, not by the feature that motivated it: a skill any single session can run goes to `core` even when a new pack is its first consumer, or users who never install that pack lose it.

### Acceptance Test Infrastructure Smoke Test

Before writing or modifying a benchmark scenario for a skill, run one existing scenario of the same primitive to verify the infrastructure:

```sh
deno task acceptance-tests -f <existing-scenario-id>
```

If it finishes with 0 agent steps or "Unknown skill", the runner has an infrastructure bug (e.g., `copyFrameworkToIdeDir` not copying the primitive): fix the runner first, and write no new scenarios on broken infrastructure. The runner also pre-checks that `scenario.skill` is mounted in the sandbox before spawning the agent, and warns on suspiciously short agent output (< 200 chars with exit 0).

**A run's outcome can come from the setup, not from behaviour.** Rule these out before reading a verdict:

- **Only one `-f` counts.** The `acceptance-tests -f` flag accepts one substring (last wins), and multiple `-f` flags silently keep the last value. To run several scenarios, use a broader substring covering all of them, or start one single-`-f` invocation per scenario. Such invocations may run side by side when each gets its own `--lock <name>.lock`: without it the second one exits with `Another benchmark process (PID: …) is already running`.
- **"0 errors, 0 scenarios run" with exit 0 is a setup failure, not success.** Check stderr for "Error running scenario" lines; a common cause is a missing `fixture/` directory referenced by the scenario's setup hook.
- **A scratch worktree starts with an empty `.acp-bridges`, so every scenario in it dies with exit 124.** The runner resolves the ACP bridge from the tree it runs in, so in a worktree made for a parent baseline or a RED probe the agent never starts, the judge scores an empty transcript, and the timeout reads as "the agent hung". The log names it — `ACP bridge @agentclientprotocol/codex-acp@1.1.7 is not installed in <worktree>/.acp-bridges`. Run `deno task acp-bridges` inside the worktree before the first scenario.
- **A short run measured nothing.** Read the duration and token counters before the verdict: a normal run of a scenario takes 60–200 s and 200k–1.2M tokens, while one that exits 0 after seconds and a few tens of thousands of tokens was cut short, and the judge scored a fragment. Clear the scenario's entry under `acceptance-tests/cache/` and re-run, or the cache hands you the truncated verdict again.
- **`0 agent steps` is not an auth failure until auth is checked in the real environment.** `claude auth status` under `env -i` reports `"loggedIn": false` on a fully authorised machine, because the stripped environment cannot reach the credential store. Re-run it with the inherited environment, and read the Keychain entry's `mdat` timestamp (`security find-generic-password -s "Claude Code-credentials"`) to see when the token was last refreshed, before asking the user to log in again.
- **User-level skill collision (FR-ACCEPT-ISOLATION).** Claude Code's Skill tool resolves `~/.claude/skills/<name>/SKILL.md` (user-level) over `<sandbox>/.claude/skills/<name>/SKILL.md` (project-level) on a name collision, so without mitigation every framework-source `SKILL.md` edit routes the model to the developer's installed snapshot and the RED→GREEN cycle shows no change. The mitigation is `prepareAcpClaudeHome` (`scripts/acceptance-tests/lib/acp/auth.ts`, wired into the Claude profile's `prepareWorkspace`; the direct `ClaudeAdapter` was retired with the ACP migration). It builds `<workDir>/bench-home/` — a sibling of the sandbox, outside its cwd, so `git status` does not flag it — with an empty `.claude/skills/` and symlinks back to `~/Library/Keychains` and `~/.local/share/claude` for OAuth/Keychain auth, then exports `HOME=<workDir>/bench-home`. The bench never reads or writes `~/.claude/skills/`. Cursor/Codex/OpenCode have no such bug and pass through unchanged.
