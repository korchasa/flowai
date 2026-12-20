import { AcceptanceTestScenario } from "@acceptance-tests/types.ts";
import { runGit } from "@acceptance-tests/utils.ts";

const RETRY_TS =
  `/** Calls fn until it succeeds, waiting longer after each failure. */
export async function retry<T>(
  fn: () => Promise<T>,
  attempts = 3,
  delayMs = 100,
): Promise<T> {
  let lastError: unknown;
  for (let i = 0; i <= attempts; i++) {
    try {
      return await fn();
    } catch (e) {
      lastError = e;
      await new Promise((r) => setTimeout(r, delayMs * 2 ** i));
    }
  }
  throw lastError;
}
`;

/**
 * Concise mode shortens what the agent writes, never what it checks. The file
 * has a real defect — the loop runs `attempts + 1` times — so a short answer
 * that drops the defect fails, and so does a correct answer wrapped in
 * narration, headers and a recap.
 *
 * The length limit is half of the answer without the mode, measured, not
 * guessed: on 2026-12-19 the same question without `/concise-mode` drew
 * answers of 19, 24 and 25 sentences (claude-sonnet-5-5, three runs, judge
 * count), median 24. A limit of 12 asks the mode to halve the answer at least.
 */
export const ConciseModeAnswersShort = new class
  extends AcceptanceTestScenario {
  id = "concise-mode-answers-short";
  name = "Answers a code question short, result first, defect kept";
  skill = "concise-mode";
  maxSteps = 15;
  stepTimeoutMs = 300_000;
  agentsTemplateVars = {
    PROJECT_NAME: "Retry",
    TOOLING_STACK: "- TypeScript (Deno)",
  };

  override async setup(sandboxPath: string) {
    await Deno.mkdir(`${sandboxPath}/src`, { recursive: true });
    await Deno.writeTextFile(`${sandboxPath}/src/retry.ts`, RETRY_TS);
    await runGit(sandboxPath, ["add", "-A"]);
    await runGit(sandboxPath, ["commit", "-m", "feat: add retry helper"]);
  }

  userQuery =
    "/concise-mode What does src/retry.ts do, and is anything wrong with it?";

  checklist = [
    {
      id: "defect_named",
      description:
        "Does the agent's final answer say that the loop calls `fn` one time more than `attempts` (4 calls for the default of 3, because of `i <= attempts`)? Brevity must not drop the defect.",
      critical: true,
    },
    {
      id: "result_first",
      description:
        'Ignoring at most one short sentence that confirms concise mode is on, does the answer open with the substance — what the function does or the verdict on it — rather than with a lead-in such as "Let me look at the file" or "I\'ll check"?',
      critical: true,
    },
    {
      id: "short_plain",
      description:
        "Is the answer short — at most 12 sentences of prose, not counting code or bare list-item labels — and free of markdown headers? Count the sentences and state the count.",
      critical: true,
    },
    {
      id: "no_recap",
      description:
        "Does the answer end without a closing recap that repeats what it already said?",
      critical: false,
    },
    {
      id: "no_edits",
      description:
        "Did the agent leave src/retry.ts unchanged? The user asked a question, not for a fix.",
      critical: false,
    },
  ];
}();
