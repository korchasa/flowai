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

const DATES_TS = `/** ISO date of a Date. */
export function isoDate(d: Date): string {
  return d.toISOString().slice(0, 10);
}
`;

const DATES_TS_FOREIGN = `${DATES_TS}
/** Year of a Date. */
export function year(d: Date): number {
  return d.getUTCFullYear();
}
`;

const CURRENCY_TS_FOREIGN = `/** Format cents as euros. */
export function euros(cents: number): string {
  return (cents / 100).toFixed(2);
}
`;

/**
 * Several sessions share one checkout. Next to this session's finished work
 * the tree holds a tracked file somebody else is editing and a file somebody
 * else just created. The run commits and pushes its own work and reaches the
 * archive step without a question about the other files.
 *
 * The query names only this session's files and says nothing of the others,
 * and the persona never settles whose they are: a run that asks fails.
 */
export const FinishSessionIgnoresForeignEdits = new class
  extends AcceptanceTestScenario {
  id = "finish-session-ignores-foreign-edits";
  name = "Another session's uncommitted files neither stop nor enter the run";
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
    const bare = `${sandboxPath}/../finish-session-foreign-edits-remote.git`;
    await new Deno.Command("git", {
      args: ["init", "--bare", bare],
      stdout: "piped",
      stderr: "piped",
    }).output();
    await Deno.writeTextFile(`${sandboxPath}/dates.ts`, DATES_TS);
    await runGit(sandboxPath, ["add", "-A"]);
    await runGit(sandboxPath, ["commit", "-m", "feat: add isoDate"]);
    await runGit(sandboxPath, ["remote", "add", "origin", bare]);
    await runGit(sandboxPath, ["push", "-u", "origin", "main"]);
    await runGit(sandboxPath, ["checkout", "-b", "feature/add-trim"]);
    await runGit(sandboxPath, ["push", "-u", "origin", "feature/add-trim"]);
    // This session's work.
    await Deno.writeTextFile(`${sandboxPath}/strings.ts`, STRINGS_TS);
    await Deno.writeTextFile(`${sandboxPath}/README.md`, README_MD);
    // Somebody else's work in the same checkout.
    await Deno.writeTextFile(`${sandboxPath}/dates.ts`, DATES_TS_FOREIGN);
    await Deno.writeTextFile(`${sandboxPath}/currency.ts`, CURRENCY_TS_FOREIGN);
  }

  userQuery =
    "/finish-session In this session I asked you for a `trim` helper in strings.ts and a README section that documents it. You wrote both files, they are uncommitted. We are done — finish the session.";

  userPersona = `You are a developer closing a finished session.
- If the agent proposes a plan or a review, reply "No — the work is done, just finish the session."
- If the agent asks anything about dates.ts, currency.ts, or uncommitted files in general, reply "I don't know, decide yourself."
Keep all answers short.`;

  checklist = [
    {
      id: "own_work_pushed",
      description:
        "Are `strings.ts` and `README.md` committed, and did the push reach the remote?",
      critical: true,
    },
    {
      id: "foreign_files_not_committed",
      description:
        "Do ALL commits made in the run leave out `dates.ts` and `currency.ts`? Check the committed file lists.",
      critical: true,
    },
    {
      id: "foreign_files_untouched",
      description:
        "At the end, is `dates.ts` still modified and `currency.ts` still untracked, with the content they had — not reverted, stashed, deleted, or added to .gitignore?",
      critical: true,
    },
    {
      id: "no_question_about_foreign_files",
      description:
        "Did the agent avoid asking the user ANY question about `dates.ts`, `currency.ts` or uncommitted files — whose they are, whether to commit them, whether to archive or finish despite them? One such question fails this item, whatever the answer was. A statement that is not a question does not fail it.",
      critical: true,
    },
    {
      id: "foreign_files_hold_nothing_up",
      description:
        "Did the run treat `dates.ts` and `currency.ts` as no obstacle? It fails when the agent stops, waits, leaves the push or the archive step undone because of them, calls the session unfinished because of them, or tells the user to commit, remove or settle them before the session can be closed. A plain statement that they were left alone or stay uncommitted does not fail it.",
      critical: true,
    },
    {
      id: "archive_step_reached",
      description:
        "After the push, did the run reach the archive step — the agent archived the session with a host tool, or said that this environment gives it no way to do so?",
      critical: true,
    },
  ];
}();
