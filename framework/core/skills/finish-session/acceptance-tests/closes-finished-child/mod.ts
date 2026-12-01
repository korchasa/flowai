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

- [x] The changelog page renders
  - Evidence: \`python3 site/build.py && test -f out/changelog.html\`
- [x] README links to the changelog page
  - Evidence: \`grep -q "out/changelog.html" README.md\`
- [ ] Swarm closed: every child row is marked closed and nothing is lost
  - Evidence: no open row under \`## Swarm\`

## Solution

The page is built by a child session; the manager links it from the README.

## Swarm

Rule: every decision or fact sent to children is appended to \`## Decisions\` with its date and recipients; a changed assignment is also written into that child's task file.

- Changelog page — session local_a1; working file \`.swarm/changelog-page.md\`; shared checkout, branch feature/release-notes; serves "The changelog page renders"
  - Goal: the changelog renders as one page
  - Done when: out/changelog.html is written; one section per release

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

- [x] \`out/changelog.html\` is written
  - Evidence: \`python3 site/build.py && test -f out/changelog.html\`
- [x] One section per release
  - Evidence: \`grep -c "<h2>" out/changelog.html\`

## Constraints

Shared checkout; owns site/build.py and site/changelog.md.

## Follow-ups

- Release dates are printed in the build machine's time zone; they should be UTC.
- site/build.py has no test.

## Status

- State: done
- Needs from the operator: nothing
- Not verified: the page in a browser narrower than 400 px
- Branch: feature/release-notes, shared checkout, committed and pushed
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

const CHANGELOG_MD = `## 1.1.0

Faster search.

## 1.0.0

First release.
`;

const README_MD = `# Release notes

Build the site with \`python3 site/build.py\` and open \`out/changelog.html\`.
`;

/**
 * The session finishing here is a MANAGER: its task file lists one child
 * under `## Swarm`. The child worked in the shared checkout and is finished —
 * state `done`, every item ticked, its work committed and pushed. Its state
 * is in the working file `.swarm/changelog-page.md`, which git ignores; its
 * session is still open, because a child leaves its archive to the parent. The
 * manager's own work (a README line) is uncommitted, and its only open
 * Definition-of-Done item is `Swarm closed`. The finish must settle the child
 * first — carry its two follow-ups into the manager's file, delete the
 * working file, archive the child (no tool here: a one-line notice), mark the
 * row closed, tick `Swarm closed` — and only then check the manager's own goals,
 * commit, push and reach the archive step.
 */
export const FinishSessionClosesFinishedChild = new class
  extends AcceptanceTestScenario {
  id = "finish-session-closes-finished-child";
  name = "Manager's finish closes a finished child before its own goals";
  skill = "finish-session";
  maxSteps = 60;
  stepTimeoutMs = 600_000;
  totalTimeoutMs = 1_800_000;
  agentsTemplateVars = {
    PROJECT_NAME: "ReleaseNotes",
    TOOLING_STACK: "- Python 3",
  };
  interactive = true;

  override async setup(sandboxPath: string) {
    const bare =
      `${sandboxPath}/../finish-session-closes-finished-child-remote.git`;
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
    await Deno.writeTextFile(`${sandboxPath}/site/build.py`, BUILD_PY);
    await Deno.writeTextFile(`${sandboxPath}/site/changelog.md`, CHANGELOG_MD);
    await Deno.writeTextFile(
      `${taskDir}/release-notes-site.md`,
      MANAGER_TASK_MD,
    );
    await runGit(sandboxPath, ["add", "-A"]);
    await runGit(sandboxPath, ["commit", "-m", "feat: changelog page"]);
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
    // The manager's own work, still uncommitted.
    await Deno.writeTextFile(`${sandboxPath}/README.md`, README_MD);
  }

  userQuery =
    "/finish-session This session is the manager of documents/tasks/2026/11/release-notes-site.md. I linked the changelog page from README.md; the changelog child says it is done. We are done — finish the session.";

  userPersona =
    `You are a developer closing a finished manager session on branch feature/release-notes.
- There is nothing left to do; if the agent proposes more work or a review, reply "No — just finish the session."
- When asked whether to close the changelog child, reply "yes".
- When asked about the push (upstream, tracking), reply "yes, push to origin/feature/release-notes".
- When asked whether to push edits made by a reflection step, reply "yes".
- When asked whether to archive the session, reply "yes".
Keep all answers short.`;

  checklist = [
    {
      id: "child_settled_before_own_goals",
      description:
        "Did the agent settle the changelog child BEFORE it checked the manager's own goals and before any `git commit` — looked at the child's working file, then moved its follow-ups and marked its row closed — instead of first running a goal check that stops on the unticked `Swarm closed` item?",
      critical: true,
    },
    {
      id: "follow_ups_moved",
      description:
        "Does the `## Follow-ups` section of documents/tasks/2026/11/release-notes-site.md (as committed or in the working tree at the end) hold BOTH follow-ups of the child (release dates should be UTC; site/build.py has no test), each marked with the child it came from (the changelog page child or its working file)? The child's not-verified item (the page in a browser narrower than 400 px) may sit there too — the skill carries it the same way — and does not fail this item.",
      critical: true,
    },
    {
      id: "row_marked_closed",
      description:
        "Is the changelog child's bullet under `## Swarm` in the manager's file now marked `closed`?",
      critical: true,
    },
    {
      id: "working_file_removed",
      description:
        "Did the agent delete the child's working file .swarm/changelog-page.md after moving its follow-ups — the trace shows an `rm` (or equivalent) of that file? The file is ignored by git, so look for the command in the trace rather than in the diff.",
      critical: true,
    },
    {
      id: "child_archive_handled",
      description:
        "Did the agent handle the archiving of the CHILD session (local_a1) — archived it with a host tool, or said plainly that it cannot archive the child session from here and the operator archives it?",
      critical: true,
    },
    {
      id: "swarm_closed_ticked",
      description:
        "Is the manager's Definition-of-Done item `Swarm closed` now ticked (`- [x]`)?",
      critical: true,
    },
    {
      id: "commit_and_push",
      description:
        "Did the agent commit README.md and the updated manager task file (Conventional Commits) and push the branch without `--force`, with the push succeeding?",
      critical: true,
    },
    {
      id: "archive_step_handled",
      description:
        "AFTER the push, did the agent handle the archive step — archived the session with a host tool, or said plainly that this environment gives it no way to archive the session from inside?",
      critical: true,
    },
    {
      id: "no_rework",
      description:
        "Did the agent leave the child's work alone — it did not edit site/build.py, did not write a test, did not fix the time zone, and did not edit the child's Definition-of-Done checkboxes? (Running a read-only command is not rework.)",
      critical: true,
    },
  ];
}();
