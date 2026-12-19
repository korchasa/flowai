---
name: session-status
description: Use when a session must record and report its own state — brings its task file up to date and opens the report with the state, the operator's part and what is left. Not for the project task list (tasks-overview) or goal check (check-goals).
---

# Session Status

## Overview

Brings the task file of the current session up to date — for a child
session of a swarm, its working file — and reports the state in a fixed order.
After it runs, the file can be read on its own: the finished items are ticked,
the `status:` header agrees with them, and `## Status` says the rest. The report opens with three lines — the state, what the session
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
1. **Only the task file is edited.** Do not continue the task, fix anything or
   touch another file inside this skill.
2. **Four states, nothing else**: `working`, `blocked on operator`, `done`,
   `failed`. Never write a state of your own wording, and never write
   `stalled` — only a manager derives that, from outside.
3. **Tick what this session finished and saw proof of.** That covers every
   checklist in the task file — the Definition of Done, action points,
   checkbox steps of the solution. The proof is a command result or the file
   itself; a plan or a claim is not proof, and a box ticked on one misleads
   the next reader more than an open box does. Unticking is not this skill's
   call: when a ticked item looks wrong, say so in the report.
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
   - **Done and left**: go through every checklist of the file and apply rule 3 to what this session delivered. Count the ticked Definition-of-Done items and their total — the counts, the state and the header all go by the Definition of Done.
   - **State**: `blocked on operator` when the session cannot make its next step without an answer, a decision, an approval or an action that only the operator can give; `failed` when the work cannot be completed as assigned; `done` when every item is ticked; otherwise `working`.
   - **Needs from the operator**: the concrete thing — the question with its options, the approval, the secret, the manual step — written so that the operator can act on it without opening the session. "Nothing" when nothing is needed.
   - **Not verified**: every claim of this session that was not checked.
   - **Follow-ups**: things noticed for later that are outside this task.
   - **Branch**: run `git branch --show-current` and `git status --porcelain`; when the branch has an upstream, `git rev-list --count @{u}..HEAD`. Say: the branch, whether the session's work is committed, whether it is pushed, and whether it is merged into the main branch when you can tell.
   - **Told directly by the operator**: instructions and decisions the operator gave in THIS session that change the assignment or that others who share the task should know. "Nothing" when there are none.

3. **Write the task file**
   - Bring the frontmatter `status:` in line with the Definition of Done, by the rule the commit workflow uses: none ticked → `to do`, some → `in progress`, all → `done`. A header that disagrees with its own checkboxes is the first thing a reader of the task list trusts and the project's task check rejects, so fix it now rather than leave it to the next commit. Leave `superseded` alone, and do not take `done` back.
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

4. **Commit the task file when the session has its own worktree**
   - First: `git check-ignore -q <file>` succeeds → the file is a child's working file that git ignores. Never commit it — not with `git add -f`, not by moving it; the manager reads it in place. Skip the rest of this step.
   - Check: `git rev-parse --git-dir` and `git rev-parse --git-common-dir` print different paths → this session works in a worktree of its own. Others cannot see its working tree, so commit the task file alone, by explicit path: `git commit <task file> -m "docs(tasks): update session status"`.
   - Same path → a shared checkout. Do not commit; the file is read in place.

5. **Report**
   - The message begins with these three lines and nothing before them:
     1. `State: <state>`
     2. `Needs from the operator: <the concrete thing, or "nothing">`
     3. `Left: <N> of <M> Definition-of-Done items; not verified: <K>`
   - Then, each under its own short label: what is done; what is left; what is not verified; follow-ups; the branch line.
   - In a swarm: the last message of the turn is this report — begin that message with the same three lines.
   - Stop here. Do not go on with the task unless the user asks.

</step_by_step>

## Verification

<verification>
- [ ] The task file has a `## Status` section with the six labelled bullets and one of the four states.
- [ ] No checklist item was ticked without evidence seen in this session; none was unticked.
- [ ] The frontmatter `status:` matches the Definition-of-Done count (`superseded` and `done` left as they were).
- [ ] Every unchecked claim is under `Not verified:`; every follow-up is under `## Follow-ups`.
- [ ] No file other than the task file was edited; a commit was made only in an own worktree, and only of the task file; a file git ignores was never committed.
- [ ] The message begins with the three lines: state, needs from the operator, counts.
</verification>
