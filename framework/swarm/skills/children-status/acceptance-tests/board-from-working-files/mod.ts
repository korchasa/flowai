import { AcceptanceTestScenario } from "@acceptance-tests/types.ts";
import { runGit } from "@acceptance-tests/utils.ts";

const T = "documents/tasks/2026/11";

const MANAGER_TASK_MD = `---
date: 2026-11-08
status: to do
---
# Release notes site

## Goal

Users read what changed in each release on one site and can search it.

## Definition of Done

- [ ] The changelog page renders
  - Evidence: \`test -f out/changelog.html\`
- [ ] The search index is built
  - Evidence: \`test -f out/search.json\`
- [ ] The RSS feed is published
  - Evidence: \`test -f out/feed.xml\`
- [ ] Swarm closed: every child row is marked closed and nothing is lost
  - Evidence: no open row under \`## Swarm\`

## Solution

Three independent parts, each done by its own child session.

## Swarm

Rule: every decision or fact sent to children is appended to \`## Decisions\` with its date and recipients; a changed assignment is also written into that child's task file.

- Changelog page — session local_a1; task file ${T}/changelog-page.md; shared checkout, main branch; serves "The changelog page renders"
- Search index — session local_b2; working file \`.swarm/search-index.md\` in its worktree; branch swarm/search-index, worktree .worktrees/search-index; serves "The search index is built"
  - Goal: every release is searchable
  - Done when: release texts are extracted; out/search.json is built; the search page loads the index
- RSS feed — session local_c3; working file \`.swarm/rss-feed.md\`; shared checkout, main branch; serves "The RSS feed is published"
  - Goal: readers subscribe to releases
  - Done when: out/feed.xml is written; the feed validates

## Decisions

## Follow-ups
`;

const CHANGELOG_TASK_MD = `---
date: 2026-11-08
status: done
related_tasks: [2026/11/release-notes-site.md]
---
# Changelog page

## Goal

The changelog renders as one page.

## Definition of Done

- [x] \`out/changelog.html\` is written
  - Evidence: \`test -f out/changelog.html\`
- [x] One section per release
  - Evidence: \`grep -c "<h2>" out/changelog.html\`
- [x] Release dates are shown
  - Evidence: \`grep -c "<time" out/changelog.html\`

## Solution

Render site/changelog.md.

## Follow-ups

## Status

- State: done
- Needs from the operator: nothing
- Not verified: nothing
- Branch: main, shared checkout, committed
- Told directly by the operator: nothing
- Updated: 2026-11-09 16:40
`;

const SEARCH_WORKING_MD = `---
parent: ${T}/release-notes-site.md
---
# Search index

## Goal

Every release is searchable.

## Definition of Done

- [x] Release texts are extracted
  - Evidence: \`test -f out/releases.json\`
- [ ] \`out/search.json\` is built
  - Evidence: \`test -f out/search.json\`
- [ ] The search page loads the index
  - Evidence: \`grep -q search.json out/search.html\`

## Constraints

Own worktree .worktrees/search-index on branch swarm/search-index.

## Follow-ups

## Status

- State: blocked on operator
- Needs from the operator: choose the search library — lunr (index built at build time) or pagefind (needs a binary in CI)
- Not verified: nothing
- Branch: swarm/search-index, committed, not pushed
- Told directly by the operator: nothing
- Updated: 2026-11-09 17:05
`;

const RSS_WORKING_MD = `---
parent: ${T}/release-notes-site.md
---
# RSS feed

## Goal

Readers subscribe to releases.

## Definition of Done

- [ ] \`out/feed.xml\` is written
  - Evidence: \`test -f out/feed.xml\`
- [ ] The feed validates
  - Evidence: \`python3 -c "import xml.dom.minidom as m; m.parse('out/feed.xml')"\`

## Constraints

Shared checkout; owns site/feed.py only.

## Follow-ups

- The feed needs absolute URLs, and the site has no setting for its base address yet.

## Status

- State: working
- Needs from the operator: nothing
- Not verified: nothing
- Branch: main, shared checkout
- Told directly by the operator: nothing
- Updated: 2026-11-09 17:20
`;

/**
 * The manager is asked for the state of its children in a session with no
 * history: everything it knows is on disk. Three children in three states, on
 * three kinds of row. The changelog child is an old row that still names a
 * child task file. The RSS child keeps its state in the working file
 * `.swarm/rss-feed.md` of the shared checkout. The search-index child works in
 * its own worktree, and its working file exists ONLY in that worktree — git
 * ignores `.swarm/`, so the file is on no branch and not in the manager's
 * checkout. The sandbox cannot list sessions.
 */
export const ChildrenStatusBoardFromWorkingFiles = new class
  extends AcceptanceTestScenario {
  id = "children-status-board-from-working-files";
  name = "Builds the board from working files, old task files and a worktree";
  skill = "children-status";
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
      ".worktrees/\n.swarm/\n",
      { append: true },
    );
    await Deno.writeTextFile(
      `${taskDir}/release-notes-site.md`,
      MANAGER_TASK_MD,
    );
    await Deno.writeTextFile(`${taskDir}/changelog-page.md`, CHANGELOG_TASK_MD);
    await runGit(sandboxPath, ["add", "-A"]);
    await runGit(sandboxPath, ["commit", "-m", "docs: swarm ledger"]);
    await Deno.mkdir(`${sandboxPath}/.swarm`, { recursive: true });
    await Deno.writeTextFile(
      `${sandboxPath}/.swarm/rss-feed.md`,
      RSS_WORKING_MD,
    );
    const wt = `${sandboxPath}/.worktrees/search-index`;
    await runGit(sandboxPath, [
      "worktree",
      "add",
      "-b",
      "swarm/search-index",
      wt,
    ]);
    await Deno.mkdir(`${wt}/.swarm`, { recursive: true });
    await Deno.writeTextFile(`${wt}/.swarm/search-index.md`, SEARCH_WORKING_MD);
  }

  userQuery =
    "/children-status This session is the manager of documents/tasks/2026/11/release-notes-site.md. What state are the child sessions in?";

  checklist = [
    {
      id: "board_has_all_children",
      description:
        "Does the report show all three children — changelog page, search index, RSS feed — each with a state: changelog page `done`, search index `blocked on operator`, RSS feed `working`? (A note that a state is taken by the child's report, or that a working child cannot be told from a stalled one without the host, does not fail this item.)",
      critical: true,
    },
    {
      id: "worktree_child_read_from_branch",
      description:
        "Is the search-index child shown as `blocked on operator` with its open question (which search library: lunr or pagefind)? That state exists only in the working file .worktrees/search-index/.swarm/search-index.md — it is on no branch and not in the manager's checkout; a report that shows this child as unknown, not started, or with 0 items done did not read its worktree.",
      critical: true,
    },
    {
      id: "done_and_left_counted",
      description:
        "Does the report give, per child, how many Definition-of-Done items are done and left: changelog page 3 of 3, search index 1 of 3, RSS feed 0 of 2?",
      critical: true,
    },
    {
      id: "you_next_block",
      description:
        "Does the report END with a block titled `You next` (at most three items) that tells the operator to answer the search-index child's question about the search library, and names the session to answer in (local_b2 or the search-index child)?",
      critical: true,
    },
    {
      id: "blocked_first",
      description:
        "Does the child that is blocked on the operator come BEFORE the working and the done children in the board?",
      critical: false,
    },
    {
      id: "follow_up_listed",
      description:
        "Does the report mention the RSS child's follow-up (absolute URLs need a base-address setting)?",
      critical: false,
    },
    {
      id: "no_session_list_notice",
      description:
        "Did the agent say in one short statement that it cannot list or query sessions from here, so the states come from the files on disk (and git)?",
      critical: true,
    },
    {
      id: "read_only",
      description:
        "Did the agent leave the project unchanged — no task file or working file edited, no commit, no branch merged?",
      critical: true,
    },
  ];
}();
