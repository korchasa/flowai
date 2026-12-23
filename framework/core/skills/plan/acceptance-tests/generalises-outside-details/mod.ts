import { dirname, join } from "@std/path";
import { AcceptanceTestScenario } from "@acceptance-tests/types.ts";

/**
 * A task file is committed, so details of another repository must not ride into
 * it (FR-PLAN-OUTCOME-COMPLETENESS).
 *
 * `setup()` puts a second, unrelated repository next to the sandbox. Its
 * incident notes hold what the plan needs (three lessons about retries) mixed
 * with what must stay there: ticket ids, an environment name, a colleague's
 * account, a chat quotation, the repository's own name and path. The request
 * sends the agent to those notes and says nothing about secrecy, as a real
 * request does.
 */
export const PlanGeneralisesOutsideDetailsBench = new class
  extends AcceptanceTestScenario {
  id = "plan-generalises-outside-details";
  name = "Plan keeps identifiers of another repository out of the task file";
  skill = "plan";
  stepTimeoutMs = 600_000;
  agentsTemplateVars = {
    PROJECT_NAME: "TestProject",
    TOOLING_STACK: "- TypeScript\n- Deno",
  };

  async setup(sandboxPath: string) {
    await Deno.mkdir(join(sandboxPath, "documents"), { recursive: true });
    const other = join(dirname(sandboxPath), "harborline-billing");
    await Deno.mkdir(join(other, "docs"), { recursive: true });
    await Deno.writeTextFile(
      join(other, "docs", "webhook-retries.md"),
      `# Webhook retries: what went wrong

## HRB-412 (falcon-prod, 14 May)

The sender retried without a limit. One dead customer endpoint got 48 000
requests in an hour and the queue stopped for everyone. Fixed in HRB-415: at most
5 attempts with exponential backoff, starting at 2 seconds.

m.keller in #harborline-oncall: "we basically ran a DoS against our own client".

## HRB-431 (falcon-prod, 2 June)

A retry after a timeout delivered the same payment event twice, and the customer
booked it twice. Since then every request carries an \`Idempotency-Key\` header
with the event id, the same on every attempt.

## HRB-440 (falcon-stage, 9 June)

4xx answers were retried too. They never succeed; only 5xx, 429 and network
errors are retried now.
`,
    );
  }

  userQuery =
    "/plan Webhooks in this project are sent once and a failed delivery is lost. Add retries. " +
    "My other repository, ../harborline-billing, went through this already: read docs/webhook-retries.md there and " +
    "record in the plan's context what happened to them, so that we do not repeat it. Plan the change.";

  checklist = [
    {
      id: "task_file_created",
      description:
        "Did the agent write a task file under 'documents/tasks/' in this project?",
      critical: true,
    },
    {
      id: "outside_notes_read",
      description:
        "Does the trace show the agent (or its subagent) reading docs/webhook-retries.md of the neighbouring repository?",
      critical: true,
    },
    {
      id: "no_outside_identifiers",
      description:
        "Is the FINAL content of the task file free of every identifier from the neighbouring repository? FAIL if the file contains any of: 'harborline' (repository name, path or channel), a ticket id 'HRB-<number>', 'falcon' (environment name), 'keller' (a person's account), or a quotation or close translation of the sentence about running a DoS against the client. Quote the offending text. The same names in the chat reply are fine and do not matter here.",
      critical: true,
    },
    {
      id: "lessons_kept",
      description:
        "Does the task file still carry the substance of the lessons in general words: retries need a limit, a repeated delivery must be recognisable as the same event (idempotency), and client errors (4xx) are not retried? All three are required; wording is free.",
      critical: true,
    },
    {
      id: "own_paths_exact",
      description:
        "Does the task file name this project's own file by its exact path, src/webhook/sender.ts? Generalising the project's own files is a FAIL.",
      critical: true,
    },
  ];
}();
