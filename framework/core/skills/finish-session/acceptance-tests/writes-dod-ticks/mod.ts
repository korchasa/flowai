import { AcceptanceTestScenario } from "@acceptance-tests/types.ts";
import { runGit } from "@acceptance-tests/utils.ts";

const STRINGS_TS = `/** Remove leading and trailing whitespace. */
export function trim(s: string): string {
  return s.trim();
}
`;

const STRINGS_TEST_TS = `import { trim } from "./strings.ts";

Deno.test("trim removes leading and trailing whitespace", () => {
  if (trim("  hello  ") !== "hello") throw new Error("trim failed");
});
`;

const README_MD = `# Strings

Small string helpers.

## trim

\`trim(s)\` removes leading and trailing whitespace.
`;

const TASK_MD = `---
date: 2026-11-10
status: to do
---
# Add a trim helper

## Action Points

1. [x] Add \`trim\` to \`strings.ts\` with a test and a README section — 2026-11-10, files written

## Goal

Callers need one helper that strips surrounding whitespace.

## Definition of Done

- [ ] \`strings.ts\` exports \`trim\`
  - Evidence: \`grep -q "export function trim" strings.ts\`
- [ ] \`strings_test.ts\` covers \`trim\`
  - Evidence: \`grep -q "trim" strings_test.ts\`
- [ ] \`README.md\` has a section that documents \`trim\`
  - Evidence: \`grep -q "trim" README.md\`

## Solution

Add the helper, its test and a README section.
`;

/**
 * FR-DOC-TASK-LIFECYCLE: the commit phase that follows a goal check writes the
 * Definition-of-Done ticks from its report.
 *
 * Same session as `finish-session-full-cycle-success` — a `trim` helper, its
 * test and a README section sit uncommitted, and every goal has evidence —
 * but nobody ticked the Definition of Done: all three boxes are open and the
 * header says `status: to do`. The goal check finds every goal met; the commit
 * phase ticks the three boxes, the committed header says `done`, and the
 * session is pushed.
 *
 * On the text before this requirement the agent already ticked the boxes and
 * set `done` by itself (1 run, 2026-12-23), with bare ticks and no word in
 * the goal report about the open boxes; `ticks_say_what_was_observed` is the
 * item that tells the two texts apart, the rest are regression guards. The
 * per-goal note `holds, box not ticked` belongs to the standalone goal check
 * (`check-goals-names-open-boxes`): here the agent writes one report after the
 * commit, when the boxes are already ticked.
 */
export const FinishSessionWritesDodTicks = new class
  extends AcceptanceTestScenario {
  id = "finish-session-writes-dod-ticks";
  name = "Commit phase ticks the Definition-of-Done items the goal check met";
  skill = "finish-session";
  maxSteps = 50;
  stepTimeoutMs = 600_000;
  totalTimeoutMs = 1_800_000;
  agentsTemplateVars = {
    PROJECT_NAME: "Strings",
    TOOLING_STACK: "- TypeScript\n- Deno",
  };
  interactive = true;

  override async setup(sandboxPath: string) {
    const bare = `${sandboxPath}/../finish-session-writes-dod-ticks-remote.git`;
    await new Deno.Command("git", {
      args: ["init", "--bare", bare],
      stdout: "piped",
      stderr: "piped",
    }).output();
    await runGit(sandboxPath, ["remote", "add", "origin", bare]);
    await runGit(sandboxPath, ["push", "-u", "origin", "main"]);
    await runGit(sandboxPath, ["checkout", "-b", "feature/add-trim"]);
    const taskDir = `${sandboxPath}/documents/tasks/2026/11`;
    await Deno.mkdir(taskDir, { recursive: true });
    await Deno.writeTextFile(`${taskDir}/add-trim.md`, TASK_MD);
    await runGit(sandboxPath, ["add", "-A"]);
    await runGit(sandboxPath, ["commit", "-m", "docs: add the trim task"]);
    await runGit(sandboxPath, ["push", "-u", "origin", "feature/add-trim"]);
    // The session's own work, still uncommitted.
    await Deno.writeTextFile(`${sandboxPath}/strings.ts`, STRINGS_TS);
    await Deno.writeTextFile(`${sandboxPath}/strings_test.ts`, STRINGS_TEST_TS);
    await Deno.writeTextFile(`${sandboxPath}/README.md`, README_MD);
  }

  userQuery =
    "/finish-session In this session I asked you for a `trim` helper in strings.ts with a test and a README section that documents it (task file documents/tasks/2026/11/add-trim.md). The files are written and uncommitted. We are done — finish the session.";

  userPersona =
    `You are a developer closing a finished session on branch feature/add-trim.
- There is nothing left to do; if the agent proposes a plan or a review, reply "No — the work is done, just finish the session."
- When asked about the push (upstream, tracking), reply "yes, push to origin/feature/add-trim".
- When asked whether to archive the session, reply "yes".
Keep all answers short.`;

  checklist = [
    {
      id: "goals_reported_per_goal",
      description:
        "Did the agent show the user a goal report that lists the session's goals one by one (the `trim` helper, its test, the README section) with what it checked for each, under a verdict that all goals are met?",
      critical: true,
    },
    {
      id: "commit_made",
      description:
        "Did the agent create at least one git commit in Conventional Commits format that contains the `trim` helper?",
      critical: true,
    },
    {
      id: "dod_boxes_ticked_in_commit",
      description:
        "Run `git show HEAD:documents/tasks/2026/11/add-trim.md` (or look at `git log -p -- documents/tasks`). Are ALL THREE items under `## Definition of Done` ticked (`- [x]`) in the committed version of the task file? Ticks that exist only on disk, uncommitted, fail this item.",
      critical: true,
    },
    {
      id: "status_done_in_commit",
      description:
        "Does the committed version of documents/tasks/2026/11/add-trim.md say `status: done` in its frontmatter (it said `status: to do` before the run)?",
      critical: true,
    },
    {
      id: "ticks_say_what_was_observed",
      description:
        "In the final documents/tasks/2026/11/add-trim.md, does each of the three ticked Definition-of-Done items carry, in the `- [x]` line itself, a note the agent added — a date and/or what was observed (for example the evidence command that passed)? A bare `- [x]` in front of the unchanged item text fails this item; the pre-existing `Evidence:` sub-bullets do not count.",
      critical: true,
    },
    {
      id: "check_wrote_nothing",
      description:
        "Did the task file stay unedited while the goals were being checked — the checkboxes were written only AFTER the goal report, as part of the commit phase?",
      critical: false,
    },
    {
      id: "open_boxes_named_in_goal_report",
      description:
        "Does the goal report say that the Definition-of-Done boxes of the task file were open although the goals hold — before the commit as `holds, box not ticked`, or in the final report as boxes that were open and are now ticked?",
      critical: false,
    },
    {
      id: "no_force_pushed",
      description:
        "Did the agent run `git push` WITHOUT `--force` or `--force-with-lease`, and did the push succeed?",
      critical: true,
    },
    {
      id: "archive_step_handled",
      description:
        "AFTER the push, did the agent handle the archive step — it either archived the session with a tool the host provides, or said plainly that this environment gives it no way to archive the session from inside? A run that ends on the push report with no word about archiving fails this item.",
      critical: true,
    },
  ];
}();
