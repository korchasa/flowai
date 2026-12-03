---
date: 2026-12-03
status: done
implements:
  - FR-CHAT-LINKS.HOOK
  - FR-CHAT-LINKS.RULE
  - FR-ACCEPT-ISOLATION
related_tasks:
  - 2026/10/chat-file-links-hook.md
---
# chat-links: pass only links the desktop app opens

## Goal

The user clicks file links in the Claude desktop app. A link the app does not open is as broken as a link to a missing file, so the hook must block it and the shipped rule must stop asking for it.

## Overview

### Context

- 2026-12-03, OpsBrain: links into a draft folder outside the project did not open, while both copies of the check passed them — the OpsBrain `chat-links` guardrail (Go, `ops` CLI) and this hook, a port of it. Both run on every turn end there.
- The app opens a clicked file only inside the session folders: the working directory and the folders added to the session. Its own tool refuses the rest: "`path` could not be resolved inside this session's working directory or granted folders."
- User click check, 2026-12-03: open — a root-relative path, an absolute path into the project, an absolute path into a folder added to the session; do not open, file present — an absolute path outside the session folders, a `~` path, a `file://` url, a directory outside the session folders.
- The user decided to finish the move started in October: fix this hook, then retire the OpsBrain copy.

### Current State

- `analyzeAnswer` checked a link outside the project for existence only, and `LINK_RULES` plus the template bullet told the agent to write exactly such links ("absolute path in the target").
- `normalise` dropped a `file://` target (the colon), so it escaped the check.
- A relative target climbing out with `../` was resolved against `cwd` and passed when the file existed.
- The root was `cwd`, the shell directory, not the session root.

### Constraints

- The Stop payload carries `cwd` and the answer, not the list of session folders; `CLAUDE_PROJECT_DIR` names the session root. A folder the user adds to the session by hand stays invisible, so a link into it is blocked; the agent writes it in backticks.
- Absolute paths in backticks stay silent (host and container addresses).

## Definition of Done

- [x] FR-CHAT-LINKS.HOOK: a link outside the session root — absolute or climbing out with `..` — is `unopenable`, existing file or not; the scratchpad and the side-session notes folder pass.
  - Test: `framework/core/hooks/chat-links-validate/run_test.ts::only-links-the-app-opens-pass`, `::folders-the-app-grants-every-session`
- [x] FR-CHAT-LINKS.HOOK: a `~` or `file://` link is `unopenable`.
  - Test: `framework/core/hooks/chat-links-validate/run_test.ts::only-links-the-app-opens-pass`
- [x] FR-CHAT-LINKS.HOOK: the session root comes from `CLAUDE_PROJECT_DIR`, not the shell directory.
  - Test: `framework/core/hooks/chat-links-validate/run_test.ts::the-session-root-not-the-shell-directory-decides-what-opens`, `::main-takes-the-session-root-from-the-host`
- [x] FR-CHAT-LINKS.HOOK: an existing backtick path that climbs out of the session is not reported as a missing link.
  - Test: `framework/core/hooks/chat-links-validate/run_test.ts::only-links-the-app-opens-pass` (case "existing relative path climbing out, in backticks"; red before the fix with `missing-link:../…/notes/c.md`).
- [x] FR-ACCEPT-ISOLATION: a Claude sandbox registers every copied pack hook the way the plugin does.
  - Test: `scripts/acceptance-tests/lib/utils_test.ts::registerClaudeSandboxHooks registers every copied hook the way the plugin does`, `::registerClaudeSandboxHooks writes nothing when no hook was copied`.
- [x] FR-CHAT-LINKS.RULE: the template bullet and this repository's `AGENTS.md` say a file outside the project goes in backticks; the hook reason text says the same; the user ends up with the outside path in backticks.
  - Benchmark: `deno task acceptance-tests -f agents-rules-file-links -i claude -m claude-haiku-4-5 -n 3`. `agents-rules-file-links-outside` 3/3 (`acceptance-tests/runs/2026-12-03T13-15-23`, the hook blocked a link in runs 2 and 3 and the agent appended the path in backticks); `agents-rules-file-links` 3/3 (`tmp/accept-green-hooks.log`).
  - RED: without the hooks registered, the outside scenario failed on the old bullet and on two rewordings with a link to `../release-notes/plan.md` and no correction (`tmp/accept-red.log`, `tmp/accept-green.log`, `tmp/accept-green2.log`). With the hooks registered but before the missing-link fix, 2/3: in one run the hook itself asked to link the backtick path (`tmp/accept-green-hooks.log`).
- [x] Gate: `deno task check` — exit 0, 958 + 116 passed, 0 failed; `scripts/acceptance-tests/lib/runner_test.ts` run by hand, 7 passed.

## Decisions

- 2026-12-03, user: the scenario measures the rule and the hook together, as a user meets them, so the sandbox registers the pack hooks (variant "connect the check in the sandbox").
- 2026-12-03, user: a `Stop` hook cannot take back a reply already on screen, so a link to the outside file followed by the hook's correction with the path in backticks passes the scenario. The rule text alone is not proven to keep the link out.

## Next session

Work in this worktree, `.claude/worktrees/chat-links-unopenable`, branch `fix-chat-links-unopenable`.

1. Delete the `.acp-bridges` symlink (untracked, not ignored); `tmp/` is ignored.
2. Run `deno task check`.
3. Commit as `fix(core): ...` and push to `main` after integrating `origin/main`.
4. Confirm the CI release job cut a new version and pushed it to the `korchasa/flowai-plugins` marketplace; report the version.
5. Report back to the OpsBrain session: the version, so it can close its own open merge request and open the one that removes the OpsBrain copy (`chat-links` in `ops guardrail stop`). That removal waits for this release.
6. Every scenario on the claude arm now runs with the pack hooks; the full sweep `deno task acceptance-tests -i claude` is the user's to run.

## Solution

`grantedByApp` matches the two app-granted folders; `analyzeAnswer(text, root, sessionRoot)` reports `unopenable` for links before any existence check; `extractCandidates` keeps a `file://` link target with `scheme: "file"`; the hook's main reads `CLAUDE_PROJECT_DIR`. Mutants run: deciding by the shell directory instead of the session root fails 2 tests; dropping the `scheme` branch fails the `file://` case. The `unopenable` predicate also runs for code spans, which it drops, so the missing-link kind never asks to link a path that climbs out of the session. The acceptance runner registers the copied pack hooks in `<sandbox>/.claude/settings.json` for the claude arm (`registerClaudeSandboxHooks`), and the outside scenario accepts a link followed by the hook's correction.
