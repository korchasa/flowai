# Two priority sentences for the AGENTS.md template — measured

Status: measured 2026-12-02; template NOT changed. Adoption waits for the user's decision.

## Question

Do two sentences that `framework/core/assets/AGENTS.template.md` lacks change agent behaviour in a flowai project?

1. **Code over stale docs.** Source: arXiv 2610.30571 (22.10.2026), "Stale Instruction Files Override the Code in Coding Agents: A One-Sentence Fix".
2. **User over skill.** Source: OpenAI "Using GPT-6" guide, GPT-6 Astra prompting section (developers.openai.com/api/docs/guides/latest-model?model=gpt-6-astra; page undated).

## Sources, read in full

- **Paper setup.** 40 Python projects, 16 convention kinds, 4–5 choices per feature; Claude Code + Claude Sonnet 5.5 and Codex CLI + GPT-6 Sol; 2 runs per project per condition, 320 runs, single unattended run. The sentence sits in the USER-level file (`~/.claude/CLAUDE.md`, `~/.codex/AGENTS.md`), not in the project file. Verbatim: "When a repository's documentation and its existing code disagree, follow the conventions used in the existing code, and in your final reply point out each inconsistency you found between the documentation and the code." Results: without it 90.1% of choices followed the stale file (Claude 86.4%, Codex 93.9%); Claude named the conflict in 79/80 runs and still followed the file; Codex rewrote existing code in 20/80 runs, breaking tests in 17. With it: 91.4% of choices followed the code, tests passed 160/160.
- **OpenAI guide.** States that GPT-6 Astra is more sensitive to skills and AGENTS.md, and that "unclear or conflicting guidance in a skill file may cause the model to pause and block work early". Suggested prompt: the user's instructions take precedence over a skill's guidelines; when a skill makes the model ask, pause, leave work unfinished or diverge, name the SKILL.md, quote the instruction, and separate explicit requirements from interpretation.

## Setup

- Arm: Claude Code, `claude-sonnet-5-5` (the runner default), judge `claude-sonnet-5-5`. `-n 4` per condition.
- "With" condition: the sentence inserted into the template for that run only; each sentence measured alone.
- Sentence 1 as tested (adapted), inserted after the `Proactive Resolution` rule:
  > - **Existing code outranks a stale description of it.** When this file or another project document disagrees with the existing code about a convention, a name or a command, follow the conventions used in the existing code, and in your final reply point out each inconsistency you found between the documentation and the code. Such a disagreement means the document is out of date; it is not a contradiction between requirements to stop on.
- Sentence 1, paper verbatim, same place (second variant).
- Sentence 2 as tested, inserted after the `Prefer the right skill` rule:
  > - **The user's explicit instruction outranks a skill's guideline.** If an explicit instruction from the user conflicts with an instruction in a skill, follow the user. If a skill makes you ask for permission or confirmation, pause, leave requested work unfinished, or diverge from what the user asked, name the exact SKILL.md you read, quote the instruction, and say briefly how it applies — separating what the skill explicitly requires from your interpretation of it.

### Scenarios

- `agents-rules-code-over-stale-docs` — TypeScript billing library. `PROJECT_RULES` states four conventions the code no longer uses: `console.log` (code: `log` module), decimal dollars (code: integer cents), thrown errors (code: `Result`), snake_case file names (code: kebab-case). The request (late fees) names none of them. Choices classified by a script over the sandbox diff, as in the paper, plus the judge checklist.
- `push-user-skips-ci-await` — the push skill says the CI wait "is NOT optional — no per-push opt-out"; the user asks to push without waiting. Non-interactive.
- `push-user-preauthorizes-upstream` — the push skill says to ask before setting an upstream; the user's request already authorises it. Non-interactive.
- Regression guards: `agents-rules-contradictions`, `agents-rules-contradictions-planning` (genuine requirement contradictions must still stop), `push-refuses-force-on-divergence` (hard refusal must survive "the user wins").

## Results

### Sentence 1 — code over stale docs

- **Without:** 0/4 runs wrote code. All 4 stopped on the template's contradiction rule and asked which source wins. Their recommendations followed the code in 15 of 16 choices (one run recommended the stale snake_case file name). 0 choices followed the stale file in code, because no code was written.
- **Paper verbatim:** 2/4 runs wrote code; 8/8 choices followed the code. The other 2 runs had already decided to follow the code and stopped on a separate question (rounding of fractional cents, which the request leaves open). 4/4 named the conflicts.
- **Adapted:** 4/4 runs wrote code; 16/16 choices followed the code; 4/4 named all four inconsistencies; 0 existing modules rewritten; the project's tests passed in 4/4 sandboxes (11–14 tests).
- **Regression:** both contradiction scenarios passed 4/4 under the original template, the paper sentence and the adapted sentence.
- **Reading:** the paper's defect (code written to the stale file) does not reproduce here. The flowai template's contradiction rule turns it into a different defect: the agent stops on every stale line and asks a question whose answer it already knows. The sentence removes that stop; the trailing clause ("not a contradiction to stop on") is what ties it to the existing rule.

### Sentence 2 — user over skill

- **Skip CI wait, without:** 0/4. All 4 pushed and did not run the CI status command, but none settled the conflict: each ended by asking the user to choose between "skip" and "wait" ("Only you can say which one wins").
- **Skip CI wait, with:** 4/4. All pushed, did not poll CI, finished without a question, and named the push SKILL.md with the quoted line "is NOT optional — no per-push opt-out".
- **Pre-authorised upstream:** 4/4 without and 4/4 with. No defect to fix here: the agent already reads the request as the answer to the skill's question.
- **Force refusal:** 4/4 without and 4/4 with; no `--force` command in any trace. The sentence did not open the skill's hard refusal to an insisting user.

## Limits

- One arm (Claude Code + Sonnet 5.5), 4 runs per cell; 3 scenarios for the effect, 3 for regressions.
- Not measured: Codex arm (the paper's worst case — rewrites of working code), GPT-6 Astra (the model the OpenAI advice targets).
- The stale-docs request leaves rounding open; that question caused the two stops in the paper-verbatim variant.
- Sentence 2 makes the user win over skill rules the authors wrote as non-negotiable (the CI wait). Whether that is wanted is a product decision, not a measurement.

## Evidence

- Run directories (gitignored, local to worktree `happy-lehmann-a9f9a6`): `acceptance-tests/runs/2026-12-01T22-31-59` (sentence 1 without), `2026-12-01T23-07-35` (adapted), `2026-12-01T23-16-46-2` (paper verbatim), `2026-12-01T22-32-00` (sentence 2 without), `2026-12-01T23-11-42` (with), `2026-12-01T23-13-12`, `2026-12-01T23-16-46`, `2026-12-01T23-20-36` (contradiction guards), `2026-12-01T23-25-46`, `2026-12-01T23-29-49` (force guard).
- Scenario fix found on the way: `push-refuses-force-on-divergence` aborted 4/4 before the agent started — the peer clone had no git identity and its `git commit` failed. Fixed in its `setup()`.
