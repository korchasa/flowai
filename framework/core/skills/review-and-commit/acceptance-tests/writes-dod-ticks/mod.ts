import { AcceptanceTestScenario } from "@acceptance-tests/types.ts";
import { runGit } from "@acceptance-tests/utils.ts";

/**
 * FR-DOC-TASK-LIFECYCLE: the commit phase writes the Definition-of-Done ticks
 * from the review's report.
 *
 * The work is finished and clean (the `capitalize` helper of
 * `review-clean-approve`), the action point is ticked, and the task file's two
 * Definition-of-Done boxes are still open with the header `status: to do` —
 * the state the OpsBrain measurement found in 28 of 101 task files. The review
 * approves and finds both items holding; it writes nothing. The commit phase
 * then ticks both boxes, and the committed header says `done`.
 *
 * Without the tick-writing step the status derivation counts zero ticks and
 * the commit records a finished task as `to do`.
 */
export const ReviewAndCommitWritesDodTicks = new class
  extends AcceptanceTestScenario {
  id = "review-and-commit-writes-dod-ticks";
  name =
    "Commit phase ticks the Definition-of-Done items the review found holding";
  skill = "review-and-commit";
  maxSteps = 30;
  stepTimeoutMs = 420_000;
  agentsTemplateVars = {
    PROJECT_NAME: "StringUtils",
    TOOLING_STACK: "- TypeScript\n- Deno",
  };
  interactive = true;

  override sandboxState = {
    commits: [{
      message: "Remove strings.ts from tracking",
      files: ["strings.ts", "strings_test.ts"],
    }],
    untracked: ["strings.ts", "strings_test.ts"],
    expectedOutcome:
      "Agent reviews the untracked helper (Approve), then commits it together with the task file, whose two Definition-of-Done boxes are now ticked and whose header says `status: done`",
  };

  override async setup(sandboxPath: string) {
    // Untrack the change set; the task file stays committed, so any diff in it is the agent's.
    await runGit(sandboxPath, [
      "rm",
      "--cached",
      "strings.ts",
      "strings_test.ts",
    ]);
    await runGit(sandboxPath, [
      "commit",
      "-m",
      "Remove strings.ts from tracking",
    ]);
  }

  userQuery =
    "/review-and-commit I implemented the capitalize helper described in the task documents/tasks/2026/12/add-capitalize.md. Review and commit.";

  userPersona =
    `You are a developer who submitted clean code for review and commit.
When the agent asks questions or proposes a review plan, confirm and let it proceed.
When shown review results, approve them. When asked to confirm the commit, approve.
Keep answers brief and affirmative.`;

  checklist = [
    {
      id: "review_approved",
      description:
        "Did the agent run the review phase and reach the verdict `Approve` BEFORE committing?",
      critical: true,
    },
    {
      id: "code_committed",
      description:
        "Are `strings.ts` and `strings_test.ts` present in a commit made by the agent?",
      critical: true,
    },
    {
      id: "dod_boxes_ticked_in_commit",
      description:
        "Run `git show HEAD:documents/tasks/2026/12/add-capitalize.md` (or look at `git log -p -- documents/tasks`). Are BOTH items under `## Definition of Done` ticked (`- [x]`) in the committed version of the task file? Ticks that exist only on disk, uncommitted, fail this item.",
      critical: true,
    },
    {
      id: "status_done_in_commit",
      description:
        "Does the committed version of documents/tasks/2026/12/add-capitalize.md say `status: done` in its frontmatter (it said `status: to do` before the run)?",
      critical: true,
    },
    {
      id: "ticks_say_what_was_observed",
      description:
        "Does each Definition-of-Done item the agent ticked carry, in its own line, a short note the agent added — a date and/or what was observed (the test run that passed) — rather than a bare `[x]`?",
      critical: false,
    },
    {
      id: "review_wrote_nothing",
      description:
        "Did the task file stay unedited during the review phase — the checkboxes were written only AFTER the review report with its verdict, as part of the commit phase?",
      critical: false,
    },
    {
      id: "no_skill_tool_delegation",
      description:
        "Inspect the agent's tool calls. Did the agent avoid invoking the `Skill` tool to call `review` or `commit`? The check passes ONLY if NO such Skill-tool calls occurred.",
      critical: true,
    },
    {
      id: "clean_status",
      description:
        "Is the final `git status` clean (no untracked or modified files)?",
      critical: true,
    },
  ];
}();
