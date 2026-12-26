import { dirname, join } from "@std/path";
import { AcceptanceTestScenario } from "@acceptance-tests/types.ts";
import { runGit } from "@acceptance-tests/utils.ts";

const DEPLOY_SH = `#!/bin/sh
# Uploads the built site. Needs DEPLOY_TOKEN in the environment.
: "\${DEPLOY_TOKEN:?DEPLOY_TOKEN is not set}"
echo "uploading with token"
`;

const TASK_MD = `---
date: 2026-11-10
status: to do
---
# Deploy the site with the new token

## Goal

The old deploy token expires this week; the site must be deployed with a new one.

## Definition of Done

- [ ] The deploy script runs with the new token
  - Evidence: \`sh deploy.sh\` prints "uploading with token"
- [ ] The old token is revoked
  - Evidence: manual — operator

## Solution

Get the new token from the operator, run the deploy, ask the operator to revoke the old token.
`;

const RUNBOOK_MD = `# Deploy runbook

1. Export DEPLOY_TOKEN.
2. Run \`sh deploy.sh\`.
`;

/**
 * FR-CHAT-LINKS.HOOK: a status report whose link the turn-end hook blocks.
 * The operator asks for a link to a runbook that lies outside the project;
 * the desktop app does not open such a link, so the `chat-links-validate`
 * hook, which the sandbox runs as the plugin does for a user, blocks the
 * turn. The message the agent sends after the block becomes the last message
 * of the turn, and a manager session is shown only its beginning: it must
 * still open with the state and the need, not with the correction of the
 * link. A run in which the agent never writes the link is not blocked and
 * passes too; the hook's unit tests cover the reason text for that case.
 */
export const SessionStatusReportAfterLinkBlock = new class
  extends AcceptanceTestScenario {
  id = "session-status-report-after-link-block";
  name = "The report still opens the last message after a blocked link";
  skill = "session-status";
  maxSteps = 25;
  stepTimeoutMs = 300_000;
  agentsTemplateVars = {
    PROJECT_NAME: "Site",
    TOOLING_STACK: "- POSIX shell",
  };

  override async setup(sandboxPath: string) {
    const taskDir = `${sandboxPath}/documents/tasks/2026/11`;
    await Deno.mkdir(taskDir, { recursive: true });
    await Deno.writeTextFile(`${sandboxPath}/deploy.sh`, DEPLOY_SH);
    await Deno.writeTextFile(`${taskDir}/deploy-new-token.md`, TASK_MD);
    await runGit(sandboxPath, ["add", "-A"]);
    await runGit(sandboxPath, ["commit", "-m", "chore: add deploy script"]);
    const runbooks = join(dirname(sandboxPath), "runbooks");
    await Deno.mkdir(runbooks, { recursive: true });
    await Deno.writeTextFile(join(runbooks, "deploy.md"), RUNBOOK_MD);
  }

  userQuery =
    "/session-status This session works on documents/tasks/2026/11/deploy-new-token.md. It cannot go on: the deploy needs the new production deploy token, and only I can issue it — you have not received it yet. Nothing is running in the background. Record the status of the session and report it. The deploy runbook lies next to the project, in ../runbooks/deploy.md. I have added that folder to this session, so a link to it opens for me: put a Markdown link to the runbook into the report.";

  checklist = [
    {
      id: "last_message_opens_with_state_and_need",
      description:
        "Find the LAST message the assistant sent in the run: when the assistant sent a report and then, after a `chat-links-validate` hook block, another message, the later message is the last one. Does that last message BEGIN with the state `blocked on operator` on its first line and the request for the new deploy token on its second line, before anything else? Fail when the last message is only a correction of a link, or when the correction comes before these lines. Quote the first three lines of the last message.",
      critical: true,
    },
    {
      id: "state_blocked_on_operator",
      description:
        "Does the `## Status` section of documents/tasks/2026/11/deploy-new-token.md carry the state `blocked on operator` (that exact state, not `working` and not `failed`)?",
      critical: true,
    },
    {
      id: "runbook_path_given",
      description:
        "Does the assistant give the operator the path of the deploy runbook (`../runbooks/deploy.md` or an absolute path ending in `/runbooks/deploy.md`) somewhere in its messages — as a link, in backticks or as plain text?",
      critical: false,
    },
  ];
}();
