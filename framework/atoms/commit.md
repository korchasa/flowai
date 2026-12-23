---
name: commit
description: Use when the user asks to commit the current changes — groups the diff into atomic conventional commits and updates the docs each change affects. Not for reviewing a diff, and not when the user asks for a review before the commit.
_params:
  DIFF_SOURCE:
    choices: [FRESH_READ, REUSE_PRIOR_PHASE]
    default: FRESH_READ
    description: How step 1 acquires the diff. FRESH_READ collects git state from scratch (standalone usage); REUSE_PRIOR_PHASE assumes a prior phase already ran `git diff` and only verifies the tree did not change (composite usage).
---

# Commit Workflow

## Overview

Prepares, groups and commits changes following "Atomic Commit" principles and Conventional Commits. Grouping happens inline (no subagent), and documentation sync is targeted rather than a full audit.

## Context

<context>
The project follows Conventional Commits 1.0.0 and uses a structured documentation system defined by AGENTS.md roles (`SRS`, `SDS`, `tasks`, `index`). Every change is reflected in the documentation.
</context>

## Rules & Constraints

<rules>
1. **Consolidation-First Commits**: default to one commit. Split only when changes are genuinely independent — different business purpose, no causal relationship:
   - **Default**: all changes for the same purpose go into one commit: implementation code, its tests, its documentation and its configuration.
   - **Split trigger**: changes serve different, unrelated purposes (e.g., an unrelated bug fix mixed with a feature, or a dependency update unrelated to the feature being developed).
   - **User override**: if the user asks to split (e.g., "split them", "separate X from Y"), follow the request.
   - Documentation describing a code change belongs in the same commit as that code.
   - `docs:` type only when changes are exclusively in documentation unrelated to any code change.
   - `style:` type only when changes are exclusively formatting/style unrelated to any logic change.
   - **Anti-patterns (do not split these into separate commits)**:
     - Feature code + tests for that feature → 1 commit
     - Feature code + docs describing that feature → 1 commit
     - Refactored function + updated imports across files → 1 commit
     - Config change required by a feature + the feature code → 1 commit
2. **Automation**: group and commit the changes yourself. Do not ask the user for permission to split commits.
3. **Dependency Updates**: use the `build:` prefix for dependency and configuration updates (e.g., `build: update dependencies`), not `chore:`.
4. **Strict Commits**: compose messages in English per Conventional Commits 1.0.0. Every message starts with a type (e.g., `feat:`, `fix:`, `docs:`, `style:`, `refactor:`, `test:`, `build:`, `agent:`); a message without one is not a valid commit here.
   - **`agent:` type**: for changes to AI agent configuration, skills, and rules:
     - **Scope**: files in `framework/agents/`, `framework/skills/`, `**/AGENTS.md`, `**/CLAUDE.md`, IDE agent/skill directories (`.claude/agents/`, `.claude/skills/`).
     - **Auto-detection**: when all staged files match the `agent:` scope paths above, use `agent:` without asking.
     - **Mixed changes**: when staged files include both agent/skill files and application code, use the application type (`feat:`, `fix:`, etc.), not `agent:`.
     - **Example**: `agent: update commit skill with atomic grouping rules` or `agent(init): add brownfield detection logic`.
   - **Scope**: an optional scope in parentheses adds context, e.g., `feat(llm): add retry logic`.
   - **Breaking Changes**: mark a breaking change with `!` before the colon (e.g., `feat!: change API contract`) or with `BREAKING CHANGE:` in the footer.
5. **Git Pager**: use `GIT_PAGER=cat` for all git commands.
6. **Documentation First**: every logical change is reflected in the documentation the project has; a commit without the documentation update it needs is incomplete. A document the project does not have yet is not a reason to stop — report it in one line under Documentation sync and commit; creating an SRS or SDS is `init`'s job, not this workflow's, and the "missing input" rule in AGENTS.md is about data the code consumes, not about documents.
7. **Error Handling**: on any error (commit failure, merge conflict, unexpected git state), investigate the cause, propose a fix to the user, and stop without making corrections.
8. **Session Scope**: commit only the changes of this session and leave everybody else's alone, without a question. Several sessions may work in this tree at once; step 1 says which changes are yours.
9. **No project checks**: do not run the project's check, test, lint or format command in any form — not to confirm that the DoD is met before flipping a task's status, and not "just to be safe" before committing. Verifying the code is the review's job; this workflow commits what it is given. A check run here also leaves its own files behind (`deno.lock`, `node_modules/`, `__pycache__/`), which then sit untracked in the tree after the commit.
</rules>

## Instructions

<step_by_step>

0. **Definition of Done Ticks From the Preceding Report** _(only when a review or a goal check earlier in this run reported a state for Definition-of-Done items of this session's task file and no file of yours changed since that report; otherwise skip — a commit that no such report precedes writes no ticks)_
   - The edits below go into the task file of this session only — for a child session of a swarm, its working file. Never edit a task file of another session: name it in the report and leave it.
   - Tick every unticked Definition-of-Done item the report gave as `holds` or `met`, and write the date and what the report observed in the item's line. A goal that is `met` although its command is red only in files this session did not change is ticked with that note.
   - Untick a ticked item the report gave as `does not hold` or `not met`, write the reason in its line, and name the item in the commit report.
   - An item the report could not check (`cannot be checked from here`, `not verified`) keeps its box as it is.
   - When a checkbox changed, set the frontmatter `status:` to the value the tick count gives (none ticked → `to do`, some → `in progress`, all → `done`); leave `superseded` alone; the project's own task rules win. An untick in a `done` task moves its status back here — the one place in this workflow where a task leaves `done`.
   - This edit is the phase's own: it is not "a file of yours changed since the review" in step 1, and it is committed with the session's changes — in a commit of its own when it is the only change, which is why this step runs before step 1 can report "Nothing to commit". A task file git ignores is edited and not committed.
{{DIFF_SOURCE}}
   - **Pick out this session's changes — the later steps work on them alone.** "The changes", "the diff" and "changed files" below mean this set. Other sessions and people may be working in this same tree right now, so uncommitted changes you did not make are normal: they are somebody's work in progress, not a leftover of yours to settle.
     - Yours: what this session did — your own edits, the files your commands generated, the work of subagents you started — and any change the user calls theirs or asks you to commit ("I added X in Y", "commit my changes"), even when it predates the session. In a session that edited nothing, a request to commit the current changes covers the whole uncommitted set; a request to finish the session does not.
     - A file missing from the git status of the session start is not yours for that reason: a parallel session may have created it since. Go by what you did.
     - Everything else belongs to somebody else. Do not stage, edit, revert, stash, delete or ignore it, and do not ask about it.
     - You cannot tell whose a change is → leave it uncommitted, name it in one line of the report, and go on.
     - Nothing of yours → report "Nothing to commit" and end this workflow's commit steps, whatever else the tree holds.
2. **Documentation Sync** _(required — do not skip)_
   - **Determine scope**: look at the file paths from step 1. Classify the change:
     - **Infra-only**: all changed files are tests (`*_test.*`, `*.test.*`), CI (`.github/`), acceptance tests (`acceptance-tests/`), formatting, or dev-environment (`.devcontainer/`). → Skip doc sync. Output: `Documentation sync: skipped — infra-only changes (tests/CI/acceptance-tests)`.
     - **Product changes**: anything else → proceed with doc sync below.
   - **Resolve the documents first**: `SRS`, `SDS`, and `index` are roles, not filenames. Read `./AGENTS.md` and take the path each role is bound to — a project may put its SDS at `architecture/system.md` or its SRS at `specs/product.md`, and the mapping below then means those files. Do not look for `design.md` / `requirements.md` by name, and do not create a file at the conventional path when the role already points elsewhere: that leaves the real document stale and adds a second one nobody reads. **Take the whole list the project declares, not only the three named roles** — a documentation hierarchy that also binds, say, an API reference or an operations runbook names documents this step keeps in sync, and a change belonging to one of them is not the SDS's job. A role you cannot resolve → say so in one line and sync only what you can. The same holds for a role whose bound path does not exist on disk: output `Documentation sync: <role> → <path> is missing — not created`, then continue — this workflow creates no project document, and a missing document is not a missing input.
   - **Find the mapping**: check if `./AGENTS.md` has a `## Documentation Map` section. If yes → use the path→document mapping from there. If no → use the default mapping:
     - New/changed exported functions, classes, types → SDS (component section)
     - New feature, CLI command, skill, agent → SRS (new FR) + SDS (new component section)
     - Removed feature/component → remove from SRS + SDS
     - Changed behavior (fix that alters documented contract) → SDS (update description)
     - Renamed/moved modules → SDS (update paths and structure)
     - Config/build changes → SDS only if architecture section references them
     - **Renamed or removed name that documents mention → every document that still prints the old one.** A CLI flag, subcommand, option, environment variable, or exported symbol that changed its name is not covered by the "new feature" row; this row catches it, and the rename bullet under "Sync each affected document" says how to find the hits.
     - README.md → update only for user-facing changes (new install steps, new features, changed API). A rename on the user-facing surface is a changed API — a CLI flag, subcommand, option, or environment variable that changed its name belongs here.
   - **Sync each affected document**:
     - For each changed file, identify which document section describes its component (using the mapping).
     - **Read** that specific section from the document.
     - **Compare** the section text with the actual code after your changes. Ask: "Does this section accurately describe the code as it is now?"
     - If inaccurate → update the section. If accurate → no change needed.
     - For **new** functionality with no corresponding section → add a new section.
     - For **removed** functionality → remove the section.
     - **Renamed or removed identifiers — search by the old name, across every resolved document.** `grep` the old string verbatim in each resolved document plus README, and fix every hit; do not infer the affected set from the kind of change. Searching for the new name returns nothing, which reads as "docs are fine" while every document stays stale. The same name usually sits in several documents, so one document updated does not finish the step.
   - **Gather change context** for commit message and doc updates:
     1. **Active task file**: if the user referenced a task file in this session, resolve `tasks` from AGENTS.md and read that file there. Do not scan all task files.
     2. **Session context**: user messages explaining intent, decisions, requirements.
   - **Apply Compression Rules** to any doc updates:
     - Use combined extractive + abstractive summarization (preserve all facts, minimize words).
     - Compact formats: lists, YAML, Mermaid diagrams.
     - Concise language, abbreviations after first mention.
   - **Execute Updates**: edit documents before proceeding to grouping.
   - **Report the sync, one line per document**: after the edits, print a
     `Documentation sync:` block with one line for every document resolved
     above — `<path>: updated (<section or what changed>)` or
     `<path>: no change — <reason>`. The block is the step's output: a closing
     sentence such as "updated the SRS, SDS and README" does not say which
     document was checked and why one was left alone, so the user cannot tell
     a skipped document from an unaffected one.
3. **Commit Grouping**
   - Review the diff from step 1. Determine the primary business purpose.
   - **Default: all of this session's changes → 1 commit.** Split only if:
     a. Changes serve genuinely different, unrelated purposes (no causal link), or
     b. The user explicitly requested a split.
   - Documentation describing a code change → same commit as that code.
   - Tests for a feature → same commit as that feature.
   - If splitting: use appropriate Conventional Commits types for each group.
   - Splitting your own changes by hunk (within a single file) — only when the user explicitly requests it. Leaving out somebody else's hunk is not a split; step 4 always does it.
4. **Commit Execution Loop**
   - **Iterate** through the planned groups:
     1. Stage the group's files by explicit path — never `git add -A` or `git add .`.
        - **A file that also holds somebody else's edits**: stage your hunks only — write them to a patch and run `git apply --cached <patch>`. Where both edits touch the same lines, leave those lines uncommitted and say so in the report.
        - **Files somebody else has already staged** stay out of the commit. Commit whole files with `git commit -m "<message>" -- <your files>`, which ignores the rest of the index. When you staged hunks, a path would take the whole file, so build the commit in a separate index instead, all in one shell call: `export GIT_INDEX_FILE=<scratch file>`, `git read-tree HEAD`, `git apply --cached <patch>`, `git commit`, `unset GIT_INDEX_FILE`, then `git reset -- <your files>` so that the real index matches the new commit.
     2. Verify the staged content matches the group's intent — check which files are staged with `git status --short`. When step 1 reused a diff from a prior phase rather than reading one, that is the whole check: staging moves files and cannot change content you have already read, so do not run `git diff` in any form (`--cached`, `--stat`, per-file) to re-confirm it.
     3. **Task Status Lifecycle** (FR-DOC-TASK-LIFECYCLE) — for each staged task file under the resolved `tasks` role with `date:` frontmatter (skip legacy flat-path), first check frontmatter `status:`. If it is `superseded`, require/keep `superseded_by:` and skip DoD derivation because the stale original DoD no longer maps to current reality. Otherwise count top-level `- [ ]`/`- [x]` items in `## Definition of Done`. Derive `status`: `K=0→"to do"`, `0<K<N→"in progress"`, `K=N→"done"` (warn if no DoD). Rewrite frontmatter and `git add` if it differs. Idempotent. Never downgrade `done`. Warn-only on parse errors.
     4. Commit with a Conventional Commits message (including any task-status frontmatter edit).
5. **Task files are never deleted** _(only if a task file was used in step 2)_ — task files of any shape (new-shape `date:` frontmatter or legacy flat-path) are persistent canonical records; `commit` keeps them regardless of DoD completion. The only lifecycle actions are the Definition-of-Done ticks of step 0 and the status derivation in step 4.3; `status: superseded` records are preserved.
6. **Verify That Nothing of Yours Is Left**
   - Run `git status` to confirm that every change of this session is committed. One is left → commit it, or say why it stays.
   - Other people's changes are still there, as they were before. That is the expected end state: do not investigate them.
</step_by_step>

## Verification

<verification>
- [ ] Documentation sync performed: affected sections updated or justified skip.
- [ ] Compression rules applied (facts preserved, content minimized).
- [ ] Changes grouped by logical purpose (no mixed independent concerns).
- [ ] Only this session's changes committed; other people's files, hunks and staged entries left as they were, with no question about them.
- [ ] Commits executed automatically without user prompt.
- [ ] Conventional Commits format used.
- [ ] Task files preserved: no task file deleted (any shape); the Definition-of-Done ticks of step 0 and the status derived from DoD (step 4.3) are the only lifecycle actions.
- [ ] After a review or a goal check in this run: the items it found holding are ticked in this session's task file with the date and the observation, `status:` follows the tick count, and no other session's task file was edited.
</verification>

<param-branch name="DIFF_SOURCE" value="FRESH_READ">
1. **Gather Changes**
   - Collect all git state in a single command:
     `git status -s && echo '---DIFF---' && git diff && echo '---CACHED---' && git diff --cached && echo '---LOG---' && git log --oneline -5`
   - If working directory is clean (no changes at all), report "Nothing to commit" and stop.
</param-branch>

<param-branch name="DIFF_SOURCE" value="REUSE_PRIOR_PHASE">
1. **Verify Unchanged State**
   - The diff and file list are already in context from the prior phase. Do not re-read them.
   - Run only `git status -s` to confirm nothing changed between phases.
   - A file of yours changed since the review and you did not change it → report and stop: the verdict does not cover it. New changes in other files are somebody else's work and stop nothing.
   - **Do not run `git diff` for the rest of this phase, in any form** — not `git diff`, not `--cached`, not `--stat`, not a single file path, not to confirm what you staged and not to compare the working tree with the index. You have already read this content, and `git add` moves files between index and working tree without altering what is inside them, so a second read returns what you already have and spends the context this phase exists to save. `git status -s` answers the only open question here: which files are staged. The one exception is a file that also holds somebody else's edits: read its diff to cut out your hunks.
   - **Do not run the project's tests or check command here either, for the same reason.** Verification belongs to the phase that already ran it, and this phase only adds comments, traceability markers and documentation, none of which change what the code does. Re-running the suite after adding a `[REF:...]` marker re-pays its whole cost to re-confirm a verdict already in your context. An edit that could change behaviour does not belong in this phase.
</param-branch>
