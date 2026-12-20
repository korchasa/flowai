---
date: "2026-12-20"
status: done
implements:
  - FR-DOC-INDEX
tags: [plan, commit, index, salp]
related_tasks: []
---
# Index row is written together with the SRS section it points at [ANC:task:2026-12-index-row-with-srs-section]

## Action Points

1. [x] Rename the plan scenario and rewrite its checklist — 2026-12-20, FAILED on the old atom in run `2026-12-20T10-27-06`
2. [x] Add the commit regression scenario — 2026-12-20, PASSED on the unchanged atom in run `2026-12-20T10-32-42`, so `commit.md` is not changed
3. [x] Change plan rules 1(b), 8, step 5b and the verification lines — 2026-12-20, scenario PASSED in run `2026-12-20T10-33-31`
4. [x] Rewrite FR-DOC-INDEX in the SRS and the SDS index line — 2026-12-20, `deno task check` green

## Goal

A row in the documentation index always points at a requirement section that exists, so the index never carries a dead reference and the anchor check at turn end has nothing to reject.

## Overview

### Context

- `plan` step 5b tells the agent to write an index row with a SALP reference for every FR in `implements:`, and says "if the SRS section does not yet exist, write the REF anyway".
- Since 2026-11-10 the `core` pack ships the `doc-anchors-validate` Stop hook, which rejects a reference to an anchor that does not exist at turn end.
- The two rules contradict each other for a new FR: the agent strips the reference or drops the row, and `plan-updates-index-on-new-fr` fails on main and on every branch (sweep `2026-12-19T23-58-41`, main baseline run of 2026-12-20).
- FR-DOC-INDEX already says the row appears when an FR section is added, which is not what `plan` does.
- User decision (2026-12-20): the row for a new FR is written by whoever adds its SRS section — `implement` executing the plan's DoD item, or `commit` when its documentation sync adds the section. `plan` keeps writing rows only for FRs whose section exists.

### Current State

- `framework/atoms/plan.md` rule 1(b), rule 8 and step 5b; verification line about the index row.
- `framework/atoms/commit.md` step 2 (Documentation Sync) has no word about the index.
- `implement` executes the task's DoD and needs no rule of its own once the DoD item names the index row.
- FR-DOC-INDEX in the SRS describes an old GFM row format and has no Rationale.

### Constraints

- Surgical edits: another session holds uncommitted edits to `framework/atoms/plan.md` (one line near the question format), `documents/requirements.md` and `documents/design.md` in the main checkout.
- Acceptance-Test TDD: each changed atom gets a scenario that fails on the old text.

## Definition of Done

- [x] FR-DOC-INDEX: `plan` writes no index row for an FR whose SRS section does not exist, and its DoD item that adds the section also registers the row.
  - Benchmark: `plan-defers-index-row-for-new-fr`
  - Evidence: `deno task acceptance-tests -f plan-defers-index-row-for-new-fr` reports PASSED (and FAILED on the pre-change atom): FAILED in run `2026-12-20T10-27-06`, PASSED in run `2026-12-20T10-33-31`
- [x] FR-DOC-INDEX: `commit` that adds an FR section during documentation sync registers its row with a resolving SALP reference.
  - Benchmark: `commit-registers-new-fr-in-index` (regression guard: it PASSED on the unchanged atom in run `2026-12-20T10-32-42`, so `commit.md` is not changed)
  - Evidence: `deno task acceptance-tests -f commit-registers-new-fr-in-index` reports PASSED
- [x] FR-DOC-INDEX: SRS section rewritten to the new ownership, with Rationale and Acceptance; SDS index-maintenance line updated.
  - Test: `scripts/check-fr-coverage.ts`
  - Evidence: `env -u AUTO_INSTALL_PLUGINS deno task check` exits 0

## Solution

1. Rename scenario `plan-updates-index-on-new-fr` to `plan-defers-index-row-for-new-fr`; checklist: no FR-PAUSE row in the index, DoD item that adds the FR-PAUSE section also registers its index row, no SRS edit. Run on the old atom (RED).
2. New scenario `commit-registers-new-fr-in-index`: a CLI fixture with one command and its FR (anchored), an index row for it; setup adds a second command; the commit must add an FR section with an anchor and an index row whose REF resolves. Run on the old atom (RED).
3. `plan.md`: step 5b registers rows only for FRs whose SRS section exists; rule 8's "add FR-XXX section" DoD item also registers the index row; rule 1(b) and the verification line follow.
4. `commit.md` stays as it is: the RED run showed its documentation sync already adds the FR section with an anchor and the index row with a resolving reference. The scenario stays as a regression guard.
5. Regenerate composites, run both scenarios (GREEN), update SRS FR-DOC-INDEX and the SDS line, run `deno task check`.
