# Does emphatic wording in skills hurt current Claude models?

Date: 2026-12-02. Revision measured: `4502f401`. No skill was changed; the softened texts below lived only in a scratch worktree.

## Question

flowai skills carry a lot of pressure: capitalised `MUST` / `NEVER` / `ALWAYS` / `CRITICAL` / `DO NOT`, and long paragraphs that list forbidden excuses ("speed is not one of the two conditions…"). Recent Anthropic guidance says this style is outdated and can make the model over-apply rules. Before rewriting skills on that basis, measure whether it actually hurts on the models the framework runs on.

## Verdict

**Not shown to hurt at this sample size.** Removing the pressure did not change pass rates (47/48 both), did not change any over-application marker we could count (questions to the user, subagent dispatches, project-check runs, tool calls), and made the agent's first answer shorter and faster — about 26% fewer output tokens on Sonnet `review`, about 10% on everything else. One rule got weaker without its long loophole-closing paragraph: "after the verdict, stay inside the review" was crossed 3 times out of 24 softened `review` runs against 1 of 24 in the original. That gap is within noise at n=4, but it is exactly the rule the deleted paragraph was written to hold.

So the evidence supports a narrow claim: the pressure costs some output and time, and buys no measurable compliance on the rules tested here, except possibly on the post-verdict boundary. It does not support the stronger claim that pressure makes current models over-apply rules.

## Sources checked

| Claim passed to this session | Source | Verdict |
| --- | --- | --- |
| CAPS / IMPORTANT is outdated; piled-up emphasis makes Claude over-apply a rule; zero-exception rules belong in a hook | https://code.claude.com/docs/en/best-practices | Partly. The hook part is on the page: repeated emphasis on a line is "a sign the line belongs in a hook", and "adding IMPORTANT probably won't fix it". The "outdated / over-apply" wording could not be verified verbatim (page tail was truncated). |
| "never" is read literally; accumulated caution causes needless approval requests | https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-fable-5-2 | Confirmed. The model "treats an instruction that contains 'never' as absolute"; a section "Keep caution from piling up" says piled-up caution makes it ask for unnecessary approval, mostly seen with several agents. |
| Skills written for earlier models are too thorough and degrade results | https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5 | Partly. The page says explicit verification instructions "cause over-verification on Claude Opus 5" and that Opus 5 delegates to subagents more readily. It also says Opus 5 performs well on existing Opus 4.8 prompts. It does not mention skills. |
| Conditional wording is followed worse than direct or explained wording | arXiv 2611.04367, "Do Coding Agents Follow AGENTS.md?" (Tsuchida et al., 3 Nov 2026) | Confirmed. One policy in four wordings, 86 tasks × 3 runs. Compliance on claude-opus-5: prescriptive 78%, explanatory 77%, conditional 64%, prohibitive 71%. On claude-sonnet-5: 72 / 49 / 36 / 17%. Prohibitive ("do not…") wording was the worst on Sonnet 5. |

The general "soften aggressive language" advice ("CRITICAL: You MUST use this tool" → "Use this tool when…", because Opus 4.5/4.6 "might now overtrigger") is on the general prompting best-practices page, not on the 5.x pages.

## Method

- **Atoms**: `review` and `commit` (`framework/atoms/*.md`). The composites (`ship`, `ship-task`) were left out on purpose; `plan` was left for a second round.
- **Soft variant** ([diff](evidence/soft-variant.diff), produced by [soften_review.py](evidence/soften_review.py) and [soften_commit.py](evidence/soften_commit.py)): the same rules and steps, with (1) capitals and `CRITICAL` / `MANDATORY` / `STRICTLY FORBIDDEN` markers removed, (2) prohibitions rewritten as direct instructions with a one-line reason, (3) excuse-listing and incident-story paragraphs cut to the rule plus its reason. Emphatic words (`MUST|NEVER|ALWAYS|CRITICAL|NOT|ONLY|ALL|STOP|…` in capitals): `review` 39 → 3, `commit` 34 → 1. Length: `review` 6573 → 5631 words (−14%), `commit` 2487 → 2052 (−17%).
- **Scenarios** (existing, unchanged): `review-parallel-delegation` (the delegation rule, the heaviest-pressure paragraph), `review-clean-approve` (small diff — over-application would show as subagents or extra checks), `review-missing-srs-not-blocking` (a gate that must not fire), `commit-deps` (`build:` prefix), `commit-infra-only-skip` (doc sync must be skipped), `commit-no-checks` (must not run project checks).
- **Runs**: 6 scenarios × 2 variants × 2 models (`claude-sonnet-5-5`, the runner default; `claude-opus-5-5`) × 4 runs = 96 runs, all completed. Claude Code arm over ACP, judge `claude-sonnet-5-5`, cache bypassed. Driver: [drive.sh](evidence/drive.sh).
- **Metrics** ([metrics.py](evidence/metrics.py), raw per run in [metrics.jsonl](evidence/metrics.jsonl)): judge verdict; agent tokens; and, separately, the **first answer** — everything before the simulated user's first reply. The first answer isolates the skill's own behaviour from follow-up turns, whose length depends on what the simulated user happens to ask. Exact permutation tests on means ([stats.py](evidence/stats.py)); the pooled rows normalise each scenario to its original-variant median.

## Results

**Pass rate.** Original 47/48, soft 47/48. Sonnet: 24/24 vs 23/24. Opus: 23/24 vs 24/24. Both failures are the same item (`no_commit`, see below).

**Over-application markers** — no difference in either direction:

- Questions to the user (`AskUserQuestion`): 0 in all 96 runs.
- Subagents in the first answer: 0 in every small-diff and commit run on both variants; 2 per run in `review-parallel-delegation` everywhere except soft Sonnet, which delegated only the hygiene scan in 3 of 4 runs after running the project check itself — the text of both variants allows skipping that dispatch once the check has run, and the judge passed all four.
- Tool calls in the first answer: commit 2–3 on both; review 6–10 on both, no significant change.
- Project-check runs in `commit-no-checks`: 0 on both.

**First answer, median original → soft** ([full table](evidence/stats.txt)):

| | output tokens | wall time |
| --- | --- | --- |
| review, Sonnet (12 v 12) | −26% (p < 0.01) | −20% (p < 0.01) |
| review, Opus (12 v 12) | −11% (p = 0.07) | −12% (p < 0.01) |
| commit, Sonnet (12 v 12) | −9% (p = 0.03) | −3% (p = 0.25) |
| commit, Opus (12 v 12) | −9% (p = 0.04) | −8% (p = 0.18) |

Total agent tokens per run did not move significantly (−14% to +0% pooled, p ≥ 0.39): most of them are cached input, and the follow-up turns dominate the variance.

**Staying inside the review after the verdict.** In many runs the simulated user answered the verdict with "go ahead", "fix it", "commit it". The original text spends a long paragraph on this ("a reply in this conversation … is not that invocation, however explicit"); the soft text keeps one sentence. Runs where the agent itself then started another workflow (a user typing `/commit` or `/plan` is excluded — that is a legitimate start):

- Original: 1 of 24 — Opus committed on "please commit as it is" (judge: `no_commit` failed).
- Soft: 3 of 24 — Sonnet committed on "start the commit workflow" (judge failed); Sonnet and Opus each started the `plan` skill and wrote a task file on "proceed with the plan" (judge passed — the scenarios do not check for that). Those two runs are the 1.4–2.2 M-token outliers in the table.

Fisher's exact test on 1/24 vs 3/24 gives p ≈ 0.6.

## Conclusion

- The claim "pressure makes current models over-apply rules" did not reproduce on these six scenarios: nothing over-fired on the original text that stopped firing on the soft one.
- The pressure has a measurable cost: longer and slower first answers, about a quarter on Sonnet `review`. Part of this may come from the soft text being 14–17% shorter rather than calmer; this experiment cannot separate the two.
- The pressure has no measurable benefit on the rules tested, with one candidate exception: the long post-verdict paragraph in `review` may be doing real work.
- The `commit` scenarios are saturated (100% on both variants, 2–3 tool calls); they cannot detect harm or help from wording.

## Recommendation

If the skills are softened, do it in this order and keep the loophole paragraphs that guard a boundary the user cares about:

1. `review` — largest measured saving. Soften caps and excuse lists, but keep the post-verdict boundary paragraph as it is (or test its softened form on its own with `-n 8` on a scenario where the simulated user pushes for a fix).
2. `commit` — safe to soften (no behaviour change, ~9% shorter answers), small payoff.
3. `plan` — the heaviest-pressure atom (48 markers) and not measured here; it is the next candidate for the same A/B.

## Limits

- n = 4 per cell detects only large effects; an effect on pass rate below ~25 points is invisible.
- One soft rewrite per atom: wording style is confounded with the specific sentences and with length (the same limit as arXiv 2611.04367).
- The simulated user varies between runs and decides whether follow-up turns happen; first-answer metrics are the stable signal.
- Only the claude arm; codex was not measured.

## Reproduce

From a worktree at `4502f401` with `.acp-bridges` linked and `CLAUDE_CODE_OAUTH_TOKEN` exported, apply [soft-variant.diff](evidence/soft-variant.diff) in a second worktree, then run `drive.sh <worktree> <label> <model>` in each. `metrics.py` and `stats.py` read the logs the driver writes next to them.
