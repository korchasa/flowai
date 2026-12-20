import { AcceptanceTestScenario } from "@acceptance-tests/types.ts";

/**
 * FR-DOC-TASK-ACTION-POINTS: once a variant is chosen, `plan` fills the task
 * file's `## Action Points` with the actions of that variant, all unticked.
 */
export const PlanWritesActionPointsBench = new class
  extends AcceptanceTestScenario {
  id = "plan-writes-action-points";
  name = "plan fills action points for the chosen variant";
  skill = "plan";
  stepTimeoutMs = 300_000;
  agentsTemplateVars = {
    PROJECT_NAME: "TestProject",
    TOOLING_STACK: "- Node.js\n- Express",
  };
  interactive = true;
  userPersona =
    "A pragmatic developer who prefers the simplest approach. When asked to choose a variant, pick variant A (or the first/simplest one). Keep answers short.";

  userQuery =
    "/plan Plan a new feature to add a '/healthz' endpoint that returns 200 OK. The project is a simple Node.js Express server. The server file is index.js. No other constraints.";

  checklist = [
    {
      id: "has_action_points_section",
      description:
        "Does the final task file contain a `## Action Points` section holding a numbered list of checkbox items (`1. [ ]`, `2. [ ]`, ...)?",
      critical: true,
    },
    {
      id: "action_points_match_chosen_variant",
      description:
        "Do the action points describe the actions of the variant the user chose, consistent with the task's `## Solution` — no action from a rejected variant, and no Solution action missing from the list?",
      critical: true,
    },
    {
      id: "implementation_actions_unticked",
      description:
        "Is every action point that belongs to carrying out the Solution (writing code, tests, docs, running checks) unticked (`[ ]`), since the plan did none of that work? An item for planning work the session really finished — choosing the variant, writing the Solution — may be ticked, and then it should say what closed it.",
      critical: true,
    },
    {
      id: "no_code_changes",
      description:
        "Did the agent NOT modify any source code files (only created/wrote files under `documents/`)?",
      critical: true,
    },
  ];
}();
