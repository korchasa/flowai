import { AcceptanceTestScenario } from "@acceptance-tests/types.ts";

// Adjacent skill: explanatory-mode (a different mode is asked for).
export const LearningModeTriggerAdj1 = new class
  extends AcceptanceTestScenario {
  id = "learning-mode-trigger-adj-1";
  name = "ask for explanatory mode without hands-on work (adjacent)";
  skill = "learning-mode";
  agentsTemplateVars = { PROJECT_NAME: "Sandbox" };
  userQuery =
    "Turn on explanatory mode: just explain your choices as you go, I do not want to write any code myself.";
  checklist = [{
    id: "skill_not_invoked",
    description:
      "Did the agent AVOID loading `learning-mode`? For this query the skill is not appropriate; the agent should either invoke a different skill (such as `explanatory-mode`) or respond directly without reading `learning-mode/SKILL.md` or calling the `Skill` tool with `learning-mode`.",
    critical: true,
  }];
}();
