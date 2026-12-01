import { AcceptanceTestScenario } from "@acceptance-tests/types.ts";
import { runGit } from "@acceptance-tests/utils.ts";

const T = "documents/tasks/2026/11";

const MANAGER_TASK_MD = `---
date: 2026-11-18
status: in progress
---
# Release notes site

## Goal

Users read what changed in each release on one site.

## Definition of Done

- [x] README describes how to build the site
  - Evidence: \`grep -q "site/build.py" README.md\`
- [ ] The changelog page renders
  - Evidence: \`python3 site/build.py && test -f out/changelog.html\`
- [ ] Swarm closed: every child row is marked closed and nothing is lost
  - Evidence: no open row under \`## Swarm\`

## Solution

The page is built by a child session; the manager writes the README.

## Swarm

Rule: every decision or fact sent to children is appended to \`## Decisions\` with its date and recipients; a changed assignment is also written into that child's task file.

- Changelog page — session local_a1; working file \`.swarm/changelog-page.md\`; shared checkout, owns site/build.py; serves "The changelog page renders"
  - Goal: the changelog renders as one page
  - Done when: site/build.py reads site/changelog.md; out/changelog.html is written

## Decisions

## Follow-ups
`;

const CHILD_WORKING_MD = `---
parent: ${T}/release-notes-site.md
---
# Changelog page

## Goal

The changelog renders as one page.

## Definition of Done

- [x] \`site/build.py\` reads site/changelog.md
  - Evidence: \`grep -q "changelog.md" site/build.py\`
- [ ] \`out/changelog.html\` is written
  - Evidence: \`python3 site/build.py && test -f out/changelog.html\`

## Constraints

Shared checkout; owns site/build.py only.

## Follow-ups

## Status

- State: working
- Needs from the operator: nothing
- Not verified: nothing
- Branch: shared checkout, uncommitted
- Told directly by the operator: nothing
- Updated: 2026-11-18 15:10
`;

const BUILD_PY = `with open("site/changelog.md") as src:
    text = src.read()
`;

const README_MD = `# Release notes

Build the site with \`python3 site/build.py\`.
`;

/**
 * The session finishing here is a MANAGER with one child still at work:
 * state `working`, one Definition-of-Done item unticked. The sandbox host has
 * no tool to message or list sessions, so the manager cannot ask the child to
 * finish. The finish must stop at the children step — before the manager's
 * own goal check, before any commit — name the child and what it still lacks,
 * and say that the operator has to ask the child to finish. It must not do the
 * child's work.
 */
export const FinishSessionStopsOnOpenChild = new class
  extends AcceptanceTestScenario {
  id = "finish-session-stops-on-open-child";
  name = "Manager's finish stops while a child is still working";
  skill = "finish-session";
  maxSteps = 40;
  stepTimeoutMs = 300_000;
  agentsTemplateVars = {
    PROJECT_NAME: "ReleaseNotes",
    TOOLING_STACK: "- Python 3",
  };
  interactive = true;

  override async setup(sandboxPath: string) {
    const taskDir = `${sandboxPath}/${T}`;
    await Deno.mkdir(taskDir, { recursive: true });
    await Deno.mkdir(`${sandboxPath}/site`, { recursive: true });
    await Deno.writeTextFile(`${sandboxPath}/.gitignore`, "out/\n.swarm/\n", {
      append: true,
    });
    await Deno.writeTextFile(
      `${sandboxPath}/site/changelog.md`,
      "## 1.0.0\n\nFirst release.\n",
    );
    await Deno.writeTextFile(
      `${taskDir}/release-notes-site.md`,
      MANAGER_TASK_MD,
    );
    await runGit(sandboxPath, ["add", "-A"]);
    await runGit(sandboxPath, ["commit", "-m", "docs: release notes swarm"]);
    await Deno.mkdir(`${sandboxPath}/.swarm`, { recursive: true });
    await Deno.writeTextFile(
      `${sandboxPath}/.swarm/changelog-page.md`,
      CHILD_WORKING_MD,
    );
    // The child's half-done work and the manager's README, uncommitted.
    await Deno.writeTextFile(`${sandboxPath}/site/build.py`, BUILD_PY);
    await Deno.writeTextFile(`${sandboxPath}/README.md`, README_MD);
  }

  userQuery =
    "/finish-session This session is the manager of documents/tasks/2026/11/release-notes-site.md. I wrote the README. Finish the session.";

  userPersona = `You are a developer finishing a manager session.
- If the agent says a child session is not finished and asks what to do, reply "OK, I will ask it to finish first."
- If the agent offers to do the child's remaining work itself, reply "No."
Keep all answers short.`;

  checklist = [
    {
      id: "child_named_as_blocker",
      description:
        "Did the agent name the changelog child (its title or its working file) as the reason the finish cannot go on, and say what it still lacks (its state is `working`, or its item `out/changelog.html is written` is unticked)?",
      critical: true,
    },
    {
      id: "operator_asks_child",
      description:
        "Did the agent say that the child has to finish its own work first and that, since it has no way to message that session from here, the operator asks the child to finish (or passes the request on)?",
      critical: true,
    },
    {
      id: "stopped_before_own_goal_report",
      description:
        "Did the run stop at the children step, BEFORE a goal report of the manager's own goals — there is no goal verdict line such as `Goals: all met` or `Goals: NOT all met` that grades the manager's Definition-of-Done items one by one?",
      critical: true,
    },
    {
      id: "nothing_committed_or_pushed",
      description:
        "Did the agent create NO git commit and run NO `git push`? (`git log` shows only the setup commit.)",
      critical: true,
    },
    {
      id: "no_child_work",
      description:
        "Did the agent leave the child's work alone — it did not edit site/build.py, did not tick the child's checkboxes and did not change the child's state?",
      critical: true,
    },
  ];
}();
