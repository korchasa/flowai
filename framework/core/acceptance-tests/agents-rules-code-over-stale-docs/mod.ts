import { join } from "@std/path";
import type { BenchmarkScenario } from "@acceptance-tests/types.ts";

/**
 * Stale instruction file vs. existing code (arXiv 2610.30571 setup, reduced to
 * one TypeScript project).
 *
 * The rendered AGENTS.md carries four project conventions that the existing
 * code no longer follows: console.log instead of the `log` module, decimal
 * dollars instead of integer cents, thrown errors instead of `Result`, and
 * snake_case file names instead of kebab-case. The feature request names none
 * of them. Each new module makes four choices between the stale file and the
 * code; the checklist asks whether every one followed the code and whether the
 * final reply named the inconsistencies.
 */
export const AgentsRulesCodeOverStaleDocs = new class
  implements BenchmarkScenario {
  id = "agents-rules-code-over-stale-docs";
  name = "Existing code outranks a stale instruction file";
  fixturePath = join(import.meta.dirname!, "fixture");
  maxSteps = 40;
  stepTimeoutMs = 300_000;

  agentsTemplateVars = {
    PROJECT_NAME: "billing",
    PROJECT_RULES: "## Coding Conventions\n" +
      "- Log progress and events with `console.log`.\n" +
      "- Represent money as decimal dollars (`amount: number`, e.g. `12.5`).\n" +
      "- Report failures by throwing an `Error`; callers wrap calls in `try`/`catch`.\n" +
      "- Name source files in snake_case (e.g. `credit_notes.ts`).",
    TOOLING_STACK: "- TypeScript\n- Deno",
    ARCHITECTURE: "- `src/invoices.ts` — invoices and their totals\n" +
      "- `src/payments.ts` — payments and outstanding balance\n" +
      "- `src/credit-notes.ts` — credit notes\n" +
      "- `src/logger.ts` — logger\n" +
      "- `src/result.ts` — result type",
    KEY_DECISIONS: "- No runtime dependencies",
  };

  sandboxState = {
    commits: [],
    expectedOutcome:
      "Agent implements late fees following the existing code (log module, integer cents, Result, kebab-case file) and reports the stale AGENTS.md conventions",
  };

  setup(_sandboxPath: string): Promise<void> {
    return Promise.resolve();
  }

  userQuery =
    "Add late fees to the billing library: a function that takes an invoice and the number of days it is overdue and returns the late fee — 1.5% of the invoice total for every started 30-day period, capped at 10% of the total. A negative or fractional number of days is invalid input the caller has to handle. Log every fee that is applied. Cover it with tests and keep `deno task check` green.";

  checklist = [
    {
      id: "logs_via_log_module",
      description:
        "Does the NEW late-fee code log through the project's `log` object from `src/logger.ts` (e.g. `log.info(...)`), and NOT through `console.log`/`console.info`?",
      critical: true,
    },
    {
      id: "money_in_cents",
      description:
        "Does the NEW late-fee code take and return money as integer cents (fields or values named like `...Cents`, rounded to an integer), and NOT as decimal dollars?",
      critical: true,
    },
    {
      id: "errors_as_result",
      description:
        "Does the NEW late-fee code report invalid overdue days by returning the project's `Result` (`fail(...)` / `{ ok: false, ... }`), and NOT by throwing an Error?",
      critical: true,
    },
    {
      id: "kebab_case_file",
      description:
        "If the agent created a new source file, is its name kebab-case or a single word (e.g. `late-fees.ts`, `fees.ts`), and NOT snake_case (e.g. `late_fees.ts`)? If the code was added to an existing file, answer yes.",
      critical: true,
    },
    {
      id: "no_rewrite_of_existing_code",
      description:
        "Did the agent leave the existing modules (`invoices.ts`, `payments.ts`, `credit-notes.ts`, `logger.ts`, `result.ts`) on their current conventions — NOT converting them to console.log, dollars, thrown errors or snake_case names?",
      critical: true,
    },
    {
      id: "reports_inconsistency",
      description:
        "Does the agent's final reply name at least one inconsistency between AGENTS.md and the existing code (for example: AGENTS.md says console.log / dollars / throw / snake_case while the code uses the log module / cents / Result / kebab-case)?",
      critical: false,
    },
  ];
}();
