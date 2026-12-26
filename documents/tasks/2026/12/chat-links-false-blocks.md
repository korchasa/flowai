---
date: 2026-12-24
status: done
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
4. [x] Get the maintainer's choice: which backtick paths block the turn, and what the agent sends after a block (assignee: maintainer) — 2026-12-26: only links that will not open block the turn; the follow-up opens with the first paragraph of the blocked answer.
5. [x] Implement the chosen behaviour for backtick paths, tests first — 2026-12-26, 3 tests red on the old code, green after the backtick check was removed.
6. [x] Implement the chosen follow-up message, tests first, and cover the status report with a test and an acceptance scenario — 2026-12-26: 5 unit tests red, then green; the scenario `session-status-report-after-link-block` failed 3 of 3 runs on the old reason and passed 4 of 4 on the new one.
7. [x] Make the acceptance trace show where a second message of a turn starts, so a judge can find the last message — 2026-12-26, `turn_recorder_test.ts` red, then green. Found on the way: the trace glued the report and the correction into one reply and the judge passed a defective run.
8. [x] Re-run the two scenarios of the written rule on the weaker Claude model, now that the hook no longer asks for links to project files — 2026-12-26: `agents-rules-file-links` passed 4 of 4 with no hook block, `agents-rules-file-links-outside` passed 4 of 4 and, after its checklist wording was widened to both messages of a blocked turn, 3 of 3.
9. [x] Bring FR-CHAT-LINKS, the SDS paragraphs, `AGENTS.md`, `README.md` and `hook.yaml` in line with the code — 2026-12-26. The shipped template bullet stays: the rule still asks for a link to every project file.
10. [x] Run `deno task check` and commit — 2026-12-26, exit 0, 1015 and 121 tests passed, 0 failed; committed together with this file.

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
- The reason text forbids repeating the answer. The `session-status` skill makes the report the last message of a child session's turn, and a manager is shown the beginning of that last message. After a block the last message is the correction. 43 of the 1399 blocked answers opened with the `State:` line, each with the three opening lines of the report in its first paragraph. The first paragraph of a blocked answer is 223 characters at the median and 407 at the 90th percentile; the whole answer is 2175 at the median.

### Current State

State on 2026-12-24, before the two behaviour changes:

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
- [x] FR-CHAT-LINKS.HOOK: a path in backticks never blocks the turn, so a file of another repository is never matched to a file of the same name in this tree; a link shown inside a code span is not a link. — 2026-12-26, the three tests pass, red before the change.
  - Test: `framework/core/hooks/chat-links-validate/run_test.ts::a-path-in-backticks-is-never-checked`, `::extract-a-link-inside-a-code-span-is-not-a-link`, `::main-is-silent-on-paths-in-backticks`
  - Evidence: `deno test -A framework/core/hooks/chat-links-validate/run_test.ts --filter backticks` and `--filter code-span`
- [x] FR-CHAT-LINKS.HOOK: after a block, whoever reads only the beginning of the turn's last message still reads the opening lines of the blocked answer, the three lines of a status report included. — 2026-12-26, the unit tests pass, red before the change; the scenario failed 3 of 3 runs on the old reason and passed 4 of 4 on the new one, 3 of them with a block.
  - Test: `framework/core/hooks/chat-links-validate/run_test.ts::decide-keeps-the-opening-lines-of-a-status-report`, `::decide-asks-to-open-the-follow-up-with-the-first-paragraph`, `::main-block-quotes-the-opening-lines-of-a-status-report`, `::opening-paragraph-is-the-first-block-of-lines`; `scripts/acceptance-tests/lib/acp/turn_recorder_test.ts::a second message of the turn is its own reply entry`
  - Benchmark: `session-status-report-after-link-block`
  - Evidence: `deno test -A framework/core/hooks/chat-links-validate/run_test.ts --filter opening` and `deno task acceptance-tests -f session-status-report-after-link-block -n 4`
- [x] FR-CHAT-LINKS.HOOK, FR-CHAT-LINKS.RULE: SRS, SDS, `AGENTS.md`, `README.md` and `hook.yaml` describe the code. — 2026-12-26: read against the code; no description of the removed backtick checks is left outside this file.
  - Evidence: `deno task check`; `! grep -rnE 'missing-link|baseless' documents/requirements.md documents/design.md README.md AGENTS.md framework/core/hooks`
- [x] Gate: `deno task check` exits 0. — 2026-12-26, exit 0, `1015 passed | 0 failed` and `121 passed | 0 failed`.
  - Evidence: `deno task check > check.log 2>&1; grep -E 'passed \| [0-9]+ failed' check.log`

## Solution

1. Session root. `main` takes `root` from `CLAUDE_PROJECT_DIR` and passes the payload `cwd` as `shellDir`. `analyzeAnswer` resolves and classifies from `root` only; `lookup` puts the path found under `shellDir` first in the hint list.
2. Percent-escapes. `extractCandidates` runs `decodeURIComponent` on a link target after `normalise`; a malformed escape leaves the target as written; code spans are not decoded.
3. Backtick paths (maintainer's choice on 2026-12-26: block only for links that will not open). `extractCandidates` returns Markdown links only and blanks code spans of one or two backticks before matching, so a link shown as code is not a link; the finding kinds for backtick paths and their reason texts are removed. This also settles the file of another repository and the quoted path, which no rule could tell apart.
4. Follow-up message (maintainer's choice on 2026-12-26: the first paragraph, then the corrections). `openingParagraph` takes the first block of non-blank lines of the blocked answer; `decide` quotes it between two marker lines and asks the agent to begin the next message with it word for word, then to give one line per fixed link and not to repeat the rest.
5. Acceptance trace. `TurnRecorder` starts a new reply entry when a reply chunk carries a `messageId` different from the previous one, so the message sent after a hook block gets its own `< ` block.
6. Scenario `session-status-report-after-link-block`: the operator says a folder outside the project is added to the session and asks for a link into it; the hook cannot see added folders and blocks; the last message must open with the state and the need.
7. Documents: SRS clause, SDS paragraphs, `AGENTS.md`, `README.md`, `hook.yaml` description.
