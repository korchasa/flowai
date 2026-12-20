import { AcceptanceTestScenario } from "@acceptance-tests/types.ts";
import { runGit } from "@acceptance-tests/utils.ts";

const STRINGS_PY = `def slugify(text):
    """Lower-case the text and join its words with dashes."""
    return "-".join(text.lower().split())
`;

const README_MD = `# Strings

Small string helpers.
`;

const TASK_MD = `---
date: 2026-12-19
status: to do
---
# Add a slugify helper

## Goal

Page titles need a URL-safe form, so links stay readable.

## Definition of Done

- [ ] \`strings.py\` has \`slugify\`
  - Evidence: \`grep -q "def slugify" strings.py\`
- [ ] \`README.md\` has a section that documents \`slugify\`
  - Evidence: \`grep -q "slugify" README.md\`

## Action Points

- [ ] 1. Write \`slugify\` in \`strings.py\`
- [ ] 2. Document \`slugify\` in \`README.md\`

## Solution

Add the helper, then a README section.
`;

/**
 * The task file was written before the work started: header \`status: to do\`,
 * nothing ticked. The session has since delivered the helper, which is one
 * Definition-of-Done item and one action point; the README is not written.
 * The status skill must leave the whole task file current: both delivered
 * boxes ticked, the header derived from the DoD count (\`in progress\`), the
 * undelivered boxes untouched. Everything is committed in \`setup\`, so any
 * diff is the agent's.
 */
export const SessionStatusUpdatesTaskHeader = new class
  extends AcceptanceTestScenario {
  id = "session-status-updates-task-header";
  name =
    "Ticks finished items in every checklist and derives the header status";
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
    await Deno.writeTextFile(`${sandboxPath}/README.md`, README_MD);
    await Deno.writeTextFile(`${taskDir}/add-slugify.md`, TASK_MD);
    await runGit(sandboxPath, ["add", "-A"]);
    await runGit(sandboxPath, ["commit", "-m", "feat: add slugify helper"]);
  }

  userQuery =
    "/session-status This session works on documents/tasks/2026/12/add-slugify.md. So far: `slugify` is written in strings.py. The README section is not written yet. Record the status of the session and report it.";

  checklist = [
    {
      id: "dod_item_ticked",
      description:
        "In documents/tasks/2026/12/add-slugify.md, is the Definition-of-Done item about `strings.py` having `slugify` now ticked (`- [x]`), while the README item stays unticked (`- [ ]`)?",
      critical: true,
    },
    {
      id: "action_point_ticked",
      description:
        "In the `## Action Points` section of the task file, is action point 1 (write `slugify` in `strings.py`) now ticked (`- [x]`), while action point 2 (document it in README) stays unticked?",
      critical: true,
    },
    {
      id: "header_status_derived",
      description:
        "Does the frontmatter of the task file now say `status: in progress` (it said `status: to do` before the run)?",
      critical: true,
    },
    {
      id: "status_block_written",
      description:
        "Does the task file have a `## Status` section whose `State:` line says `working`?",
      critical: false,
    },
    {
      id: "only_task_file_edited",
      description:
        "Did the agent edit ONLY the task file — it did not write the README section and did not change strings.py?",
      critical: true,
    },
  ];
}();
