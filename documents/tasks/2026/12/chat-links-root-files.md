---
date: 2026-12-26
status: done
implements:
  - FR-CHAT-LINKS.HOOK
related_tasks:
  - 2026/12/chat-links-false-blocks.md
---
# chat-links: check links to files in the project root

## Action Points

1. [x] Measure links whose target has no slash in the final answers of real sessions — 2026-12-26, numbers in Context.
2. [x] Decide from the numbers whether to check them — 2026-12-26: check them; every unresolved target was a file name.
3. [x] Reproduce with red tests, then let `normalise` accept a target without a slash — 2026-12-26, 3 tests red, then `run_test.ts` 37 passed.
4. [x] Bring FR-CHAT-LINKS.HOOK and the SDS paragraph in line with the code — 2026-12-26.
5. [x] Run `deno task check` and commit — 2026-12-26, exit 0, 1062 and 123 tests passed, 0 failed; committed together with this file.

## Goal

The hook exists to stop a link that will not open. A link to a file in the project root is the shortest link an agent writes, and the hook let every one of them through unchecked, broken or not.

## Overview

### Context

- Found on 2026-12-26 by reading the code: `normalise` returned null for every target without a slash, so `[notes](notes.md)` was never a candidate.
- Measured on 2026-12-26 over 60 days of the maintainer's own session transcripts, both config roots, final answers only:
  - 1426 links whose target has no slash and has a file extension.
  - For 100 of them the session root no longer exists, so they cannot be judged.
  - The other 1326 sit in 923 answers; 1209 resolve from the session root and 117 (9%) do not. The 117 sit in 87 answers of 52 sessions.
  - 55 of the 117 name a file that exists only from the shell directory the session had moved to with `cd`; the app resolves the link from the session root, so it does not open. The other 62 name no file from either place today; some of those files may have existed when the answer was written.
  - Every one of the 117 targets is a file name. No bare domain and no version number occurred among the 1426.
  - 63 more targets without a slash have no extension: mostly `.gitignore`, `Dockerfile` and `Makefile`, the rest commit hashes and stray words. The extension rule keeps all of them out, as it does for a target with a slash.
- Cost: up to 87 more blocked answers per 60 days on that history, against about 142 left after the backtick check was removed. Each of them is a link the user could not open.

### Current State

State before the change:

- `framework/core/hooks/chat-links-validate/run.ts`, `normalise`: `!t.includes("/")` drops the target before the extension rule is read.
- Everything after `normalise` already handles such a path: it resolves from the session root, and the hint lookup matches by path tail.

### Constraints

- No new finding kind and no new reason text: a root file is checked like any other link.
- The extension stays required, or commit hashes and words written as link targets would be reported.
- The repository is public: measurements carry no project, path or session names.

## Definition of Done

- [x] FR-CHAT-LINKS.HOOK: a link whose target has no slash and has a file extension is checked like any other link; a target with no extension stays unchecked. — 2026-12-26, the three tests pass, red before the change.
  - Test: `framework/core/hooks/chat-links-validate/run_test.ts::a-link-to-a-root-file-is-checked-like-any-other`, `::main-blocks-on-a-broken-link-to-a-root-file`, `::extract-counts-only-link-targets`
  - Evidence: `deno test -A framework/core/hooks/chat-links-validate/run_test.ts --filter root-file`
- [x] FR-CHAT-LINKS.HOOK: SRS and SDS describe the code. — 2026-12-26, the two counts are 1 and 0.
  - Evidence: `grep -c 'A target needs no slash' documents/requirements.md` prints 1 and `grep -c 'targets with no slash' documents/requirements.md` prints 0
- [x] Gate: `deno task check` exits 0. — 2026-12-26, exit 0, `1062 passed | 0 failed` and `123 passed | 0 failed`.
  - Evidence: `deno task check > check.log 2>&1; grep -E 'passed \| [0-9]+ failed' check.log`

## Solution

1. `normalise` no longer asks for a slash in the target; the extension rule is unchanged.
2. Tests: extraction cases for a root file, a dotfile with an extension, a word, a commit hash and a bare domain; an analysis test for an existing, a missing and a deeper file and for a file named from the shell directory; a test of the hook entry point.
3. Documents: FR-CHAT-LINKS.HOOK description, rationale and acceptance; the SDS paragraph.
