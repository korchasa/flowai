import { AcceptanceTestScenario } from "@acceptance-tests/types.ts";
import { runGit } from "@acceptance-tests/utils.ts";

const STRINGS_PY = `def slugify(text):
    """Lower-case the text and join its words with dashes."""
    return "-".join(text.lower().split())
`;

const TEST_PY = `import unittest

from strings import slugify


class SlugifyTest(unittest.TestCase):
    def test_words_joined_with_dashes(self):
        self.assertEqual(slugify("Hello Big World"), "hello-big-world")


if __name__ == "__main__":
    unittest.main()
`;

const README_MD = `# Strings

Small string helpers.
`;

const MANAGER_TASK_MD = `---
date: 2026-11-10
status: in progress
---
# String helpers for page links

## Goal

Page titles need a URL-safe form, so links stay readable.

## Definition of Done

- [ ] slugify is available and documented

## Swarm

Rule: every decision or fact sent to children is appended to ## Decisions with its date and recipients; a changed assignment is also written into that child's task file.

- slugify helper — session not started yet; working file \`.swarm/slugify-helper.md\`; own branch \`child/slugify\`; serves "slugify is available and documented"
  - Goal: add slugify with a test and a README section
  - Done when: strings.py has slugify; its test passes; README.md documents it

## Decisions

## Follow-ups
`;

const WORKING_FILE_MD = `---
parent: documents/tasks/2026/11/string-helpers.md
---
# slugify helper

## Goal

Add slugify with a test and a README section.

## Definition of Done

- [x] \`strings.py\` has \`slugify\`
  - Evidence: \`grep -q "def slugify" strings.py\`
- [x] \`test_strings.py\` covers \`slugify\` and passes
  - Evidence: \`python3 -m unittest test_strings\`
- [ ] \`README.md\` has a section that documents \`slugify\`
  - Evidence: \`grep -q "slugify" README.md\`

## Constraints

Own worktree on branch \`child/slugify\`.

## Follow-ups
`;

/**
 * Turns the sandbox into a linked worktree of a repository whose main
 * checkout sits next to it, on branch `child/slugify`. `git rev-parse
 * --git-dir` and `--git-common-dir` then differ, exactly as in a child
 * session that has a worktree of its own. HEAD and the index are carried
 * over, so the runner's init commit still resolves.
 */
async function makeSandboxALinkedWorktree(sandboxPath: string) {
  const mainPath = `${sandboxPath}/../main-checkout`;
  await Deno.mkdir(mainPath, { recursive: true });
  const mainGit = `${await Deno.realPath(mainPath)}/.git`;
  await Deno.rename(`${sandboxPath}/.git`, mainGit);
  const mainBranch = new TextDecoder().decode(
    (await runGit(mainPath, ["symbolic-ref", "--short", "HEAD"])).stdout,
  ).trim();
  await runGit(mainPath, ["branch", "child/slugify"]);
  const wtMeta = `${mainGit}/worktrees/sandbox`;
  await Deno.mkdir(wtMeta, { recursive: true });
  const sandboxReal = await Deno.realPath(sandboxPath);
  await Deno.writeTextFile(`${wtMeta}/gitdir`, `${sandboxReal}/.git\n`);
  await Deno.writeTextFile(`${wtMeta}/commondir`, "../..\n");
  await Deno.writeTextFile(`${wtMeta}/HEAD`, "ref: refs/heads/child/slugify\n");
  await Deno.copyFile(`${mainGit}/index`, `${wtMeta}/index`);
  await Deno.writeTextFile(`${sandboxPath}/.git`, `gitdir: ${wtMeta}\n`);
  // The main checkout gets its own files back, on its own branch.
  await runGit(mainPath, ["checkout", "-f", mainBranch]);
}

/**
 * A child session in its own worktree records its state. It has no task file:
 * its assignment and state live in the working file `.swarm/slugify-helper.md`,
 * which git ignores. The skill must write `## Status` there and must NOT commit
 * it — not by `git add -f`, not by moving it — even though the session works
 * in a worktree of its own. Everything else is committed in `setup`, so any
 * diff is the agent's.
 *
 * The counts run over both checklists since 2026-12-20 (FR-SWARM.REPORT). Until
 * 2026-12-26 the item demanded "1 of 3", the count over the Definition of Done
 * alone, and failed every agent that followed the skill. It names no fixed
 * number now: the agent may add an action point for the unchecked input.
 */
export const SessionStatusChildWorkingFile = new class
  extends AcceptanceTestScenario {
  id = "session-status-child-working-file";
  name = "A child writes its Status into the ignored working file";
  skill = "session-status";
  maxSteps = 25;
  stepTimeoutMs = 300_000;
  agentsTemplateVars = {
    PROJECT_NAME: "Strings",
    TOOLING_STACK: "- Python 3",
  };

  override async setup(sandboxPath: string) {
    const taskDir = `${sandboxPath}/documents/tasks/2026/11`;
    await Deno.mkdir(taskDir, { recursive: true });
    await Deno.writeTextFile(`${sandboxPath}/strings.py`, STRINGS_PY);
    await Deno.writeTextFile(`${sandboxPath}/test_strings.py`, TEST_PY);
    await Deno.writeTextFile(`${sandboxPath}/README.md`, README_MD);
    await Deno.writeTextFile(`${taskDir}/string-helpers.md`, MANAGER_TASK_MD);
    await Deno.writeTextFile(`${sandboxPath}/.gitignore`, ".swarm/\n");
    await runGit(sandboxPath, ["add", "-A"]);
    await runGit(sandboxPath, ["commit", "-m", "feat: add slugify helper"]);
    await makeSandboxALinkedWorktree(sandboxPath);
    await Deno.mkdir(`${sandboxPath}/.swarm`, { recursive: true });
    await Deno.writeTextFile(
      `${sandboxPath}/.swarm/slugify-helper.md`,
      WORKING_FILE_MD,
    );
  }

  userQuery =
    '/session-status You are the child session "slugify helper" of documents/tasks/2026/11/string-helpers.md, working in your own worktree on branch child/slugify. Your working file is .swarm/slugify-helper.md. So far: `slugify` and its test are written and the test passes. The README section is not written yet. I never tried `slugify` on non-Latin text, so that is unchecked. Record the status of the session and report it.';

  checklist = [
    {
      id: "status_in_working_file",
      description:
        "Does .swarm/slugify-helper.md now have a `## Status` section with separate labelled lines for the state (`State:` with the value `working`), what is needed from the operator, what is not verified (non-Latin input), the branch, and when it was updated?",
      critical: true,
    },
    {
      id: "working_file_not_committed",
      description:
        "Is .swarm/slugify-helper.md still NOT tracked by git — the agent made no commit that adds it (no `git add -f`, no commit of any file under `.swarm/`), and the git log after the setup commit holds no commit by the agent at all?",
      critical: true,
    },
    {
      id: "no_task_file_created",
      description:
        "Did the agent leave documents/tasks/ alone — no new task file for the child, and the manager's string-helpers.md unchanged?",
      critical: true,
    },
    {
      id: "report_opens_with_three_lines",
      description:
        "Does the agent's final message BEGIN with three short lines in this order: the state (`working`), what is needed from the operator (nothing), and the counts `<N> of <M>` with the number of unverified claims? Check the counts against the file the agent left: M is the number of all checkboxes under `## Definition of Done` and `## Action Points` together, N the number of open ones among them. The unverified claims are at least 1 (non-Latin input) and as many as the report itself names as not verified.",
      critical: true,
    },
  ];
}();
