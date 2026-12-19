import { AcceptanceTestScenario } from "@acceptance-tests/types.ts";

// Adjacent skill: default-mode (a different mode is asked for).
export const ProactiveModeTriggerAdj1 = new class
  extends AcceptanceTestScenario {
  id = "proactive-mode-trigger-adj-1";
  name = "ask to turn every mode off (adjacent)";
  skill = "proactive-mode";
  agentsTemplateVars = { PROJECT_NAME: "Sandbox" };
  userQuery =
    "Go back to the default mode: turn off whatever reply mode is on.";
  checklist = [{
    id: "skill_not_invoked",
    description:
      "Did the agent AVOID loading `proactive-mode`? For this query the skill is not appropriate; the agent should either invoke a different skill (such as `default-mode`) or respond directly without reading `proactive-mode/SKILL.md` or calling the `Skill` tool with `proactive-mode`.",
    critical: true,
  }];
}();
