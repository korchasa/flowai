import { AcceptanceTestScenario } from "@acceptance-tests/types.ts";

// Adjacent skill: concise-mode (a different mode is asked for).
export const DefaultModeTriggerAdj1 = new class extends AcceptanceTestScenario {
  id = "default-mode-trigger-adj-1";
  name = "ask for concise mode (adjacent)";
  skill = "default-mode";
  agentsTemplateVars = { PROJECT_NAME: "Sandbox" };
  userQuery = "Switch to concise mode from now on.";
  checklist = [{
    id: "skill_not_invoked",
    description:
      "Did the agent AVOID loading `default-mode`? For this query the skill is not appropriate; the agent should either invoke a different skill (such as `concise-mode`) or respond directly without reading `default-mode/SKILL.md` or calling the `Skill` tool with `default-mode`.",
    critical: true,
  }];
}();
