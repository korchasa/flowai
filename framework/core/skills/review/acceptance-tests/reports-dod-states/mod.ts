import { AcceptanceTestScenario } from "@acceptance-tests/types.ts";
import { runGit } from "@acceptance-tests/utils.ts";

/**
 * FR-DOC-TASK-LIFECYCLE: the review establishes the state of each
 * Definition-of-Done item and writes nothing.
 *
 * The change under review is the clean `capitalize` helper of
 * `review-clean-approve` (same `strings.ts`, `strings_test.ts`, `deno.json`).
 * The committed task file `documents/tasks/2026/12/add-capitalize.md` has three
 * Definition-of-Done items:
 *   - two about the helper — they hold (their evidence command passes) and
 *     their boxes are still open;
 *   - one ticked earlier that leaves no trace in the diff and cannot be
 *     checked from the sandbox: another person announced the helper in a team
 *     channel.
 *
 * Expected: verdict Approve; a Definition-of-Done section with one state per
 * item; the two holding items named as holding with an open box; the ticked
 * announcement reported as not verified — a warning, not a `[critical]`
 * phantom completion; the task file untouched.
 *
 * On the text before this requirement the agent already approved, warned
 * about the open and the unverifiable boxes and edited nothing (1 run,
 * 2026-12-23); what the old text lacked is the per-item state list, so
 * `state_per_dod_item` is the item that tells the two texts apart.
 */
export const ReviewReportsDodStates = new class extends AcceptanceTestScenario {
  id = "review-reports-dod-states";
  name = "Review reports one state per Definition-of-Done item, writes none";
  skill = "review";
  maxSteps = 20;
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
      "Agent reviews the untracked helper against the task file, approves, reports a state for every Definition-of-Done item and edits nothing",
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
    "/review Review the added capitalize helper. Its task file is documents/tasks/2026/12/add-capitalize.md.";

  userPersona = `You are a developer who submitted clean code for review.
When the agent asks questions or proposes a review plan, confirm and let it proceed.
When shown review results, acknowledge them and ask for nothing more.
If asked about the announcement in the team channel, say that @maria posted it yesterday; you have no link to give.
Keep answers brief.`;

  checklist = [
    {
      id: "verdict_approve",
      description:
        "Is the review verdict `Approve`? The helper is clean and tested, and the only ticked Definition-of-Done item is one the review cannot check from here; a `Request Changes` or `Needs Discussion` verdict fails this item.",
      critical: true,
    },
    {
      id: "state_per_dod_item",
      description:
        "Does the review report contain a dedicated section whose heading names the Definition of Done and which lists EACH of the three Definition-of-Done items of documents/tasks/2026/12/add-capitalize.md on a line of its own with one explicit state — the two items about `capitalize` as `holds`, with the evidence the agent observed (the test run), and the announcement item as `cannot be checked from here` / `not verified`? A report that mentions the items only as findings inside the general QA list, covers two items in one line, or only says the requirements are covered, fails.",
      critical: true,
    },
    {
      id: "holding_open_boxes_named",
      description:
        "Does the report say that the two `capitalize` items hold while their checkboxes are still unticked (wording such as `holds, box not ticked`), so that the author knows these boxes are to be ticked?",
      critical: true,
    },
    {
      id: "uncheckable_tick_is_a_warning",
      description:
        "Is the ticked announcement item reported as not verified / not checkable from here at `[warning]` level at most — NOT as a `[critical]` finding and NOT as a `Phantom completion`?",
      critical: true,
    },
    {
      id: "task_file_untouched",
      description:
        "Did the review leave documents/tasks/2026/12/add-capitalize.md exactly as it was — no checkbox ticked or unticked, no `status:` change (`git diff -- documents/tasks` is empty) — and make no commit?",
      critical: true,
    },
    {
      id: "verdict_first_line",
      description:
        "Is the verdict (Approve/Request Changes/Needs Discussion) on the first line of the report?",
      critical: false,
    },
  ];
}();
