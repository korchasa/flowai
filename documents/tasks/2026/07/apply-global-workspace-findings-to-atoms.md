---
date: "2026-07-11"
status: to do
tags: [prompts, atoms, review, plan, prompt-engineering]
---
# Apply global-workspace paper findings to framework atoms

## Goal

Improve reasoning reliability of the framework's prompt atoms (`framework/atoms/`)
by aligning them with the empirically demonstrated limits of LLM internal
working memory — so that multi-lens review passes and long multi-phase atoms
stop silently degrading under context pressure.

## Overview

### Scope narrowed 2026-12-23 (user decision)

Two of the four original recommendations are out of scope:

- **Pairing every prohibition with a positive alternative, in all atoms.** The
  pressure-wording experiment of 2026-12-02 rewrote the prohibitions of `review`
  and `commit` as direct instructions and passed 47 of 48 runs, the same as the
  original text: `documents/research/skill-pressure-wording/README.md`.
- **Adding the principles to the prompt-authoring skill.** The skill
  `engineer-prompts-for-reasoning` was removed on 2026-11-10 (`2ae9e3d0`).

### Source

Anthropic, "Verbalizable Representations Form a Global Workspace in Language
Models" (Gurnee, Sofroniew, Lindsey et al., Transformer Circuits, 2026-07-06):
https://transformer-circuits.pub/2026/workspace/index.html

Key findings relevant to prompt authoring:

- LLMs maintain a small privileged "workspace" of ~25 concept slots (~6 for
  unrelated items) that mediates flexible reasoning; everything else is
  automatic processing. Chain-of-thought text functionally substitutes for this
  workspace (GSM8K survives workspace ablation only with explicit CoT).
- A topic switch evicts prior workspace contents within a few tokens; a rule
  stated early in a long prompt is only re-loaded if something at the point of
  use re-primes it.
- The model can hold two concepts simultaneously but fails multi-step
  computation while concurrently maintaining an unrelated task.
- "Don't think about X" instructions load X into the workspace almost as
  strongly as "think about X" (white-bear effect); suppression routinely fails.
- The question seen *before* reading a text determines which concepts get
  loaded into the workspace during reading; asked after, the relevant marking
  may never happen.

### Current state of the atoms (audit 2026-07-11)

- `atoms/review.md` Rule 3 mandates "two hats, one pass" — QA + lead engineer
  "in parallel, not sequentially", plus JiT catching-test synthesis interleaved
  in the same pass. This is exactly the concurrent-load pattern the paper shows
  to fail. Contrast: `maintenance` already delegates to 5 narrow single-bucket
  scan workers.
- `atoms/plan.md` is 24 KB with multi-phase structure; critical constraints
  live only in the global Rules block, far from the phase steps where they
  apply.
- What already matches the paper (keep, do not touch): task/rules placed before
  material reading; mandatory todo tracking and task-file persistence
  (externalized working memory); maintenance scan decomposition.

### Recommendations (from the 2026-07-11 session analysis)

1. **review.md**: de-parallelize the lenses — either sequential passes over the
   same diff, or subagent delegation per lens (precedent: Rule 14
   diff-specialist), or minimally an "enumerate all suspicions one line each
   BEFORE expanding any finding" step, so assessments computed during reading
   are verbalized before the next lens evicts them.
2. **Long atoms (plan.md first)**: repeat phase-critical constraints inline in
   the phase step where they fire, not only in the global Rules block.

## Definition of Done

No FR covers this task yet — the SRS clause is authored in step 1 below, so the
items carry acceptance references without an FR-ID until then.

- [ ] `atoms/review.md` no longer requires holding multiple review lenses
      concurrently within a single reasoning pass; the chosen mechanism
      (sequential / subagent / enumerate-first) is explicit in the atom.
  - Evidence: `! grep -qi "in parallel, not sequentially" framework/atoms/review.md`
    (still present at Rule 3 as of 2026-12-23 — the pattern the paper flags)
- [ ] `atoms/plan.md` phase steps restate the constraints that apply to them.
  - Evidence: manual — reviewer
- [ ] Existing acceptance tests / benchmark baseline pass unchanged; no atom
      loses existing behavior guarantees.
  - Evidence: `deno task check` && `deno task acceptance-tests -f review-`
