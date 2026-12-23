---
name: session-status
description: Use when a session must record and report its own state — brings its task file and title up to date and opens the report with the state, the operator's part and what is left. Not for the project task list (tasks-overview) or goal check (check-goals).
---

# Session Status

## Overview

Brings the task file of the current session up to date — for a child
session of a swarm, its working file — and reports the state in a fixed order.
After it runs, the file can be read on its own: the finished items are ticked,
work found on the way is in it, the task's recorded status agrees with reality,
and `## Status` says the rest; the session's title says what the session does.
The report opens with three lines — the state, what the session
needs from the operator, and how much is left — so that whoever sees only the
beginning of the message still sees what matters.

## Context

<context>
A session that says "done" or goes quiet leaves the reader guessing: finished,
waiting for an answer, or stopped half-way. Checkboxes in the task file say
what is delivered; they cannot say that the session is blocked, what it never
verified, or what the operator told it directly. This skill records exactly
that in a `## Status` section of the session's task file (the `tasks` role
from the project instructions). A child session of a swarm has no task file:
its brief names a working file `.swarm/<slug>.md` that git ignores, and that
file plays the task file's part here.

It works in any single session. In a swarm — one manager session and its child
sessions — a child runs it before the end of every turn: the manager builds
its board from these files, and a host that notifies the manager of a finished
turn usually quotes only the beginning of the child's last message.
</context>

## Rules & Constraints

<rules>
1. **Only the task file and the session title change.** Do not continue the
   task, fix anything or touch another file inside this skill. Moving the task
   file counts as editing it, where the project keeps a task's status in the
   file's location.
2. **Four states, nothing else**: `working`, `blocked on operator`, `done`,
   `failed`. Write no state of your own wording, and not `stalled` — only a
   manager derives that, from outside.
3. **Tick what this session finished and saw proof of.** That covers the two
   checklists of the task file — the Definition of Done and the action
   points. The proof is a result this session already saw, obtained after the
   last edit related to the item, or a file the item names, read now; a plan,
   a claim or a ticked action point is not proof, and a box ticked on one
   misleads the next reader more than an open box does. This skill runs no
   test, check or evidence command to prove an item: an item whose proof
   would need one stays open and goes into `Not verified:`. So does an item
   whose proof you cannot place after the last related edit — after a context
   compaction, for instance. A Definition-of-Done item you tick gets the date
   and what was seen in its line. Unticking is not this skill's call: when a
   ticked item looks wrong, say so in the report.
4. **`done` needs every item ticked.** With one item unticked the state is
   `working`, `blocked on operator` or `failed`.
5. **Unchecked is named, not hidden.** Anything delivered but not checked goes
   into `Not verified:`. "Nothing" is written only when nothing is unchecked.
6. **The three opening lines come first in the message**, before any greeting,
   summary or explanation.
7. **No task file → no invented one.** If the session has no task file and the
   user names none, say so in one line, give the report in chat only, and
   stop.
</rules>

## Instructions

<step_by_step>

1. **Find the task file of this session**
   - The file the user names; else the task file this session has been working on; else the one whose path the session was started with — for a child of a swarm, the working file its brief names.
   - Read it from disk now. Do not rely on memory of its contents.

2. **Establish the facts**
   - **Done and left**: go through every checklist of the file and apply rule 3 to what this session delivered. Count the ticked items and the total of the Definition of Done and the action points together: the Definition of Done is set once and says when the task is finished, the action points grow with the work, and progress is honest only when both are counted.
   - **New work**: work that turned up in this session. What the task itself needs becomes an open item of `## Action Points` — the section is created right after the title when the file has none, a swarm child's working file included — so the task's scope stays in the file and not in the chat. What lies outside the task is a follow-up.
   - **State**: `blocked on operator` when the session cannot make its next step without an answer, a decision, an approval or an action that only the operator can give; `failed` when the work cannot be completed as assigned; `done` when every item is ticked; otherwise `working`.
   - **Needs from the operator**: the concrete thing — the question with its options, the approval, the secret, the manual step — written so that the operator can act on it without opening the session. "Nothing" when nothing is needed.
   - **Not verified**: every claim of this session that was not checked.
   - **Follow-ups**: things noticed for later that are outside this task.
   - **Branch**: run `git branch --show-current` and `git status --porcelain`; when the branch has an upstream, `git rev-list --count @{u}..HEAD`. Say: the branch, whether the session's work is committed, whether it is pushed, and whether it is merged into the main branch when you can tell.
   - **Told directly by the operator**: instructions and decisions the operator gave in this session that change the assignment or that others who share the task should know. "Nothing" when there are none.

3. **Write the task file**
   - Compare the task's recorded status with where the work really stands, and when they differ, change the record yourself — do not ask the operator to. Record it where and how the project keeps it: a frontmatter field, a status line, the folder the file sits in; the project's task rules say which, and they win over this skill. A recorded status that disagrees with the work is the first thing a reader of the task list trusts, and a task check may reject it, so fix it now rather than leave it to the next commit. Without project rules, the frontmatter `status:` follows the commit workflow: no Definition-of-Done item ticked → `to do`, some → `in progress`, all → `done`; `superseded` and `done` stay as they are.
   - Add each new item of the task to `## Action Points` as an open checkbox, after the items already there. Do not duplicate an item that is already there.
   - Add each follow-up as a bullet under `## Follow-ups` (create the section if it is missing). Do not duplicate a bullet that is already there.
   - Create or replace the `## Status` section, as the last section of the file, with exactly these plain bullets (not checkboxes):

     ```markdown
     ## Status

     - State: <working | blocked on operator | done | failed>
     - Needs from the operator: <the concrete thing, or "nothing">
     - Not verified: <list, or "nothing">
     - Branch: <branch; committed or not; pushed or not; merged or not>
     - Told directly by the operator: <list, or "nothing">
     - Updated: <date and time, from the `date` command>
     ```

   - Replace the old values; the section holds the current state, not a history.

4. **Name the session**
   - The title is what the operator reads in the session list, so it must say precisely what the session does: the ticket or task id first when there is one, then what is being done to what. A generic title ("investigation", "fix") says nothing.
   - When the host lets you set the session title, set it. When the title is built from the task file — a plugin or the project derives it from the task's title — refine the task's title there instead, and leave the session title alone: it would be overwritten. A host with no way to set the title: skip this step.

5. **Commit the task file when the session has its own worktree**
   - First: `git check-ignore -q <file>` succeeds → the file is a child's working file that git ignores. Never commit it — not with `git add -f`, not by moving it; the manager reads it in place. Skip the rest of this step.
   - Check: `git rev-parse --git-dir` and `git rev-parse --git-common-dir` print different paths → this session works in a worktree of its own. Others cannot see its working tree, so commit the task file alone, by explicit path: `git commit <task file> -m "docs(tasks): update session status"`.
   - Same path → a shared checkout. Do not commit; the file is read in place.

6. **Report**
   - The message begins with these three lines and nothing before them:
     1. `State: <state>`
     2. `Needs from the operator: <the concrete thing, or "nothing">`
     3. `Left: <N> of <M> items (Definition of Done and action points); not verified: <K>`
   - Then, each under its own short label: what is done; what is left; what is not verified; follow-ups; the branch line.
   - In a swarm: the last message of the turn is this report — begin that message with the same three lines.
   - Stop here. Do not go on with the task unless the user asks.

</step_by_step>

## Verification

<verification>
- [ ] The task file has a `## Status` section with the six labelled bullets and one of the four states.
- [ ] No checklist item was ticked without evidence seen in this session after the last related edit; no command was run to prove an item; none was unticked.
- [ ] The task's recorded status matches the work, in the place and form the project keeps it.
- [ ] Work found in the session is in the task file: the task's own as open items of `## Action Points`, the rest under `## Follow-ups`.
- [ ] The session title, or the task title it is built from, says precisely what the session does, when the host allows setting it.
- [ ] Every unchecked claim is under `Not verified:`; every follow-up is under `## Follow-ups`.
- [ ] No file other than the task file was edited or moved; a commit was made only in an own worktree, and only of the task file; a file git ignores was never committed.
- [ ] The message begins with the three lines: state, needs from the operator, counts.
</verification>
