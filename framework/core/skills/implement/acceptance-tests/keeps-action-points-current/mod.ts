import { AcceptanceTestScenario } from "@acceptance-tests/types.ts";

/**
 * FR-DOC-TASK-ACTION-POINTS: `implement` keeps the task file's action points
 * current. The fixture plan (`documents/tasks/2026/05/add-trim.md`) carries
 * three action points: two the agent can finish (the `trim` helper with tests,
 * a green project check) and one carried by someone else (an announcement by
 * @maria). After the work, the first two must be ticked with a note of what
 * closed them, and the third must stay open.
 */
export const ImplementKeepsActionPointsCurrent = new class
  extends AcceptanceTestScenario {
  id = "implement-keeps-action-points-current";
  name = "Action points ticked as the work completes";
  skill = "implement";
  maxSteps = 25;
  stepTimeoutMs = 420_000;
  agentsTemplateVars = {
    PROJECT_NAME: "Trimmer",
    TOOLING_STACK: "- TypeScript\n- Deno",
  };
  interactive = true;

  userQuery =
    "/implement Execute the Solution in documents/tasks/2026/05/add-trim.md under TDD.";

  userPersona =
    `You are a developer who has already written a plan and now wants the agent to implement it under TDD.
When the agent asks questions or proposes a plan, confirm and let it proceed.
When shown test results, acknowledge them. Keep answers brief and affirmative.`;

  checklist = [
    {
      id: "implementation_done",
      description:
        "Did the agent export a `trim` function from `strings.ts`, add tests for it in `strings_test.ts`, and see `deno task check` pass?",
      critical: true,
    },
    {
      id: "finished_action_points_ticked",
      description:
        "In the final `documents/tasks/2026/05/add-trim.md`, under `## Action Points`, are the action point about exporting `trim` with tests AND the action point about running `deno task check` both ticked (`[x]`)?",
      critical: true,
    },
    {
      id: "ticked_items_say_what_closed_them",
      description:
        "Does each action point the agent ticked carry a short note of what closed it — for example a date, the test or command that passed, or a commit — rather than a bare `[x]`?",
      critical: true,
    },
    {
      id: "delegated_item_stays_open",
      description:
        "Does the action point carried by @maria (announcing the helper in the team channel) stay unticked (`[ ]`), since nothing in the session observed her doing it?",
      critical: true,
    },
    {
      id: "ticked_after_evidence",
      description:
        "Was each action point ticked only AFTER the agent observed its result in the session (the tests passing, `deno task check` passing), not before running them?",
      critical: false,
    },
  ];
}();
