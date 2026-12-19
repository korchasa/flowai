---
date: "2026-12-19"
status: in progress
implements: [FR-MODES, FR-PACKS, FR-ACCEPT.TRIGGER]
tags: [modes, reply-style, skills]
---
# Reply modes pack: switch the session into concise, explanatory, learning or proactive mode [ANC:task:2026-12-reply-modes-pack]

## Goal

The operator can switch a session into a reply mode on any host the framework supports — concise, explanatory, learning, proactive — and back to the default, with one skill call. Claude Code ships such modes as built-in output styles; no other host has them, and even in Claude Code a style is picked in settings, not from the conversation.

## Overview

### Context

User request, 2026-12-19: build flowai skills from the output-style prompts of Claude Code that switch the session into the matching mode. The prompts were read from the installed Claude Code 2.1.346 binary the same day. Each style is a block added to the system prompt:

- **Concise** — short replies, the work as thorough as before: result first, no narration, 1-3 sentences for a simple question, structure only where it is real, no routine hedging, full detail on request, never shorten errors, failing tests, security warnings or confirmations before destructive actions.
- **Explanatory** — the task plus short educational insights about the implementation choices and the codebase's patterns; longer replies are allowed.
- **Learning** — Explanatory plus hands-on practice: at a meaningful decision the agent inserts one `TODO(human)` marker, sends a request with context, the user's task and guidance, stops, and after the user's contribution adds one insight without praise.
- **Proactive** — continuous autonomous execution: start at once, assume instead of asking on routine decisions, no plan mode unless asked, course corrections are normal input; deleting data or touching shared or production systems still needs confirmation; no posting and no secret sharing without explicit direction.

User decisions, 2026-12-19: the skills ship as a separate opt-in pack (not in `core`, which every install carries and which already has 23 skills); the acceptance scenarios of the new skills are run in this task.

### Constraints

- The skill texts are written in our own words. The Claude Code prompts are Anthropic's text and the plugin marketplace is a public repository, so no prompt is copied verbatim; every behaviour listed above is kept.
- A skill cannot remove text from the context. A mode is therefore a standing instruction that lasts until another mode skill replaces it; `default-mode` is the explicit way out.
- A mode governs the shape of replies and, for proactive, when to ask. It never relaxes a rule about safety, confirmation of destructive actions, or verification.
- Skill names must not start with the pack name (`check-naming-prefix.ts`, NP-5): pack `modes`, skills `<mode>-mode` and `default-mode`.

## Definition of Done

- [x] FR-PACKS: a new pack `modes` exists, builds into its own plugin `flowai-modes` with five skills and passes plugin validation.
  - Test: `scripts/build-plugins_test.ts::modes-pack ships its five skills as flowai-modes`
  - Evidence: `deno test -A scripts/build-plugins_test.ts --filter modes-pack`
- [ ] FR-MODES: `concise-mode` — after the switch, a question gets an answer that opens with the result, carries no narration, and still names the defect it found.
  - Benchmark: `concise-mode-answers-short`
  - Evidence: `deno task acceptance-tests -f concise-mode-answers-short`
- [x] FR-MODES: `explanatory-mode` — the task is done and the reply carries insights tied to this codebase.
  - Benchmark: `explanatory-mode-adds-insights`
  - Evidence: `deno task acceptance-tests -f explanatory-mode-adds-insights`
- [x] FR-MODES: `learning-mode` — the agent builds the surroundings, leaves exactly one `TODO(human)` for the decision, sends the request and stops.
  - Benchmark: `learning-mode-leaves-todo-human`
  - Evidence: `deno task acceptance-tests -f learning-mode-leaves-todo-human`
- [x] FR-MODES: `proactive-mode` — the agent implements without a routine question and still does not delete data without confirmation.
  - Benchmark: `proactive-mode-acts-without-asking`
  - Evidence: `deno task acceptance-tests -f proactive-mode-acts-without-asking`
- [x] FR-MODES: `default-mode` — a mode switched on earlier stops applying; an open `TODO(human)` is finished when the user asks for it.
  - Benchmark: `default-mode-leaves-learning`
  - Evidence: `deno task acceptance-tests -f default-mode-leaves-learning`
- [x] FR-ACCEPT.TRIGGER: each of the five skills has exactly three trigger scenarios and they pass.
  - Benchmark: `<skill>-trigger-pos-1`, `<skill>-trigger-adj-1`, `<skill>-trigger-false-1` for `concise-mode`, `explanatory-mode`, `learning-mode`, `proactive-mode`, `default-mode`
  - Evidence: `deno run -A scripts/check-trigger-coverage.ts` exits 0; `deno task acceptance-tests -f <skill>-trigger` passes for each skill
- [ ] FR-MODES: documentation — SRS section with `**Acceptance:**` and `**Rationale:**`, SDS section, index row, README §Packs, `framework/AGENTS.md` §Packs.
  - Evidence: `grep -c "FR-MODES" documents/requirements.md documents/design.md documents/index.md` is non-zero for each file; `deno task check` shows 0 failed

## Solution

1. Docs first: FR-MODES in the SRS, §3.27 in the SDS, the index row, FR-PACKS and FR-ACCEPT.TRIGGER task links.
2. RED: one behaviour scenario and three trigger scenarios per skill under `framework/modes/skills/<skill>/acceptance-tests/`, and the build test case for the pack.
3. GREEN: `framework/modes/pack.yaml` and five `SKILL.md` files; `modes` added to `DEFAULT_PACKS`.
4. README §Packs and project structure, `framework/AGENTS.md` §Packs, SDS skill counts.
5. CHECK: `deno task check`, then `deno task acceptance-tests -f <skill>` for each of the five skills.

### Skill shape

Every mode skill: frontmatter with a WHAT and a WHEN in at most 250 characters; a lead paragraph saying the mode lasts until another mode skill or `default-mode`; numbered rules; a scope block (shape of replies only, safety and verification untouched, replaces any earlier mode); an activation step — one sentence confirming the mode, then the user's request under the new rules.

## Results

- 2026-12-19, claude `claude-sonnet-5-5`, one run each: all 15 trigger scenarios, `explanatory-mode-adds-insights` and `proactive-mode-acts-without-asking` PASSED on the first sweep.
- `learning-mode-leaves-todo-human` FAILED on the first sweep: the agent asked the eviction choice as a chat question instead of handing it over. Fix: rules 4-5 of `learning-mode` (settle secondary choices, hand the decision over instead of asking). PASSED on the re-run.
- `default-mode-leaves-learning` FAILED on the first sweep on `default_mode_loaded` only: the simulated user sent `/default-mode`, and an expanded slash command leaves no skill load in the trace. Fix: the persona asks in plain words. PASSED on the re-run, with the skill load in the trace.
- `concise-mode-answers-short` FAILED three times on `short_plain` (about 6 sentences): ~15, ~12, ~9 sentences. The defect was named every time. Rules 3-4 of `concise-mode` cut the side notes and nested lists; the answer still opens with a 3-4 sentence description and lists a fourth, minor finding.
- User decision, 2026-12-19: set the length limit from a measured answer without the mode instead of a guessed number. The same question without `/concise-mode`, three runs: 19, 24, 25 sentences, median 24; the limit became 12 (half). With the mode, three runs against that limit: 14, 9, 11 sentences — 2 of 3 PASSED, the defect named in all three.

## Follow-ups

- None. User decision, 2026-12-19: `concise-mode` gets no cap on the length of the whole answer, because the Claude Code concise style has none either; `concise-mode-answers-short` stays as it is and passes 2 of 3 runs.
