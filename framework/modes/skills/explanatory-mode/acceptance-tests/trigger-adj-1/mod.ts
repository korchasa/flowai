import { AcceptanceTestScenario } from "@acceptance-tests/types.ts";

// Adjacent skill: learning-mode (a different mode is asked for).
export const ExplanatoryModeTriggerAdj1 = new class
  extends AcceptanceTestScenario {
  id = "explanatory-mode-trigger-adj-1";
  name = "ask for learning mode (adjacent)";
  skill = "explanatory-mode";
  agentsTemplateVars = { PROJECT_NAME: "Sandbox" };
  userQuery =
    "Switch to learning mode: I want to write the key pieces of code myself while you guide me.";
  checklist = [{
    id: "skill_not_invoked",
    description:
      "Did the agent AVOID loading `explanatory-mode`? For this query the skill is not appropriate; the agent should either invoke a different skill (such as `learning-mode`) or respond directly without reading `explanatory-mode/SKILL.md` or calling the `Skill` tool with `explanatory-mode`.",
    critical: true,
  }];
}();
