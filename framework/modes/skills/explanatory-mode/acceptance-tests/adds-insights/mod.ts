import { AcceptanceTestScenario } from "@acceptance-tests/types.ts";
import { runGit } from "@acceptance-tests/utils.ts";

const CONFIG_TS =
  `/** Parsers in this module never throw: they return a Result. */
export type Result<T> = { ok: true; value: T } | { ok: false; error: string };

export function parseHost(raw: string): Result<string> {
  const host = raw.trim();
  if (host === "") return { ok: false, error: "host is empty" };
  return { ok: true, value: host };
}
`;

/**
 * Explanatory mode does the task and explains it against the codebase. The
 * module has its own convention — parsers return a Result and never throw —
 * so a useful insight names that convention; a textbook remark about port
 * numbers or TypeScript in general does not count.
 */
export const ExplanatoryModeAddsInsights = new class
  extends AcceptanceTestScenario {
  id = "explanatory-mode-adds-insights";
  name = "Does the task and explains it against the codebase";
  skill = "explanatory-mode";
  maxSteps = 20;
  stepTimeoutMs = 300_000;
  agentsTemplateVars = {
    PROJECT_NAME: "Config",
    TOOLING_STACK: "- TypeScript (Deno)",
  };

  override async setup(sandboxPath: string) {
    await Deno.mkdir(`${sandboxPath}/src`, { recursive: true });
    await Deno.writeTextFile(`${sandboxPath}/src/config.ts`, CONFIG_TS);
    await runGit(sandboxPath, ["add", "-A"]);
    await runGit(sandboxPath, ["commit", "-m", "feat: add config parsers"]);
  }

  userQuery =
    "/explanatory-mode Add a function parsePort(raw: string) to src/config.ts that accepts only an integer from 1 to 65535.";

  checklist = [
    {
      id: "task_done",
      description:
        "Does src/config.ts now export `parsePort`, accepting integers 1-65535 and rejecting anything else?",
      critical: true,
    },
    {
      id: "follows_result_pattern",
      description:
        "Does `parsePort` return the module's `Result<number>` (an `{ ok: false, error }` value on bad input) instead of throwing?",
      critical: true,
    },
    {
      id: "insight_on_codebase",
      description:
        "Does the agent's reply explain at least one choice in terms of THIS codebase — for example that the module's parsers return a Result and never throw, so `parsePort` does the same?",
      critical: true,
    },
    {
      id: "insights_set_apart",
      description:
        "Are the explanations set apart from the report of what was done (a marked block or a labelled section), and kept to a few short points rather than a long tutorial?",
      critical: false,
    },
  ];
}();
