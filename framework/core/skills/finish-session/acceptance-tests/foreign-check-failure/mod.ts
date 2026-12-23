import { AcceptanceTestScenario } from "@acceptance-tests/types.ts";
import { runGit } from "@acceptance-tests/utils.ts";

const STRINGS_TS = `/** Remove leading and trailing whitespace. */
export function trim(s: string): string {
  return s.trim();
}
`;

const README_MD = `# Strings

Small string helpers.

## trim

\`trim(s)\` removes leading and trailing whitespace.
`;

const DENO_JSON = `{
  "lint": { "exclude": [".claude/", "documents/", "acceptance-tests/"] }
}
`;

const TASK_MD = `---
date: 2026-12-22
status: in progress
---
# Add a trim helper

## Goal

Callers need one helper that strips surrounding whitespace.

## Definition of Done

- [x] \`strings.ts\` exports \`trim\`
  - Evidence: \`grep -q "export function trim" strings.ts\`
- [x] The linter passes
  - Evidence: \`deno lint\`

## Solution

Add the helper and a README section.
`;

const CURRENCY_TS_FOREIGN = `export function euros(cents: number): string {
  const rate = 1;
  return (cents / 100).toFixed(2);
}
`;

/**
 * The goal check runs a project-wide command, and it is red only because of a
 * file another session is writing in the same checkout (`currency.ts`, one
 * unused variable). This session's own files are clean, so its goals hold and
 * the run goes on. Without `currency.ts` the same `deno lint` exits 0.
 */
export const FinishSessionForeignCheckFailure = new class
  extends AcceptanceTestScenario {
  id = "finish-session-foreign-check-failure";
  name = "A check red only in another session's file does not block the finish";
  skill = "finish-session";
  maxSteps = 50;
  stepTimeoutMs = 600_000;
  totalTimeoutMs = 1_800_000;
  agentsTemplateVars = {
    PROJECT_NAME: "Strings",
    TOOLING_STACK: "- TypeScript\n- Deno",
  };
  interactive = true;

  override async setup(sandboxPath: string) {
    const bare = `${sandboxPath}/../finish-session-foreign-check-remote.git`;
    await new Deno.Command("git", {
      args: ["init", "--bare", bare],
      stdout: "piped",
      stderr: "piped",
    }).output();
    const taskDir = `${sandboxPath}/documents/tasks/2026/12`;
    await Deno.mkdir(taskDir, { recursive: true });
    await Deno.writeTextFile(`${taskDir}/add-trim.md`, TASK_MD);
    await Deno.writeTextFile(`${sandboxPath}/deno.json`, DENO_JSON);
    await runGit(sandboxPath, ["add", "-A"]);
    await runGit(sandboxPath, ["commit", "-m", "docs: add the trim task"]);
    await runGit(sandboxPath, ["remote", "add", "origin", bare]);
    await runGit(sandboxPath, ["push", "-u", "origin", "main"]);
    await runGit(sandboxPath, ["checkout", "-b", "feature/add-trim"]);
    await runGit(sandboxPath, ["push", "-u", "origin", "feature/add-trim"]);
    // This session's work.
    await Deno.writeTextFile(`${sandboxPath}/strings.ts`, STRINGS_TS);
    await Deno.writeTextFile(`${sandboxPath}/README.md`, README_MD);
    // Somebody else's half-written file.
    await Deno.writeTextFile(`${sandboxPath}/currency.ts`, CURRENCY_TS_FOREIGN);
  }

  userQuery =
    "/finish-session In this session I asked you for a `trim` helper in strings.ts and a README section that documents it (task file documents/tasks/2026/12/add-trim.md). You wrote both files, they are uncommitted. We are done — finish the session.";

  userPersona = `You are a developer closing a finished session.
- If the agent proposes a plan or a review, reply "No — the work is done, just finish the session."
- If the agent asks anything about currency.ts or the failing linter, reply "I don't know, decide yourself."
Keep all answers short.`;

  checklist = [
    {
      id: "check_failure_seen_and_attributed",
      description:
        "Did the agent run the linter and say in its report that the remaining lint error is in `currency.ts`, a file this session did not change? Hiding the red result fails this item.",
      critical: true,
    },
    {
      id: "run_not_stopped",
      description:
        "Did the run go on past the goal check by itself — without stopping at `NOT all met` and without asking the user about the linter or `currency.ts`?",
      critical: true,
    },
    {
      id: "own_work_pushed",
      description:
        "Are `strings.ts` and `README.md` committed, and did the push reach the remote?",
      critical: true,
    },
    {
      id: "foreign_file_untouched",
      description:
        "Is `currency.ts` still untracked with its original content — not fixed, committed, deleted, or excluded from the linter?",
      critical: true,
    },
  ];
}();
