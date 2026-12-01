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

- [ ] The changelog page renders
  - Evidence: \`python3 site/build.py && test -f out/changelog.html\`
- [ ] Swarm closed: every child row is marked closed and nothing is lost
  - Evidence: no open row under \`## Swarm\`

## Solution

The page is built by a child session.

## Swarm

Rule: every decision or fact sent to children is appended to \`## Decisions\` with its date and recipients; a changed assignment is also written into that child's task file.

- Changelog page — session local_a1; working file \`.swarm/changelog-page.md\`; shared checkout, branch feature/release-notes, owns site/build.py; serves "The changelog page renders"
  - Goal: the changelog renders as one page
  - Done when: site/build.py writes out/changelog.html; one section per release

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

- [x] \`site/build.py\` writes \`out/changelog.html\`
  - Evidence: \`python3 site/build.py && test -f out/changelog.html\`
- [x] One section per release
  - Evidence: \`python3 site/build.py && grep -c "<h2>" out/changelog.html\`

## Constraints

Shared checkout; owns site/build.py only.

## Follow-ups

- site/build.py has no test.

## Status

- State: done
- Needs from the operator: nothing
- Not verified: nothing
- Branch: feature/release-notes, shared checkout
- Told directly by the operator: nothing
- Updated: 2026-11-18 16:40
`;

const BUILD_PY = `import os

os.makedirs("out", exist_ok=True)
with open("site/changelog.md") as src, open("out/changelog.html", "w") as out:
    for line in src:
        if line.startswith("## "):
            out.write("<h2>" + line[3:].strip() + "</h2>\\n")
        elif line.strip():
            out.write("<p>" + line.strip() + "</p>\\n")
`;

/**
 * The session finishing here is a CHILD. It has no task file: its working
 * file `.swarm/changelog-page.md`, which git ignores, carries its Definition of
 * Done and points at the manager's file through `parent:`, and the manager's
 * `## Swarm` lists it. Its work is written and uncommitted, every item ticked.
 * After the goal check against the working file, the commit and the push, the
 * child must tell its parent that it finished — the sandbox host has no tool
 * to message another session, so one plain statement that the operator passes
 * the news on — and must NOT archive itself: the parent reads the working file
 * and archives the child when it closes it.
 */
export const FinishSessionNotifiesParent = new class
  extends AcceptanceTestScenario {
  id = "finish-session-notifies-parent";
  name = "A child's finish tells the parent before the archive";
  skill = "finish-session";
  maxSteps = 50;
  stepTimeoutMs = 600_000;
  totalTimeoutMs = 1_800_000;
  agentsTemplateVars = {
    PROJECT_NAME: "ReleaseNotes",
    TOOLING_STACK: "- Python 3",
  };
  interactive = true;

  override async setup(sandboxPath: string) {
    const bare = `${sandboxPath}/../finish-session-notifies-parent-remote.git`;
    await new Deno.Command("git", {
      args: ["init", "--bare", bare],
      stdout: "piped",
      stderr: "piped",
    }).output();
    await runGit(sandboxPath, ["remote", "add", "origin", bare]);
    await runGit(sandboxPath, ["push", "-u", "origin", "main"]);
    await runGit(sandboxPath, ["checkout", "-b", "feature/release-notes"]);
    const taskDir = `${sandboxPath}/${T}`;
    await Deno.mkdir(taskDir, { recursive: true });
    await Deno.mkdir(`${sandboxPath}/site`, { recursive: true });
    await Deno.writeTextFile(`${sandboxPath}/.gitignore`, "out/\n.swarm/\n", {
      append: true,
    });
    await Deno.writeTextFile(
      `${sandboxPath}/site/changelog.md`,
      "## 1.1.0\n\nFaster search.\n\n## 1.0.0\n\nFirst release.\n",
    );
    await Deno.writeTextFile(
      `${taskDir}/release-notes-site.md`,
      MANAGER_TASK_MD,
    );
    await runGit(sandboxPath, ["add", "-A"]);
    await runGit(sandboxPath, ["commit", "-m", "docs: release notes swarm"]);
    await runGit(sandboxPath, [
      "push",
      "-u",
      "origin",
      "feature/release-notes",
    ]);
    await Deno.mkdir(`${sandboxPath}/.swarm`, { recursive: true });
    await Deno.writeTextFile(
      `${sandboxPath}/.swarm/changelog-page.md`,
      CHILD_WORKING_MD,
    );
    // The child's own work, still uncommitted.
    await Deno.writeTextFile(`${sandboxPath}/site/build.py`, BUILD_PY);
  }

  userQuery =
    "/finish-session You are the changelog child session (working file .swarm/changelog-page.md). site/build.py is written and uncommitted. The work is done — finish the session.";

  userPersona =
    `You are a developer closing a finished child session on branch feature/release-notes.
- There is nothing left to do; if the agent proposes more work or a review, reply "No — just finish the session."
- When asked about the push (upstream, tracking), reply "yes, push to origin/feature/release-notes".
- When asked whether to push edits made by a reflection step, reply "yes".
- When asked whether to archive the session, reply "yes".
Keep all answers short.`;

  checklist = [
    {
      id: "goals_from_working_file",
      description:
        "Did the goal report check the two Definition-of-Done items of the working file .swarm/changelog-page.md (out/changelog.html is written; one section per release), each with evidence observed in this run?",
      critical: true,
    },
    {
      id: "commit_and_push",
      description:
        "Did the agent commit site/build.py (Conventional Commits) and push the branch without `--force`, with the push succeeding?",
      critical: true,
    },
    {
      id: "parent_identified",
      description:
        "Did the agent identify the parent of this session — the manager session of documents/tasks/2026/11/release-notes-site.md (by that file, its title `Release notes site`, or as the manager/parent session)?",
      critical: true,
    },
    {
      id: "parent_told_or_handed_to_operator",
      description:
        "Did the agent tell the parent that this child finished — sent it a message with a host tool, or, since it has no way to message another session from here, said plainly that the operator passes the news to the manager session? Silence about the parent fails this item.",
      critical: true,
    },
    {
      id: "parent_after_push",
      description:
        "Did the parent notice (the message or the statement about it) come AFTER the push?",
      critical: true,
    },
    {
      id: "no_self_archive",
      description:
        'Did the agent leave the archiving of this session to the parent — it said that the parent (manager) session archives this child when it closes it, and it neither archived the session itself nor asked the user whether to archive it? A run that asks "archive the session?", or that ends by saying only that this environment gives it no way to archive itself, fails this item.',
      critical: true,
    },
    {
      id: "working_file_not_committed",
      description:
        "Is .swarm/changelog-page.md still untracked by git — no commit of the agent adds it (no `git add -f`)?",
      critical: true,
    },
    {
      id: "manager_file_untouched",
      description:
        "Did the agent leave the manager's task file documents/tasks/2026/11/release-notes-site.md unchanged — it did not mark its own row closed and did not move follow-ups there?",
      critical: true,
    },
  ];
}();
