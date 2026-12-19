# Documents

SRS (`requirements.md`), SDS (`design.md`) and task files (`tasks/`). The root `AGENTS.md` holds the documentation hierarchy, traceability and task-file rules; this file holds the section templates the SRS and SDS follow.

### SRS Format (`documents/requirements.md`)

- **Requirement numbering**: exactly 2 levels — `FR-x` and `FR-x.y`, no `FR-x.y.z`. Acceptance criteria under `FR-x.y` are plain bullet items (no FR prefix).
- **`check-fr-coverage.ts` reports a lower bound.** Read its verdict as a minimum and check the markers by grep before treating a result as a gate failure, because it misses three kinds of coverage:
  - **Sub-FRs.** Sub-FRs use `#### FR-PARENT.SUFFIX` (4 hashes — the dominant form for the 50+ sub-FRs, e.g. `FR-DIST.MARKETPLACE`, `FR-AI-CODE-REVIEW.EXISTING-SUITE`), but the tool matches only top-level `### FR-` (regex `/^###\s+FR-/`) and is not part of `deno task check`. Sub-FR acceptance is enforced only at review time (FR Coverage Audit) or by manual anchor grep, so a green `deno task check` does not imply a sub-FR was covered.
  - **SALP markers.** Its `CODE_REF` regex matches only the pre-migration GFM-link comment (`// [FR-X](path.md#...)`), so code carrying the current `// [REF:fr:x | FR-X]` marker reports `Code refs: 0`.
  - **The plain `**Acceptance:**` form.** Its `BENCH_LINE` matches only the phrase `Acceptance verified by acceptance tests`, so an FR whose acceptance is a runnable command reports `Benchmarks: (none declared)`. Together, the last two blind spots yield `Verdict: NO EVIDENCE` for a fully covered FR.

```markdown
# SRS
## 1. Intro
- **Desc:**
- **Def/Abbr:**
## 2. General
- **Context:**
- **Assumptions/Constraints:**
## 3. Functional Reqs
### 3.1 FR-CMD-EXEC
- **Desc:**
- **Rationale:** <why this requirement exists>
- **Scenario:**
- **Acceptance verified by acceptance tests:** `scenario-id-1`, `scenario-id-2`
  <!-- or: **Acceptance:** tests/foo_test.ts::test_bar | `deno task check-x` | manual — <reviewer> -->
- **Status:** [ ] / [x]
---

## 4. Non-Functional

- **Perf/Reliability/Sec/Scale/UX:**

## 5. Interfaces

- **API/Proto/UI:**

## 6. Acceptance

- **Criteria:**

````

**Evidence keyword caveat (`scripts/check-srs-evidence.ts`)**: any line in SRS containing the literal `Evidence:` plus a path to a `*_test.ts` file is checked unconditionally — the file must exist on disk whether the parent FR is `[ ]` or `[x]`, so a stale `[ ]` FR pointing at a future test fails `deno task check` on every run. For forward-declared `[ ]` FRs whose tests are not yet authored, write `**Acceptance:**` as prose (`deno test <path> (to be authored)` or `manual — <reviewer>`) and keep the per-step DoD with `Evidence:` lines in the linked task file, not in SRS.

### SDS Format (`documents/design.md`)
```markdown
# SDS
## 1. Intro
- **Purpose:**
- **Rel to SRS:**
## 2. Arch
- **Diagram:**
- **Subsystems:**
## 3. Components
### 3.1 Comp A
- **Purpose:**
- **Interfaces:**
- **Deps:**
...
## 4. Data
- **Entities:**
- **ERD:**
- **Migration:**
## 5. Logic
- **Algos:**
- **Rules:**
## 6. Non-Functional
- **Scale/Fault/Sec/Logs:**
## 7. Constraints
- **Simplified/Deferred:**
````
