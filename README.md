# flowai

An Assisted Engineering framework: the human owns intent and decisions; AI implements the code **and reviews it**.

The developer initiates and reviews every decision above the level of individual classes/methods — business, architecture, key technical choices — without being required to read code. The agent reports upward in terms of requirements and the class/method structure it builds; diff-level review stays available but optional. The framework's purpose is to prevent **cognitive (mental) debt** — the silent erosion of the human's mental model when AI makes unsurfaced decisions.

> **The flowai project spans four sibling GitHub repositories:**
> - **this repo (`korchasa/flowai`)** — the framework: skills, agents, packs.
> - **[`korchasa/flowai-plugins`](https://github.com/korchasa/flowai-plugins)** — the generated plugin marketplace this framework is distributed through. Rendered from `framework/<pack>/` by `deno task build-plugins` and pushed by the release job; no human-authored content.
> - **[`korchasa/flowai-workflow`](https://github.com/korchasa/flowai-workflow)** — universal DAG-based engine for orchestrating AI agents (YAML workflows, execution, validation, loops, resume). Published to JSR as `@korchasa/flowai-workflow`. Separate product, shares the flowai design philosophy.
> - **[`korchasa/flowai-experiments`](https://github.com/korchasa/flowai-experiments)** — parameterized empirical studies of AI agent platforms (e.g. max `CLAUDE.md`/`AGENTS.md` token budget at which an agent still follows an embedded rule). Informs framework design decisions.

## The Assisted Engineering Paradigm

Assisted Engineering is a development model where the human retains full authority over **every decision above the level of individual classes/methods** — business, architecture, design, key technical choices, final acceptance — while delegating implementation *and code review* to AI. The human is not required to read code: the agent reports upward in terms of requirements and the class/method structure it produces. Decisions above the class/method line are always initiated by the human; below it, the human trusts AI execution plus AI code review.

The model exists to prevent **cognitive (mental) debt** — the gap between what the system does and what the human understands it to do, which accrues silently whenever AI makes a decision the human never reviewed at any level.

**Division of responsibility:**

- **Developer (Intent owner: Architect + Decision-maker)**
  - Defines goals, constraints, and product decisions
  - Initiates every decision above class/method level
  - Reviews and approves plans and architecture
  - Reviews the agent's class/method-level narration (not the code)
  - Accepts or rejects results by behavior

- **AI Agent (Executor + Code reviewer)**
  - Analyzes the codebase and gathers context
  - Proposes implementation plans
  - Writes code following approved decisions
  - **Reviews its own code** and runs verification
  - Surfaces every above-class/method decision upward for approval
  - Narrates changes in class/method terms; keeps decision & architecture docs current

**Control flow:**

```
Developer: sets task, decides direction
    → AI: proposes plan + surfaces decisions above class/method level
        → Developer: reviews plan/architecture, approves or adjusts
            → AI: implements + reviews its own code, narrating in class/method terms
                → Developer: reviews the narration (diff optional)
                    → AI: commits approved changes
```

## Installation

flowai is distributed as a generated plugin marketplace, [korchasa/flowai-plugins](https://github.com/korchasa/flowai-plugins). How you consume it depends on whether your IDE can install a plugin:

- **Claude Code** and **Codex** install from the marketplace natively; installing needs no Deno toolchain. Some primitives run Deno scripts at work time, so keep `deno` on `PATH` if you use them: the `init` skill, the `engineer-*` skills, and the hooks of the `core` and `devtools` packs.
- **Cursor** and **OpenCode** have no plugin marketplace. Their users build the same tree locally and copy the rendered skills into `.claude/skills/`, which both IDEs read.

Jump to your IDE:

- **Claude Code** → [plugin marketplace](#claude-code)
- **Codex** → [plugin marketplace](#codex)
- **Cursor** → [build and copy](#cursor)
- **OpenCode** → [build and copy](#opencode)

All five packs — `core`, `devtools`, `engineering`, `swarm` and `modes` — ship the same way.

### Claude Code

Install flowai as a native plugin from the [korchasa/flowai-plugins](https://github.com/korchasa/flowai-plugins) marketplace. Each pack is published as a separate plugin on every framework release:

```sh
# Inside a Claude Code session:
/plugin marketplace add korchasa/flowai-plugins
/plugin install flowai@flowai-plugins
# Optional:
/plugin install flowai-engineering@flowai-plugins
/plugin install flowai-devtools@flowai-plugins
/plugin install flowai-modes@flowai-plugins
/reload-plugins
```

Skills are invoked under the plugin namespace: core uses `/flowai:`, while optional packs use `/flowai-<pack>:`, e.g. `/flowai:commit`, `/flowai:plan`, `/flowai:update`, `/flowai-engineering:deep-research`, `/flowai-devtools:engineer-skill`. Source primitive names are short kebab-case names; the plugin namespace carries the `flowai` brand. Cross-skill references inside skill bodies are rewritten to the namespaced form during build, and pack-level assets (e.g. `AGENTS.template.md`) ship inside each consuming skill — `/flowai:update` and `/flowai:init` work out of the box with no extra install step. Hooks declared by `core` (`chat-links-validate`, a turn-end check of file references in the chat answer, and `doc-anchors-validate`, a turn-end SALP anchor/reference check) and by `devtools` are translated to Claude Code's `hooks.json` format automatically.

> **`doc-anchors-validate` is Claude Code only and ships in `core`** (plugin `flowai`), so every flowai install gets it; it stays silent in a repository that holds no SALP token. This hook fires on turn-end (`Stop`) and feeds dangling/duplicate SALP anchor findings back to the agent; the reason prescribes delegating the mechanical fix to a subagent so the main agent resumes its primary task instead of fixing inline. Empirical probes (2026-06) show the mechanism is supported only on Claude Code: Codex does not emit a turn-end hook (`codex exec` fires `SessionStart` but never `Stop`; the feature flag also renamed `codex_hooks`→`hooks`), OpenCode's `session.idle` is observation-only (no way to send the agent back to fix), and the `cursor-agent` CLI does not execute `.cursor/hooks.json` hooks at all (those are a Cursor IDE-app feature). On those IDEs the hook is simply not installed/active — no degraded fallback.
>
> A consuming project that hits false positives on its own fixture/example layout (anything not matching flowai's built-in skip patterns) narrows the scan two further ways, both additive to the built-ins. Preferred: commit a `.salpignore` dot-file (`.gitignore`-style globs) next to the fixtures it silences — patterns are matched relative to that file's directory, deeper files override shallower, `!` re-includes, `#`/blank lines are skipped, so the exclusion travels with the code. Ad-hoc/non-committed: set `FLOWAI_DOC_ANCHORS_SKIP` to a comma-separated list of path substrings, e.g. `FLOWAI_DOC_ANCHORS_SKIP=fixtures,examples/,vendor/`.


### Codex

Install flowai as a native plugin from the same marketplace, using the Codex CLI:

```sh
# From a shell with Codex CLI installed:
codex plugin marketplace add korchasa/flowai-plugins
codex plugin add flowai@flowai-plugins
# Optional:
codex plugin add flowai-engineering@flowai-plugins
codex plugin add flowai-devtools@flowai-plugins
codex plugin add flowai-modes@flowai-plugins
```

`plugin add` materializes the plugin payload under `~/.codex/plugins/cache/` and writes `[plugins."<name>@flowai-plugins"] enabled = true`; start a **fresh Codex thread** to load newly installed skills and hooks. Codex receives the same generated `skills/` payload through `.agents/plugins/marketplace.json` and per-pack `.codex-plugin/plugin.json`.

Codex hook execution is feature-gated: enable `[features].plugin_hooks = true` in `~/.codex/config.toml` before relying on plugin hooks. Disable individual packs by setting `enabled = false` (or removing the `[plugins."<name>@flowai-plugins"]` table). Refresh by re-running `codex plugin marketplace upgrade flowai-plugins` and `codex plugin add <plugin>@flowai-plugins`.


### Cursor

Cursor has no plugin marketplace, so the skills are copied in by hand from the generated marketplace tree. Requires [Deno](https://deno.land/) v2.x.

```sh
git clone https://github.com/korchasa/flowai.git
cd flowai
deno task build-plugins
# Copy the packs you want into the project you work in:
cp -R dist/claude-plugins/plugins/flowai/skills/*        /path/to/project/.claude/skills/
cp -R dist/claude-plugins/plugins/flowai-devtools/skills/* /path/to/project/.claude/skills/
```

Cursor reads agent-invocable skills from `.claude/skills/` (`documents/ides-difference.md:176`), so no further wiring is needed. Repeat the build-and-copy to update. Agents and hooks are not installed this way: Cursor's agents live in `.cursor/agents/` and its hooks are an IDE-app feature the `cursor-agent` CLI does not execute.

### OpenCode

OpenCode has no plugin marketplace either — use the same build-and-copy path as for Cursor:

```sh
git clone https://github.com/korchasa/flowai.git
cd flowai
deno task build-plugins
cp -R dist/claude-plugins/plugins/flowai/skills/* /path/to/project/.claude/skills/
```

OpenCode reads skills from `.claude/skills/` as well (`documents/ides-difference.md:178`). Repeat the build-and-copy to update.

> **Security:** plugins execute arbitrary code at your user privilege. Only install marketplaces and plugins from sources you trust. The `korchasa/flowai-plugins` repository is a CI-generated mirror of this framework's packs and contains no human-authored content beyond `README.md` and `LICENSE`. See [REF:fr:dist.marketplace | FR-DIST.MARKETPLACE] for the build / distribution contract.

> **Primitive scope:** a framework primitive MAY declare `scope: project-only` in its SKILL.md frontmatter; the plugin build drops those from the rendered tree.

### Quick Start Prompt

Copy and paste the following prompt into your AI IDE (Claude Code, Codex, Cursor, OpenCode) to install and initialize flowai in your project:

> Install the flowai framework in this project:
> 1. Look up the install instructions for my IDE in https://github.com/korchasa/flowai#installation.
> 2. On Claude Code or Codex, add the `korchasa/flowai-plugins` marketplace and install the `flowai` plugin plus whichever optional packs match my stack.
> 3. On Cursor or OpenCode, clone `korchasa/flowai`, run `deno task build-plugins`, and copy `dist/claude-plugins/plugins/<pack>/skills/*` into `.claude/skills/`.
> 4. Run the flowai `init` skill to analyze the codebase and generate AGENTS.md files, documentation scaffolding, and development commands. On Claude Code call it as `/flowai:init`: a bare `/init` there starts Claude Code's own built-in command instead.

## Updating

Run `/update` (or plugin namespaced `/flowai:update`) in your AI IDE. It reconciles the current project with the installed framework templates:

1. Reads framework templates from project-local assets, plugin-local assets, or user-level assets
2. Compares them with project-owned artifacts (`AGENTS.md`, `CLAUDE.md`, scaffolded docs/config)
3. Proposes per-file migrations with diffs and confirmation
4. Leaves installed skills, agents, plugin caches, and user-level dirs untouched

To adapt project-local installed primitives to project specifics, run `/adapt`.

To pull a newer version of the primitives themselves, use your IDE's own plugin update (`/plugin update` on Claude Code, `codex plugin marketplace upgrade flowai-plugins` followed by `codex plugin add <plugin>@flowai-plugins` on Codex). On Cursor and OpenCode, re-run `deno task build-plugins` in a fresh checkout and re-copy the rendered skills.

## How It Works

flowai is a set of **Skills** and **Agents** — markdown instruction files that AI coding assistants (Cursor, Claude Code, OpenCode, OpenAI Codex, etc.) load into context to follow structured workflows.

- **Skills** (`framework/<pack>/skills/<name>/SKILL.md`) — workflows and capabilities. The agent picks them up automatically when relevant, and you can also call any of them by name (e.g. `/push`).
- **Agents** (`framework/<pack>/agents/<name>.md`) — role definitions with specialized capabilities.
- **Documentation** (`documents/`) — persistent project memory across sessions.

Skills install into `.{ide}/skills/`.

AI models lose context between sessions, and unsurfaced AI decisions erode the human's mental model (cognitive debt). flowai compensates by storing all decisions, requirements, and architecture in structured docs that the agent reads at the start of every session — and by surfacing every above-class/method decision to the human as work proceeds.

### Product vs. Development Tooling

This repository contains two distinct layers. Do not confuse them:

- **`framework/`** — **the product itself**. Skills and agents organized into packs that users install from the plugin marketplace. This is what flowai distributes.
- **`.claude/skills/`, `.claude/agents/`** — **internal development tooling**. Skills and agents used to develop flowai itself (acceptance test runner, cursor-agent integration, code generation helpers). These are NOT distributed to users. Tracked in git directly.

## Packs

The framework is organized into **packs** — modular groups of skills, agents, hooks, and scripts. Each pack has a `pack.yaml` with metadata. Users select which packs to install via `.flowai.yaml`.

### core

Base workflows for development (commit, plan, review, push, ship, init, etc.). Every one of them is a skill: the agent loads it when your request matches, and you can also call it by name.

**Skills:**
- `init` — project initialization (AGENTS.md, docs scaffolding, dev commands)
- `review-commit-push` — tail-of-cycle composite: review → commit → push → reflect on an already-written uncommitted diff (3 explicit gates; no planning or implementation phase)
- `finish-session` — closes a session: child sessions first → goal check → commit → push → reflect → notice to the parent session → archive (5 explicit gates; stops when a child or a goal is not done; messages and archives sessions only where the host can)
- `check-goals` — read-only check that everything asked for in the session is delivered, with evidence per goal
- `session-status` — a session writes its own state into its task file and opens its report with the state, what it needs from you and what is left
- `push` — safe git push (no `--force`, explicit upstream confirmation, post-push `@{u}==HEAD` verification)
- `ship` — terminal full-cycle composite: plan → implement → review → commit → push (4 explicit gates)
- `ship-from-plan` — SDLC continuation composite: takes a ready task file (with filled `## Solution`) and runs implement → review → commit → push (3 explicit gates; no planning phase)
- `update` — reconcile project AGENTS.md/CLAUDE.md/scaffolded artifacts with framework templates
- `adapt` — adapt project-local skills/agents/hooks/assets to project specifics (standalone)
- `commit` — streamlined atomic commits (targeted doc sync, inline grouping)
- `review-and-commit` — streamlined review + commit (reuses diff across phases)
- `implement` — TDD implement skill (RED → GREEN → REFACTOR → CHECK over a written plan)
- `plan` — task planning; writes persistent task files at `documents/tasks/<YYYY>/<MM>/<slug>.md` with `date`, `status`, `implements`, `tags`, and `related_tasks` frontmatter
- `epic` — structured feature specification for multi-session features
- `review` — QA + code review of current changes
- `reflect-by-history` — cross-session analysis of past IDE transcripts
- `investigate` — deep bug investigation via hypothesis-driven experiments
- `maintenance` — project health audit (16-category scan + interactive resolution)
- `setup-ai-ide-devcontainer` — AI IDE devcontainer setup
- `configure-deno-commands` — configure Deno tasks
- `tasks-overview` — current state of the project's tasks, archived ones hidden, via a project-local status script the agent writes for the project's own task storage
- `write-gods-tasks` — the accepted task format (GODS: Goal, Overview, Definition of Done, Solution, opened by a list of action points kept current) and its file template

**Agents:**
- `console-expert` — complex console tasks and command execution
- `diff-specialist` — git diff analysis and atomic commit preparation
- `surface-scout` — read-only enumeration of a change's full affected surface from the verbatim request (dispatched by `plan`)
- `plan-critic` — fresh-context adversarial review of a plan task file (dispatched by `plan`)
- `skill-adapter` — adapts a single skill to project specifics after upstream update
- `agent-adapter` — adapts a single agent to project specifics after upstream update
- `maintenance-scan-hygiene` / `maintenance-scan-dependencies` / `maintenance-scan-contracts` / `maintenance-scan-docs` / `maintenance-scan-coverage` — self-contained read-only scan workers spawned in parallel by the `maintenance` skill, one per audit bucket

**Hooks:**
- `chat-links-validate` — turn-end (`Stop`) check of the Markdown links to local files in the final chat answer. It sends the agent back when a link points at no file or at a file the Claude desktop app does not open; the follow-up repeats the opening paragraph of the answer and gives the fixed links. Paths in backticks are not checked. Claude Code only; on other IDEs the same rule reaches the agent as a line in `AGENTS.md`.
- `doc-anchors-validate` — turn-end (`Stop`) SALP anchor/reference integrity check; feeds dangling/duplicate findings back to the agent, which delegates the fix to a subagent and resumes its primary task. Claude Code only; narrow its scan with a committed `.salpignore` or `FLOWAI_DOC_ANCHORS_SKIP`.

### engineering

Procedural engineering knowledge (research, diagrams, writing, testing, etc.).

**Skills:**
- `deep-research` — multi-source web research with sub-agents
- `draw-mermaid-diagrams` — Mermaid diagrams
- `diagnose-benchmark-failure` — diagnose a failed judged scenario from its run artifacts
- `write-prd` — Product Requirements Documents
- `write-dep` — Development Enhancement Proposals
- `engineer-plugin-marketplace` — AI IDE plugin marketplace design and validation
- `interactive-teaching-materials` — interactive HTML teaching materials

**Agents:**
- `deep-research-worker` — research worker for deep research sub-tasks

### devtools

Skill and agent authoring tools.

**Skills:**
- `engineer-skill` — create/modify a skill
- `engineer-subagent` — create/modify a subagent
- `write-agent-benchmarks` — agent acceptance tests

### swarm

One manager session and the child sessions it starts, run on files: the manager's task file is the swarm ledger and holds each child's assignment, each child keeps its state in a working file under `.swarm/` that git ignores, and git says where each branch stands. A child adds no task to the project's task list. Starting, listing, messaging and archiving child sessions need a host with session control (today the Claude desktop app); on any other host each skill does its file-side work and says in one line what it could not do. Every session, parent or child, records its state with `session-status` and finishes itself with `finish-session`, both from `core`. A child's finish tells the manager and leaves its archive to the manager; the manager's finish asks every open child to finish first and settles them before its own goal check.

**Skills:**
- `start-child` — write the child's assignment into its row in the manager's task file, ignore `.swarm/` in git, commit, build a self-contained brief and start the child session
- `children-status` — one board of all children from their working files, branches and the host's session list, ending with what you must do next
- `close-swarm` — while the manager keeps working: check that no child work is lost, move follow-ups into the manager's task file, settle branches and worktrees, archive the sessions, list what is still open

### modes

Reply modes for the current session, on any host. Claude Code has similar built-in output styles chosen in its settings; these skills switch the mode from the conversation and work in every IDE the framework supports. A mode lasts until another mode skill or `default-mode`. No mode relaxes a rule about safety, confirmation of destructive actions or verification.

**Skills:**
- `concise-mode` — result first, no narration, short by default, full detail on request; errors and warnings are never shortened
- `explanatory-mode` — the task plus short insights about the implementation choices and the codebase's own patterns
- `learning-mode` — explanatory, and at a key decision the agent leaves one `TODO(human)` for you to write and waits
- `proactive-mode` — start at once and assume instead of asking on routine choices; data loss and outside actions still need your word
- `default-mode` — turn off any mode switched on earlier

## Developer Workflow

### 1. Project Setup

Initialize the project structure and documentation:

- Run `init` to analyze the codebase and generate `AGENTS.md`, SRS, SDS
- Configure development commands for your stack

### 2. Task Cycle

Every task follows the same supervised loop:

1. **Task** — describe what needs to be done
2. **Plan** (`plan`) — AI proposes a plan in GODS format. You review, adjust, approve
3. **Execute** — AI implements the approved plan, narrating in class/method terms. You read the narration; diffs are optional
4. **Verify** — `deno task check` (or your project's equivalent) must pass. No exceptions
5. **Review & Commit** (`review-and-commit`) — AI reviews its own code, then prepares atomic commits. You confirm the decision-level summary before push

### 3. Maintenance

- `maintenance` — project health audit
- `investigate` — root cause analysis for complex bugs

## Key Principles

Every principle below is the standing response to an observed failure mode — a way the agent breaks the class/method line, above which the human owns the call and below which the agent executes and reviews its own work. Grouped by the boundary each defends:

1. **Human owns decisions, AI owns code** — nothing above the class/method line (architecture, contracts, irreversible steps) is decided silently; the AI writes AND reviews its own code, so reading the diff stays optional.
2. **Right-sized change** — touch exactly the surface the task needs, enumerate the whole blast radius (callers, duplicates, environments, downstream steps), reuse instead of copy, and leave working contracts intact; state any scope cut plainly.
3. **Plan and ground before building** — decompose a complex task first, record the requirement in the docs before writing code, lean on real data over guesses, and think on the page rather than in your head.
4. **Nothing is done until it's verified** — prefer a machine check to the eye, treat no requirement as real without a runnable check, keep the baseline green, and surface errors instead of swallowing them.
5. **Independent checking** — the one who checks is not the one who did the work; prove a diagnosis by experiment, take one analytical lens per pass, and stop for the human at a dead end or a second failed attempt.
6. **Persistent memory & honest reporting** — write decisions to the docs and keep them current across sessions; report upward the whole truth at the requirement and class/method level, in plain words, backed by evidence.
7. **Vetted workflows, respected guards** — invoke the fitting skill rather than improvising a one-off process; when a guard fires, remove the cause or call the human — never route around it.

The full model — each observed failure mode, the principle that answers it, and the requirement that realizes it — lives in the SRS constitution (`documents/requirements.md`).

## Project Structure

```
framework/              # THE PRODUCT — rendered into the plugin marketplace
  core/                 #   Core workflow skills and agents
  engineering/          #   Procedural engineering knowledge
  devtools/             #   Skill/agent authoring tools
  swarm/                #   Manager session + child sessions on working files
  modes/                #   Reply modes for the session (concise, explanatory, learning, proactive)
  atoms/ composites/    #   Composite-skill generator sources (not distributed)
documents/              # Project documentation (SRS, SDS, tasks)
scripts/                # Deno task scripts + acceptance test infrastructure + tasks-overview.py (project-local status script)
acceptance-tests/       # Acceptance test runs, config, lock, per-scenario result cache (scenarios in framework/<pack>/{commands,skills}/*/acceptance-tests/)
deno.json               # Imports, tasks, lint/fmt config
AGENTS.md               # Project rules & agent instructions (vision → SRS constitution)

.claude/                # INTERNAL — dev tooling + framework resources
  skills/               #   Dev-only skills (tracked) + framework skills (from the marketplace)
  agents/               #   Dev-only agents (tracked) + framework agents (from the marketplace)
```

### Distribution flow

```
korchasa/flowai (this repo)                 korchasa/flowai-plugins
─────────────────────────────               ─────────────────────────────
feat/fix on main
        │
        ▼
release job:
  • bump deno.json version, tag v<X>
  • deno task build-plugins  ──────────────▶ generated marketplace tree
  • deno task validate-plugins               tagged framework-v<X>
                                                     │
                                                     ▼
                                      /plugin install flowai@flowai-plugins
```

Cursor and OpenCode have no plugin marketplace. Their users clone this
repository, run `deno task build-plugins`, and copy the rendered skills out of
`dist/claude-plugins/` themselves — see [Cursor](#cursor).

## Documentation as Memory

Documentation is not optional — it is the only mechanism that preserves context between AI sessions.

- **`AGENTS.md`** — project constraints and mandatory rules (vision/mission → SRS constitution)
- **`requirements.md` (SRS)** — the constitution (mission, failure modes, principles) + functional and non-functional requirements
- **`design.md` (SDS)** — architecture, components, data models
- **`tasks/`** — task plans per session (GODS: Goal, Overview, Done, Solution)

The agent reads these at session start. If the docs are outdated, the agent works with wrong assumptions. Keep them accurate.

## Development Setup

For contributors working on **the framework** (skills, commands, agents, packs):

**Prerequisites:** [Deno](https://deno.land) 2.x, Git. The project pins no exact Deno version, and CI installs the newest stable 2.x.

```sh
git clone https://github.com/korchasa/flowai.git
cd flowai
deno task check
```

**Leak guard (maintainers).** The repository is public, so two git hooks refuse a commit or push that carries a secret or a word from a private list. Put the list into `.gitleaks.toml` in the repository root ([gitleaks](https://github.com/gitleaks/gitleaks) format, starting with `[extend]` and `useDefault = true`); the file is gitignored and must never be committed. Then install gitleaks (`brew install gitleaks`) and the hooks:

```sh
install -m 755 scripts/git-hooks/pre-commit scripts/git-hooks/pre-push "$(git rev-parse --git-path hooks)"
```

Dev-only skills and agents live in `.claude/skills/` and `.claude/agents/` (tracked in git). Framework skills/agents are installed by flowai from bundled source.

**Composite SKILL.md files are gitignored build artefacts.** Source of truth is `framework/composites.yaml` (manifest) + `framework/atoms/*.md` (parametrized step bodies) + `framework/composites/*.md` (wrappers). Every consumer (`deno task check`, `deno task acceptance-tests`, `deno task build-plugins`) regenerates SKILL.md from source via `--write` before reading — so the rendered output is always current and there is no tracked rendered copy that can drift. The generated paths are listed in `.gitignore`; the generator's `checkGitignoreParity` fails the build if that list goes out of sync with `--list-targets`. Generator inputs are kept out of the distributed tree, which `scripts/check-pack-refs.ts --leakage` verifies on every `deno task check`. See `framework/AGENTS.md § Composite Skill Authoring` for the canon rules.

### Dogfooding the local plugin marketplace

`deno task check` always rebuilds and validates the local plugin marketplace before running the rest of the project checks. By default it does NOT touch your installed plugins and emits the upstream marketplace name `flowai-plugins`. To dogfood your local framework edits in Claude Code / Codex run `deno task sync-plugins-local`: it rebuilds `./dist/claude-plugins` with the dogfood marketplace name `flowai-plugins-local`, re-points that namespace at the absolute dist path in each available CLI, and installs / refreshes every emitted pack at user scope as `<pack>@flowai-plugins-local`; a dogfood plugin you had disabled is reinstalled and disabled again, so the mute survives the re-point. The upstream `flowai-plugins` marketplace registration is intentionally NOT touched, so any pre-existing `<pack>@flowai-plugins` install keeps working side-by-side. Revert to upstream-only by removing the local marketplace: `claude plugin marketplace remove flowai-plugins-local` (and the Codex equivalent). Missing `claude` or `codex` CLIs are reported as warnings and skipped, not fatal. Set `AUTO_INSTALL_PLUGINS=true` in env or `.env` to opt `deno task check` into rebuilding with the dogfood name and running the sync automatically after every successful build/validate prerequisite.

Local marketplace smoke:

```sh
# One-shot dogfood install of the local build into Claude Code + Codex at
# user scope under the `flowai-plugins-local` namespace (upstream
# `flowai-plugins` registration is left untouched):
deno task sync-plugins-local

# Or run the steps individually for inspection:
deno task build-plugins

# Claude Code, one-session smoke without installation:
claude --plugin-dir ./dist/claude-plugins/plugins/flowai

# Claude Code, persistent local user install:
claude plugin validate ./dist/claude-plugins
claude plugin marketplace add ./dist/claude-plugins
claude plugin install flowai@flowai-plugins --scope user

# Codex, persistent local user install:
codex plugin marketplace add ./dist/claude-plugins
codex plugin add flowai@flowai-plugins
```

After `codex plugin marketplace add`, run `codex plugin add <plugin>@flowai-plugins` for each pack you want active. `plugin add` materializes the plugin payload under `~/.codex/plugins/cache/` and writes `[plugins."<name>@flowai-plugins"] enabled = true`; a fresh Codex thread then loads its skills and hooks. Refresh happens by re-running `codex plugin marketplace upgrade flowai-plugins` and `codex plugin add <plugin>@flowai-plugins`. Disable individual packs by setting `enabled = false` (or removing the table) in `~/.codex/config.toml`.

## License

MIT
