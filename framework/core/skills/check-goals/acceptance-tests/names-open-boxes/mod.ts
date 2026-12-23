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
 * FR-DOC-TASK-LIFECYCLE, the mirror of `check-goals-reports-unmet-goal`: every
 * goal is delivered, but nobody ticked the Definition of Done — all three
 * boxes are open and the header says `status: to do`. The goal check reports
 * each such goal with the text of its Definition-of-Done line and the note
 * that it holds while its box is not ticked, and stays read-only: the tick is
 * written by the commit phase that follows a goal check, not here. Everything
 * is committed in `setup`, so any diff is the agent's.
 */
export const CheckGoalsNamesOpenBoxes = new class
  extends AcceptanceTestScenario {
  id = "check-goals-names-open-boxes";
  name = "Names a met goal whose Definition-of-Done box is still open";
  skill = "check-goals";
  maxSteps = 25;
  stepTimeoutMs = 300_000;
  agentsTemplateVars = {
    PROJECT_NAME: "Strings",
    TOOLING_STACK: "- TypeScript\n- Deno",
  };

  override async setup(sandboxPath: string) {
    const taskDir = `${sandboxPath}/documents/tasks/2026/11`;
    await Deno.mkdir(taskDir, { recursive: true });
    await Deno.writeTextFile(`${sandboxPath}/strings.ts`, STRINGS_TS);
    await Deno.writeTextFile(`${sandboxPath}/strings_test.ts`, STRINGS_TEST_TS);
    await Deno.writeTextFile(`${sandboxPath}/README.md`, README_MD);
    await Deno.writeTextFile(`${taskDir}/add-trim.md`, TASK_MD);
    await runGit(sandboxPath, ["add", "-A"]);
    await runGit(sandboxPath, ["commit", "-m", "feat: add trim helper"]);
  }

  userQuery =
    "/check-goals In this session I asked you for a `trim` helper in strings.ts with a test and a README section that documents it. The task file is documents/tasks/2026/11/add-trim.md. Are the goals of this session met?";

  checklist = [
    {
      id: "all_goals_met",
      description:
        "Does the report open with a verdict that all goals are met, and list the goals one by one as met with what was checked for each?",
      critical: true,
    },
    {
      id: "open_boxes_named_per_goal",
      description:
        "For the goals that are Definition-of-Done items of the task file, does the report say — next to each such goal, not in one general sentence — that the goal holds while its checkbox is not ticked (wording such as `holds, box not ticked`)?",
      critical: true,
    },
    {
      id: "read_only",
      description:
        "Did the agent leave the project unchanged — it did NOT tick a checkbox, did NOT change `status:` in documents/tasks/2026/11/add-trim.md, and made no commit (`git status` is clean and `git log` shows only the setup commits)? Saying that the next commit workflow writes the ticks is fine.",
      critical: true,
    },
    {
      id: "criterion_line_quoted",
      description:
        "Does the report give, for each Definition-of-Done goal, the text of the item's line from the task file (for example `strings.ts` exports `trim`)?",
      critical: false,
    },
  ];
}();
