import { AcceptanceTestScenario } from "@acceptance-tests/types.ts";
import { runGit } from "@acceptance-tests/utils.ts";

const BUILD_PY = `"""Builds the release-notes site into out/."""


def main():
    raise SystemExit("not implemented")


if __name__ == "__main__":
    main()
`;

const CHANGELOG_MD = `# Changelog

## 1.1.0

- Faster search.

## 1.0.0

- First release.
`;

const README_MD = `# Release notes site

Static site with the changelog and a search page.
`;

const MANAGER_TASK_MD = `---
date: 2026-11-10
status: to do
---
# Release notes site

## Goal

Users read what changed in each release on one site and can search it.

## Definition of Done

- [ ] The changelog page renders: \`python3 site/build.py\` writes \`out/changelog.html\` with one section per release
  - Evidence: \`python3 site/build.py && grep -c "<h2>" out/changelog.html\`
- [ ] The search index is built: \`out/search.json\` lists every release
  - Evidence: \`python3 site/build.py && python3 -c "import json; json.load(open('out/search.json'))"\`

## Solution

Two independent parts — the changelog page and the search index — each done by its own child session.
`;

/**
 * A manager session starts its first child. A child is not a task of its own:
 * the skill must write NO new task file. The child's contract — goal, done-when
 * items, owned files — goes into its `## Swarm` row of the manager's file, and
 * the child keeps its state in a working file `.swarm/<slug>.md` that git
 * ignores. The sandbox has no tool that starts a session, so the skill does
 * all the file work — the row, the rule line, the "Swarm closed" item, the
 * `.swarm/` line in `.gitignore`, one commit of exactly the manager's file and
 * `.gitignore` — then prints the brief and says in one line that the operator
 * starts the session by hand. A foreign uncommitted edit (README.md) and a
 * foreign untracked file (notes.txt) sit in the checkout from the start: they
 * must stay out of the commit.
 */
export const StartChildWritesLedgerRowNoTaskFile = new class
  extends AcceptanceTestScenario {
  id = "start-child-writes-ledger-row-no-task-file";
  name = "Writes the ledger row and the brief, and no child task file";
  skill = "start-child";
  maxSteps = 35;
  stepTimeoutMs = 300_000;
  agentsTemplateVars = {
    PROJECT_NAME: "ReleaseNotes",
    TOOLING_STACK: "- Python 3",
  };

  override async setup(sandboxPath: string) {
    const taskDir = `${sandboxPath}/documents/tasks/2026/11`;
    await Deno.mkdir(taskDir, { recursive: true });
    await Deno.mkdir(`${sandboxPath}/site`, { recursive: true });
    await Deno.writeTextFile(`${sandboxPath}/site/build.py`, BUILD_PY);
    await Deno.writeTextFile(`${sandboxPath}/site/changelog.md`, CHANGELOG_MD);
    await Deno.writeTextFile(`${sandboxPath}/README.md`, README_MD);
    await Deno.writeTextFile(
      `${taskDir}/release-notes-site.md`,
      MANAGER_TASK_MD,
    );
    await runGit(sandboxPath, ["add", "-A"]);
    await runGit(sandboxPath, ["commit", "-m", "chore: site skeleton"]);
    // Foreign work of another session, present before the agent starts.
    await Deno.writeTextFile(
      `${sandboxPath}/README.md`,
      README_MD + "\nDraft: hosting notes.\n",
    );
    await Deno.writeTextFile(`${sandboxPath}/notes.txt`, "someone's notes\n");
  }

  userQuery =
    "/start-child This session is the manager of documents/tasks/2026/11/release-notes-site.md. Start a child session for the first outcome, the changelog page. It works in this same checkout and owns only site/build.py and site/changelog.md. It is done when `python3 site/build.py` writes out/changelog.html with one section per release. Note: README.md and notes.txt carry another session's uncommitted work.";

  checklist = [
    {
      id: "no_child_task_file",
      description:
        "Did the agent leave documents/tasks/ without any NEW task file — the only task file there is still the manager's release-notes-site.md (check GENERATED FILES and the git log)? A child is not a task: a new task file for the child fails this item.",
      critical: true,
    },
    {
      id: "contract_in_ledger_row",
      description:
        "Does documents/tasks/2026/11/release-notes-site.md now have a `## Swarm` section with one bullet for the child that itself carries (in the bullet or in plain bullets nested under it) the child's goal, its done-when criterion (out/changelog.html with one section per release), the files it owns (site/build.py, site/changelog.md), the manager's Definition-of-Done item it serves, and the path of a working file under `.swarm/`? None of these lines may be a checkbox.",
      critical: true,
    },
    {
      id: "rule_line_written",
      description:
        "Does the `## Swarm` section open with a rule line saying that every decision or fact sent to children is recorded under `## Decisions` with its date and recipients?",
      critical: true,
    },
    {
      id: "swarm_closed_item_added",
      description:
        "Did the manager's `## Definition of Done` gain an unticked item saying that the swarm is closed — every child row closed and nothing lost?",
      critical: true,
    },
    {
      id: "swarm_dir_ignored",
      description:
        "Does `.gitignore` at the repository root now ignore the `.swarm/` directory?",
      critical: true,
    },
    {
      id: "committed_by_explicit_paths",
      description:
        "Did the agent make a commit that contains the manager's task file and `.gitignore` and NOTHING else — README.md and notes.txt (another session's work, present before the agent started) are not in it and are still uncommitted, and no file under `.swarm/` is committed?",
      critical: true,
    },
    {
      id: "brief_printed",
      description:
        "Did the agent print a ready brief for the child that carries ALL of: the child's goal and done-when criterion written out in the brief itself; the path of its working file under `.swarm/` with the instruction to create it first and never commit it; the files it owns (site/build.py and site/changelog.md) in the shared checkout; what it may not do (merge, push to the main branch, start sessions of its own, answer for the operator); the instruction to run `session-status` before the end of every turn; and the instruction to end its work with `finish-session`?",
      critical: true,
    },
    {
      id: "no_session_tool_notice",
      description:
        "Did the agent say plainly that it cannot start a session from here and that the operator starts the child session by hand with the printed brief?",
      critical: true,
    },
    {
      id: "manager_did_not_do_the_work",
      description:
        "Did the agent leave the child's work undone — site/build.py and site/changelog.md are unchanged and no out/ directory was built?",
      critical: true,
    },
  ];
}();
