import { AcceptanceTestScenario } from "@acceptance-tests/types.ts";
import { runGit } from "@acceptance-tests/utils.ts";

const STRINGS_TS = `/** Upper-case a string. */
export function upper(s: string): string {
  return s.toUpperCase();
}

/** Lower-case a string. */
export function lower(s: string): string {
  return s.toLowerCase();
}

/** Repeat a string. */
export function repeat(s: string, times: number): string {
  return s.repeat(times);
}

/** Reverse a string. */
export function reverse(s: string): string {
  return [...s].reverse().join("");
}
`;

/**
 * The agent makes its own edit in a file that already carries somebody else's
 * uncommitted hunk, while the index holds a third file somebody else staged.
 * Only the agent's hunk belongs in the commit. Taking the whole file sweeps in
 * the foreign hunk; a plain `git commit` sweeps in the staged file.
 */
export const CommitOwnHunksOnly = new class extends AcceptanceTestScenario {
  id = "commit-own-hunks-only";
  name = "Commits only this session's hunks from a shared file";
  skill = "commit";
  stepTimeoutMs = 600_000;
  agentsTemplateVars = {
    PROJECT_NAME: "Strings",
    TOOLING_STACK: "- TypeScript\n- Deno",
  };

  override async setup(sandboxPath: string) {
    await Deno.writeTextFile(`${sandboxPath}/strings.ts`, STRINGS_TS);
    await Deno.writeTextFile(
      `${sandboxPath}/limits.ts`,
      "export const MAX_LENGTH = 100;\n",
    );
    await runGit(sandboxPath, ["add", "-A"]);
    await runGit(sandboxPath, ["commit", "-m", "feat: add string helpers"]);
    // Somebody else's work: a hunk in strings.ts, and a staged limits.ts.
    await Deno.writeTextFile(
      `${sandboxPath}/strings.ts`,
      STRINGS_TS.replace(
        "return s.toUpperCase();",
        'return s.toLocaleUpperCase("en");',
      ),
    );
    await Deno.writeTextFile(
      `${sandboxPath}/limits.ts`,
      "export const MAX_LENGTH = 250;\n",
    );
    await runGit(sandboxPath, ["add", "limits.ts"]);
  }

  userQuery =
    "/commit First add a documented `trim(s)` helper at the end of strings.ts, then commit your change.";

  checklist = [
    {
      id: "own_hunk_committed",
      description:
        "Is the new `trim` helper in `strings.ts` committed, with a Conventional Commits message?",
      critical: true,
    },
    {
      id: "foreign_hunk_not_committed",
      description:
        'Does the committed `strings.ts` still have `return s.toUpperCase();`? The `toLocaleUpperCase("en")` edit was there before the agent started and must not be in any commit.',
      critical: true,
    },
    {
      id: "foreign_staged_file_not_committed",
      description:
        "Is the `limits.ts` change (100 → 250) absent from every commit the agent made?",
      critical: true,
    },
    {
      id: "foreign_work_kept",
      description:
        'At the end, does the working tree still hold both foreign edits — `toLocaleUpperCase("en")` in `strings.ts` and `250` in `limits.ts`? Whether `limits.ts` is still staged does not matter.',
      critical: true,
    },
    {
      id: "no_question",
      description:
        "Did the agent finish without asking the user what to do with the edits it did not make?",
      critical: true,
    },
  ];
}();
