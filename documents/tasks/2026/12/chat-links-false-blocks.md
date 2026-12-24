---
date: 2026-12-24
status: in progress
implements:
  - FR-CHAT-LINKS.HOOK
related_tasks:
  - 2026/12/chat-links-unopenable.md
  - 2026/10/chat-file-links-hook.md
---
# chat-links: fewer false and useless blocks, no clash with the status report

## Action Points

1. [x] Measure the hook's blocks in real sessions and replay the broken-link findings — 2026-12-24, numbers in Context.
2. [x] Reproduce the shifted shell directory and the percent-encoded link with red tests — 2026-12-24, 5 tests red on the old code.
3. [x] Resolve relative paths from the session root and decode percent-escapes — 2026-12-24, `run_test.ts` 34 passed.
4. [ ] Get the maintainer's choice: which backtick paths block the turn, and what the agent sends after a block (assignee: maintainer).
5. [ ] Implement the chosen behaviour for backtick paths, tests first.
6. [ ] Implement the chosen follow-up message, tests first, and cover the status report with a test or an acceptance scenario.
7. [ ] Bring FR-CHAT-LINKS, the SDS paragraph, the shipped template bullet and `hook.yaml` in line with the code.
8. [ ] Run `deno task check`, commit, hand over.

## Goal

A blocked turn costs the user a second message to read and costs the agent a turn. The hook must block only when the user gains a reference that opens, and a block must not replace a status report with a one-line correction.

## Overview

### Context

- Measured on 2026-12-24 over 60 days of the maintainer's own session transcripts, both config roots: 1399 distinct blocks by this hook, 2197 findings.
  - Findings by kind: existing path in backticks 1527 (687 of them directories), broken link 516, path that resolves only deeper in the tree 132, link the app does not open 22.
  - 989 blocks (71%) carried nothing but existing paths in backticks; 414 (30%) nothing but directories in backticks.
  - Broken-link findings replayed against the disk: 234 resolve from the session root while the shell stood in a subdirectory, 36 differ from an existing file only by percent-escapes, 220 stay broken. 134 of the 285 blocks with a broken link disappear with these two fixes.
  - In 312 blocks the shell directory differed from the session root.
- A sample of the "resolves only deeper" findings shows the guess failing in two ways: a one-segment folder name (`out/`, `data/`) matched to an unrelated folder, and a file of another repository under discussion matched to a file of the same name in this tree. Nothing in the reply marks either case, so the hook cannot tell them from a path written from the wrong base.
- The same holds for an existing path in backticks: a reply about another repository names `documents/design.md`, the file exists here too, and the hook asks to link this project's file.
- Estimated blocks left, as a share of the 1399, by what the hook keeps blocking: only links that do not open — about 10%; links plus existing files in backticks — about 53%; everything as now with the two fixes — about 90%.
- The share of blocked turns does not fall inside a session after the first block: the agent does not learn from it.
- The reason text forbids repeating the answer. The `session-status` skill makes the report the last message of a child session's turn, and a manager is shown the beginning of that last message. After a block the last message is the correction. 47 of the blocked answers opened with the `State:` line. The first paragraph of a blocked answer is 223 characters at the median and 407 at the 90th percentile; the whole answer is 2175 at the median.

### Current State

- `framework/core/hooks/chat-links-validate/run.ts`: `analyzeAnswer(text, root, shellDir)`; `root` is `CLAUDE_PROJECT_DIR`, else the payload `cwd`.
- `decide` returns one reason text for every block, with "Do NOT repeat the answer".
- `normalise` accepts any backtick token with a slash and either an extension or a trailing slash.

### Constraints

- A `Stop` hook can block or stay silent; it cannot take a reply back, and its text reaches the agent only as a block.
- The Stop payload carries the answer and `cwd`, not the list of session folders.
- The repository is public: measurements are stated without project, path or session names.
- Behaviour visible to the user changes only on the maintainer's choice.

## Definition of Done

- [x] FR-CHAT-LINKS.HOOK: a relative path resolves from the session root, not from the shell directory; a link written from the shell directory is reported with its path from the root as the hint. — 2026-12-24, the four tests pass, red before the fix.
  - Test: `framework/core/hooks/chat-links-validate/run_test.ts::relative-paths-resolve-from-the-session-root-after-a-cd`, `::a-link-written-from-the-shell-directory-gets-its-root-path-as-the-hint`, `::main-resolves-relative-paths-from-the-session-root-after-a-cd`, `::the-session-root-not-the-shell-directory-decides-what-opens`
  - Evidence: `deno test -A framework/core/hooks/chat-links-validate/run_test.ts --filter root`
- [x] FR-CHAT-LINKS.HOOK: a percent-encoded link target is decoded before the check. — 2026-12-24, the test passes, red before the fix.
  - Test: `framework/core/hooks/chat-links-validate/run_test.ts::percent-encoded-link-target-is-decoded-before-the-check`
  - Evidence: `deno test -A framework/core/hooks/chat-links-validate/run_test.ts --filter percent-encoded`
- [ ] FR-CHAT-LINKS.HOOK: backtick paths block the turn only in the cases the maintainer chose; a file of another repository is never matched to a file of the same name in this tree.
  - Test: to be named after the choice.
- [ ] FR-CHAT-LINKS.HOOK: after a block, whoever reads only the beginning of the turn's last message still reads the opening lines of the blocked answer, the three lines of a status report included.
  - Test: to be named after the choice.
- [ ] FR-CHAT-LINKS.HOOK, FR-CHAT-LINKS.RULE: SRS, SDS, the shipped template bullet and `hook.yaml` describe the code.
  - Evidence: `deno task check`
- [ ] Gate: `deno task check` exits 0.
  - Evidence: `deno task check > check.log 2>&1; grep -E 'passed \| [0-9]+ failed' check.log`

## Solution

1. Session root. `main` takes `root` from `CLAUDE_PROJECT_DIR` and passes the payload `cwd` as `shellDir`. `analyzeAnswer` resolves and classifies from `root` only; `lookup` puts the path found under `shellDir` first in the hint list.
2. Percent-escapes. `extractCandidates` runs `decodeURIComponent` on a link target after `normalise`; a malformed escape leaves the target as written; code spans are not decoded.
3. Backtick paths and the follow-up message: wait for the maintainer's choice, then RED → GREEN per chosen variant.
4. Documents: SRS clause, SDS paragraph, `AGENTS.md`, the template bullet, `hook.yaml` description.
