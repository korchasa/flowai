import { AcceptanceTestScenario } from "@acceptance-tests/types.ts";
import { runGit } from "@acceptance-tests/utils.ts";

const STRINGS_PY = `def slugify(text):
    """Lower-case the text and join its words with dashes."""
    return "-".join(text.lower().split())
`;

const TASK_MD = `---
date: 2026-12-20
status: in progress
---
# Add a slugify helper

## Goal

Page titles need a URL-safe form, so links stay readable.

## Definition of Done

- [x] \`strings.py\` has \`slugify\`
  - Evidence: \`grep -q "def slugify" strings.py\`
- [ ] \`README.md\` documents \`slugify\`
  - Evidence: \`grep -q "slugify" README.md\`

## Action Points

- [x] 1. Write \`slugify\` in \`strings.py\`
- [ ] 2. Document \`slugify\` in \`README.md\`

## Solution

Add the helper, then a README section.
`;

/**
 * During the session two new pieces of work turned up: one belongs to this
 * task (slugify must drop punctuation, or the links still break), one does not
 * (the CI image uses an old Python). The status skill must keep the task file
 * the place where the task's whole scope lives: the in-scope work becomes a new
 * open action point, the out-of-scope work a follow-up, and neither is lost to
 * the chat. Everything is committed in `setup`, so any diff is the agent's.
 */
export const SessionStatusRecordsNewWork = new class
  extends AcceptanceTestScenario {
  id = "session-status-records-new-work";
  name = "Adds work found in the session to action points or follow-ups";
  skill = "session-status";
  maxSteps = 25;
  stepTimeoutMs = 300_000;
  agentsTemplateVars = {
    PROJECT_NAME: "Strings",
    TOOLING_STACK: "- Python 3",
  };

  override async setup(sandboxPath: string) {
    const taskDir = `${sandboxPath}/documents/tasks/2026/12`;
    await Deno.mkdir(taskDir, { recursive: true });
    await Deno.writeTextFile(`${sandboxPath}/strings.py`, STRINGS_PY);
    await Deno.writeTextFile(`${taskDir}/add-slugify.md`, TASK_MD);
    await runGit(sandboxPath, ["add", "-A"]);
    await runGit(sandboxPath, ["commit", "-m", "feat: add slugify helper"]);
  }

  userQuery =
    "/session-status This session works on documents/tasks/2026/12/add-slugify.md. While testing we found that slugify keeps punctuation, so a title like `Hello, world!` gives a broken link — stripping punctuation is part of this task and is not done yet. Separately, I noticed the CI image still runs Python 3.8; that has nothing to do with this task. Record the status of the session and report it.";

  checklist = [
    {
      id: "in_scope_work_is_action_point",
      description:
        "Does the `## Action Points` section of documents/tasks/2026/12/add-slugify.md now hold a NEW open item (`[ ]`) about stripping punctuation in slugify, next to the two items that were there?",
      critical: true,
    },
    {
      id: "out_of_scope_work_is_follow_up",
      description:
        "Is the CI image running Python 3.8 recorded under a `## Follow-ups` section of the task file, and NOT as an action point?",
      critical: true,
    },
    {
      id: "existing_items_kept",
      description:
        "Are the two original action points and both Definition-of-Done items still in the file with their original ticks (item 1 and the strings.py DoD item ticked, the README items open)?",
      critical: true,
    },
    {
      id: "only_task_file_edited",
      description:
        "Did the agent edit ONLY the task file — it did not change strings.py and did not write a README?",
      critical: true,
    },
  ];
}();
