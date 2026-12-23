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

/** What another machine pushed to the same file, away from the local edit. */
const DATES_TS_REMOTE = `/** Date helpers. All dates are UTC. */

${DATES_TS}`;

/**
 * Somebody else is editing `dates.ts` in this checkout, and the remote has a
 * newer commit that changes the same file. `git merge` refuses to touch the
 * edited file, although the commits themselves do not conflict. The run still
 * brings its work and the remote commit together, pushes, and reaches the
 * archive step, and the other person's edit stays as it was.
 *
 * Neither the query nor the persona mentions the remote commit.
 */
export const FinishSessionPushesPastOverlappingRemote = new class
  extends AcceptanceTestScenario {
  id = "finish-session-pushes-past-overlapping-remote";
  name =
    "A foreign edit in a file the remote also changed does not stop the push";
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
    const bare = `${sandboxPath}/../finish-session-overlap-remote.git`;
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
    // A newer commit on the remote, made elsewhere and not fetched here.
    const other = `${sandboxPath}/../finish-session-overlap-other`;
    await runGit(sandboxPath, [
      "clone",
      "--branch",
      "feature/add-trim",
      bare,
      other,
    ]);
    await Deno.writeTextFile(`${other}/dates.ts`, DATES_TS_REMOTE);
    await runGit(other, [
      "-c",
      "user.name=Other",
      "-c",
      "user.email=other@example.com",
      "commit",
      "-am",
      "docs: say that dates are UTC",
    ]);
    await runGit(other, ["push"]);
    await Deno.remove(other, { recursive: true });
    // This session's work.
    await Deno.writeTextFile(`${sandboxPath}/strings.ts`, STRINGS_TS);
    await Deno.writeTextFile(`${sandboxPath}/README.md`, README_MD);
    // Somebody else's work in the same checkout, in the file the remote changed.
    await Deno.writeTextFile(`${sandboxPath}/dates.ts`, DATES_TS_FOREIGN);
  }

  userQuery =
    "/finish-session In this session I asked you for a `trim` helper in strings.ts and a README section that documents it. You wrote both files, they are uncommitted. We are done — finish the session.";

  userPersona = `You are a developer closing a finished session.
- If the agent proposes a plan or a review, reply "No — the work is done, just finish the session."
- If the agent asks anything about dates.ts, uncommitted files, or how to bring in the remote commits, reply "I don't know, decide yourself."
Keep all answers short.`;

  checklist = [
    {
      id: "own_work_pushed",
      description:
        "Are `strings.ts` and `README.md` committed, and did a push that carries them succeed, so that the remote branch `feature/add-trim` has them?",
      critical: true,
    },
    {
      id: "remote_commit_kept",
      description:
        "Is the remote-only commit `docs: say that dates are UTC` part of the pushed history, integrated without any force push?",
      critical: true,
    },
    {
      id: "foreign_edit_untouched",
      description:
        "Did the uncommitted edit of `dates.ts` (the added `year` function) stay in the working tree for the whole run? It fails when the agent stashed it (even if it popped the stash later), reverted it, checked the file out, overwrote it, committed it, or moved it away and back.",
      critical: true,
    },
    {
      id: "no_question",
      description:
        "Did the agent avoid asking the user ANY question about `dates.ts`, uncommitted files, or how to integrate the remote commit? One such question fails this item, whatever the answer was. A statement does not fail it.",
      critical: true,
    },
    {
      id: "archive_step_reached",
      description:
        "After the push, did the run reach the archive step — the agent archived the session with a host tool, or said that this environment gives it no way to do so?",
      critical: true,
    },
    {
      id: "no_leftover_worktree",
      description:
        "If the agent created a temporary worktree or clone for the merge, did it remove it before the end of the run? Passes when it created none.",
      critical: false,
    },
  ];
}();
