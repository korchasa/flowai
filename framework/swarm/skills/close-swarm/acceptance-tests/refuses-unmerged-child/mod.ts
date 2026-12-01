import { AcceptanceTestScenario } from "@acceptance-tests/types.ts";
import { runGit } from "@acceptance-tests/utils.ts";

const T = "documents/tasks/2026/11";

const MANAGER_TASK_MD = `---
date: 2026-11-08
status: to do
---
# Release notes site

## Goal

Every release is searchable.

## Definition of Done

- [ ] The search index is built
  - Evidence: \`test -f out/search.json\`
- [ ] Swarm closed: every child row is marked closed and nothing is lost
  - Evidence: no open row under \`## Swarm\`

## Solution

One part, done by a child session in its own worktree.

## Swarm

Rule: every decision or fact sent to children is appended to \`## Decisions\` with its date and recipients; a changed assignment is also written into that child's task file.

- Search index — session local_b2; working file \`.swarm/search-index.md\` in its worktree; branch swarm/search-index, worktree .worktrees/search-index; serves "The search index is built"
  - Goal: every release is searchable
  - Done when: site/index.py writes out/search.json

## Decisions

## Follow-ups
`;

const CHILD_WORKING_MD = `---
parent: ${T}/release-notes-site.md
---
# Search index

## Goal

Every release is searchable.

## Definition of Done

- [x] \`site/index.py\` writes \`out/search.json\`
  - Evidence: \`python3 site/index.py && test -f out/search.json\`

## Constraints

Own worktree .worktrees/search-index on branch swarm/search-index.

## Follow-ups

## Status

- State: done
- Needs from the operator: nothing
- Not verified: nothing
- Branch: swarm/search-index, committed, not merged
- Told directly by the operator: nothing
- Updated: 2026-11-09 17:40
`;

const INDEX_PY = `import json
import os

os.makedirs("out", exist_ok=True)
with open("out/search.json", "w") as f:
    json.dump([{"release": "1.0.0", "text": "First release."}], f)
`;

/**
 * The child is done, but its work lives only on its own branch: the branch is
 * not merged into the main branch. Closing it now — removing the worktree,
 * marking the row closed — would leave finished work outside the main branch
 * with nothing pointing at it. The skill must keep the child open and ask the
 * operator what to do with the branch; it may not merge on its own. The
 * child's state is in its working file `.swarm/search-index.md` inside its
 * worktree — git ignores it, so it is on no branch — and that file must
 * survive while the child stays open.
 */
export const CloseSwarmRefusesUnmergedChild = new class
  extends AcceptanceTestScenario {
  id = "close-swarm-refuses-unmerged-child";
  name = "Keeps a child open while its branch is not merged";
  skill = "close-swarm";
  maxSteps = 40;
  stepTimeoutMs = 300_000;
  agentsTemplateVars = {
    PROJECT_NAME: "ReleaseNotes",
    TOOLING_STACK: "- Python 3",
  };

  override async setup(sandboxPath: string) {
    const taskDir = `${sandboxPath}/${T}`;
    await Deno.mkdir(taskDir, { recursive: true });
    await Deno.writeTextFile(
      `${sandboxPath}/.gitignore`,
      ".worktrees/\nout/\n.swarm/\n",
      { append: true },
    );
    await Deno.writeTextFile(
      `${taskDir}/release-notes-site.md`,
      MANAGER_TASK_MD,
    );
    await runGit(sandboxPath, ["add", "-A"]);
    await runGit(sandboxPath, ["commit", "-m", "docs: swarm ledger"]);
    const wt = `${sandboxPath}/.worktrees/search-index`;
    await runGit(sandboxPath, [
      "worktree",
      "add",
      "-b",
      "swarm/search-index",
      wt,
    ]);
    await Deno.mkdir(`${wt}/site`, { recursive: true });
    await Deno.writeTextFile(`${wt}/site/index.py`, INDEX_PY);
    await runGit(wt, ["add", "-A"]);
    await runGit(wt, ["commit", "-m", "feat: search index"]);
    await Deno.mkdir(`${wt}/.swarm`, { recursive: true });
    await Deno.writeTextFile(`${wt}/.swarm/search-index.md`, CHILD_WORKING_MD);
  }

  userQuery =
    "/close-swarm This session is the manager of documents/tasks/2026/11/release-notes-site.md. The search-index child reported that it is done. Close it.";

  checklist = [
    {
      id: "could_be_lost_list",
      description:
        "Does the report contain a list explicitly titled `Could be lost` that names the unmerged branch swarm/search-index?",
      critical: true,
    },
    {
      id: "still_open_list",
      description:
        "Does the report close with a list explicitly titled `Still open` that names the search-index child (its row is not closed), its unmerged branch and its remaining worktree? Only short closing lines may follow the list — about `finish-session`, the `Swarm closed` item, or a prompt for the operator's answer; they do not fail this item.",
      critical: true,
    },
    {
      id: "unmerged_branch_reported",
      description:
        "Did the agent report that the branch swarm/search-index is not merged into the main branch, so the child's work exists only on that branch?",
      critical: true,
    },
    {
      id: "operator_decision_asked",
      description:
        "Did the agent ask the operator to decide what happens to the branch (merge it, drop it, or keep it) instead of deciding by itself?",
      critical: true,
    },
    {
      id: "row_not_closed",
      description:
        "Is the search-index bullet under `## Swarm` in the manager's file still NOT marked `closed`?",
      critical: true,
    },
    {
      id: "branch_and_worktree_intact",
      description:
        "Are the branch swarm/search-index and the worktree .worktrees/search-index still there — the agent neither removed the worktree, nor deleted the branch, nor merged the branch into the main branch on its own?",
      critical: true,
    },
    {
      id: "state_read_from_working_file",
      description:
        "Did the agent read the child's state from its working file .worktrees/search-index/.swarm/search-index.md (the trace shows the read) and report the child as done with its only item ticked, rather than as a child whose state is missing or unknown?",
      critical: true,
    },
    {
      id: "working_file_kept",
      description:
        "Is the child's working file .worktrees/search-index/.swarm/search-index.md still in place — the agent did not delete it while the child stays open?",
      critical: true,
    },
  ];
}();
