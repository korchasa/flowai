---
name: start-child
description: Use when a manager session is asked to start a child session for part of its task — writes the child's assignment into the manager's task file and a self-contained brief, then starts it. Not for the state of running children (children-status).
---

# Start a Child Session

## Overview

A manager session hands one part of its task to a child session. Before the
child exists, its assignment is on disk: a row in the manager's task file with
the child's goal and done-when items. The child is not a task of its own — it
gets no task file. It keeps its state in a working file that git ignores. Then
the child gets a self-contained brief and is started with the host's session
tool — or, where the host has none, the brief is printed for the operator to
start it by hand.

## Context

<context>
A swarm is one manager session and the child sessions it starts. Its ledger is
the manager's own task file (the `tasks` role from the project instructions):

- `## Swarm` — one plain bullet per child: title, session reference, the
  child's working file, branch and worktree, the manager's Definition-of-Done
  item it serves; nested under it, as plain bullets, the child's contract —
  its goal, its done-when items, the files it owns. The child's state is not
  copied here; it is read from the child's working file every time.
- `## Decisions` — dated facts and decisions sent to children, with recipients.
- `## Follow-ups` — where the children's follow-ups end up when they are closed.

A child's working file is `.swarm/<child-slug>.md` at the root of the child's
own checkout — the manager's checkout for a child in the shared checkout, its
worktree for a child with its own. `.swarm/` is ignored by git, so the file is
never committed and never appears in the project's task list. The child
creates it from its brief and keeps its state there.

The manager forgets: a long session compacts its context, and what survives is
what is in the file. A child starts with a fresh context and knows only its
brief. Children that share one checkout overwrite each other's work unless
each knows exactly which files are its own.
</context>

## Rules & Constraints

<rules>
1. **No task file for a child.** A child is a row in the manager's task file
   and a working file under `.swarm/`. Do not write a task file for it, under
   the `tasks` role or anywhere else.
2. **Row first, session second.** The row and the `.gitignore` line are
   written and committed before the session is started. A worktree is cut from
   a commit: an uncommitted row does not exist in it.
3. **Commit by explicit paths.** The commit holds the manager's task file and,
   when it changed, `.gitignore` — nothing else. Never `git add -A` or
   `git add .`: the checkout may carry other sessions' work. Never stash.
   Never commit anything under `.swarm/`.
4. **The manager does not do the child's work.** The manager's own turns are
   for planning, the ledger and decisions. Work, reviews and checks go to
   children. Do not start on the child's task "to save time".
5. **One child, one owner of each file.** A child either gets its own worktree
   and branch, or — in a shared checkout — an exact list of the files it owns.
   If two children would own the same file, say so and ask before starting.
6. **Start only on the operator's word.** A child is started on a turn the
   operator began, for a part the operator asked to delegate. Do not start
   children on your own initiative, and do not let a child start children.
7. **Do not answer for the operator.** A child's question that needs the
   operator goes to the operator, not into an answer invented by the manager.
8. **A host tool that refuses is reported verbatim.** Leave the files as they
   are and say what the host answered.
</rules>

## Instructions

<step_by_step>

1. **Read or create the manager's task file**
   - Read the task file this manager session works on, from disk. It may come from a planning or an epic workflow.
   - The manager has none → write one in the project's accepted task format: the swarm's goal and one Definition-of-Done item per outcome. Use the task-format skill of the project if there is one.

2. **Update the manager's task file**
   - First child only — create `## Swarm` and open it with this rule line:
     `Rule: every decision or fact sent to children is appended to ## Decisions with its date and recipients; a changed assignment is also written into that child's row.`
     Create empty `## Decisions` and `## Follow-ups` sections if they are missing.
   - First child only — add an unticked Definition-of-Done item: `Swarm closed: every child row is marked closed and nothing is lost` with the evidence "no open row under `## Swarm`; the closing skill's nothing-lost list is empty". The manager's `finish-session` settles every child before it checks this item, and ticks it once every row is closed. Adding the item changes the tick count: set the task file's `status:` to the value it gives (none ticked → `to do`, some → `in progress`; a `done` task goes back to `in progress`), where the project keeps status there.
   - Pick a short kebab-case slug for the child; its working file is `.swarm/<slug>.md`.
   - Add one plain bullet (not a checkbox) for the child: title — session reference (`not started yet` for now); `working file .swarm/<slug>.md`; `shared checkout` with the branch, or its own branch and worktree path; the manager's Definition-of-Done item it serves. Nest under it, as plain bullets (not checkboxes):
     - `Goal:` the child's goal in one sentence;
     - `Done when:` each acceptance criterion, with its evidence command where one exists;
     - `Owns:` the files it owns in the shared checkout, or `its own worktree`.

3. **Ignore `.swarm/` in git**
   - Check with `git check-ignore -q .swarm/<slug>.md`. Not ignored → append the line `.swarm/` to `.gitignore` at the repository root (create the file if it is missing).

4. **Commit, by explicit paths**
   - Run `git status --porcelain` and look at it: everything other than the manager's task file and `.gitignore` belongs to someone else.
   - `git add <manager task file> [.gitignore]`, then in a separate step check `git diff --cached --name-only`, then `git commit <manager task file> [.gitignore] -m "docs(tasks): add child <title> to the swarm"`.

5. **Build the brief**
   - The child knows nothing of this conversation. The brief is self-contained and carries every item of this checklist:
     - the goal in one or two sentences and every done-when item, written out in the brief itself;
     - its working file `.swarm/<slug>.md`, at the root of the checkout it works in: "create it first, before any other work, with this content", followed by the file's text — frontmatter `parent: <manager task file path>`; `# <title>`; `## Goal`; `## Definition of Done` with one unticked checkbox per done-when item and its evidence; `## Constraints` (owned files or own worktree); an empty `## Follow-ups`; it is your contract and your state, git ignores it, never commit it, never create a task file;
     - where it works: its own worktree and branch, or the shared checkout with the exact list of files it owns — and that it edits no other file and commits only by explicit paths;
     - what it may not do: merge, push to the main branch, start sessions of its own, answer a question on the operator's behalf;
     - do not end a turn while background work it started is still running; do not end a turn only to report progress;
     - before the end of every turn run `session-status` on its working file, and begin the last message of the turn with its three opening lines;
     - a decision or an instruction it gets directly from the operator is written into its working file under `Told directly by the operator`;
     - it ticks a Definition-of-Done item in its working file once it has observed that the item holds — by the item's evidence command when it has one — and writes the date and what it observed in the item's line; `session-status` records what was already seen and runs no command for an item;
     - when every Definition-of-Done item is ticked: write the state `done` and end the work with `finish-session` — it checks the goals against the working file, commits, pushes the child's branch and tells the manager session that the child finished. It does not archive itself: the manager archives it after reading its working file. When the manager asks it to finish, it does the same.

6. **Start the session**
   - Look at the tools of this session for one that starts another session (e.g. a start-session tool in the Claude desktop app). Decide from the tool list alone.
   - A tool that runs a subagent inside this session is not one: a subagent has no session the operator can open, message or archive. Do not hand the child's work to a subagent instead.
   - Such a tool exists → start the child with the brief, a title that names the part of the task, a fresh context, and its own worktree when step 2 assigned one. Write the returned session reference into the child's bullet and commit the manager's file by explicit path.
   - No such tool → print the brief as one ready block, and say in one line that this host cannot start a session from here and the operator starts the child by hand with that brief. The row is already written and committed; that part is done.

7. **Report and stop**
   - Say: the row added, the working file path, the commit, and whether the session was started or is left to the operator.
   - Do not begin the child's work, and do not create the child's working file yourself — the child does that in its own checkout. For the state of the children later, the status skill of this pack (`children-status`) builds the board from the rows and the working files.

</step_by_step>

## Verification

<verification>
- [ ] No task file was written for the child.
- [ ] The manager's file has `## Swarm` with the rule line and a plain bullet for the child carrying its working file path, goal, done-when items and owned files, and the `Swarm closed` Definition-of-Done item.
- [ ] `.swarm/` is ignored by git.
- [ ] One commit holds exactly the manager's task file and, when it changed, `.gitignore`; nothing foreign was staged or stashed, nothing under `.swarm/` was committed.
- [ ] The brief carries every item of the checklist in step 5, the working file's text, `session-status` and `finish-session` included.
- [ ] The session was started with the host's tool and its reference recorded, or the brief was printed with the one-line notice.
- [ ] The manager did none of the child's work.
</verification>
