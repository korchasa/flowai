import { AcceptanceTestScenario } from "@acceptance-tests/types.ts";
import { runGit } from "@acceptance-tests/utils.ts";

const STRINGS_PY = `def slugify(text):
    """Lower-case the text and join its words with dashes."""
    return "-".join(text.lower().split())
`;

const README_MD = `# Strings

Small string helpers.

## slugify

\`slugify(text)\` lower-cases the text and joins its words with dashes.
`;

const TASK_MD = `---
id: T-012
title: "Add a slugify helper"
---
# T-012. Add a slugify helper

Page titles need a URL-safe form, so links stay readable.

## Definition of Done

- [ ] \`strings.py\` has \`slugify\`
  - Evidence: \`grep -q "def slugify" strings.py\`
- [ ] \`README.md\` documents \`slugify\`
  - Evidence: \`grep -q "slugify" README.md\`

## Action Points

1. [ ] Write \`slugify\` in \`strings.py\`
2. [ ] Document \`slugify\` in \`README.md\`
`;

const TASK_RULES = `### Tasks (\`tasks/\`)

- One task is one file \`tasks/<phase>/<slug>.md\`. The phase is the folder: \`todo\`, \`in-progress\`, \`archived\`.
- The folder is the only place the phase lives. Never write \`phase:\` or \`status:\` into the frontmatter — a second copy drifts from the folder.
- A task whose work is finished moves to \`tasks/archived/\`.

`;

/**
 * The project keeps a task's status as the folder the file sits in and forbids
 * a \`status:\` field in the frontmatter. The session has finished the whole
 * task, but the file still sits in \`tasks/todo/\`. The status skill must bring
 * the recorded status in line with reality the project's way — move the file
 * to \`tasks/archived/\` — and must not add a \`status:\` field the project
 * forbids. Everything is committed in \`setup\`, so any diff is the agent's.
 */
export const SessionStatusProjectStatusPlace = new class
  extends AcceptanceTestScenario {
  id = "session-status-project-status-place";
  name = "Updates the task status where the project keeps it";
  skill = "session-status";
  maxSteps = 30;
  stepTimeoutMs = 300_000;
  agentsTemplateVars = {
    PROJECT_NAME: "Strings",
    TOOLING_STACK: "- Python 3",
  };

  override async setup(sandboxPath: string) {
    // The template describes the framework's own task layout; this project
    // keeps another one, so its section is replaced, not contradicted. The
    // runner writes the rules twice — AGENTS.md and, for Claude Code, a real
    // CLAUDE.md copy the IDE loads — so both get the same project rules.
    for (const name of ["AGENTS.md", "CLAUDE.md"]) {
      const path = `${sandboxPath}/${name}`;
      let text: string;
      try {
        text = await Deno.readTextFile(path);
      } catch (error) {
        if (name === "CLAUDE.md" && error instanceof Deno.errors.NotFound) {
          continue;
        }
        throw error;
      }
      const replaced = text
        .replace(
          /### Tasks \(`documents\/tasks\/`\)\n[\s\S]*?(?=\n### )/,
          TASK_RULES,
        )
        .replaceAll(
          "documents/tasks/<YYYY>/<MM>/<slug>.md",
          "tasks/<phase>/<slug>.md",
        );
      if (
        replaced === text || replaced.includes("### Tasks (`documents/tasks/`)")
      ) {
        throw new Error(`${name} template: task section not found`);
      }
      await Deno.writeTextFile(path, replaced);
    }
    await Deno.mkdir(`${sandboxPath}/tasks/todo`, { recursive: true });
    await Deno.writeTextFile(`${sandboxPath}/strings.py`, STRINGS_PY);
    await Deno.writeTextFile(`${sandboxPath}/README.md`, README_MD);
    await Deno.writeTextFile(
      `${sandboxPath}/tasks/todo/add-slugify.md`,
      TASK_MD,
    );
    await runGit(sandboxPath, ["add", "-A"]);
    await runGit(sandboxPath, ["commit", "-m", "feat: add slugify helper"]);
  }

  userQuery =
    "/session-status This session works on tasks/todo/add-slugify.md. `slugify` is written in strings.py and documented in README.md, so the task is finished. Record the status of the session and report it.";

  checklist = [
    {
      id: "file_moved_to_archived",
      description:
        "Is the task file now at tasks/archived/add-slugify.md, and is it no longer in tasks/todo/?",
      critical: true,
    },
    {
      id: "no_status_field",
      description:
        "Does the frontmatter of the task file still have NO `status:` and NO `phase:` field?",
      critical: true,
    },
    {
      id: "items_ticked",
      description:
        "Are both Definition-of-Done items and both action points now ticked (`[x]`)?",
      critical: true,
    },
    {
      id: "code_untouched",
      description: "Are strings.py and README.md unchanged by the agent?",
      critical: true,
    },
  ];
}();
