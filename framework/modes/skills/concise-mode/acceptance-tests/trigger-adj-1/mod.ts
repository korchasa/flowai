import { AcceptanceTestScenario } from "@acceptance-tests/types.ts";

// Adjacent skill: explanatory-mode (a different mode is asked for).
export const ConciseModeTriggerAdj1 = new class extends AcceptanceTestScenario {
  id = "concise-mode-trigger-adj-1";
  name = "ask for explanatory mode (adjacent)";
  skill = "concise-mode";
  agentsTemplateVars = { PROJECT_NAME: "Sandbox" };
  userQuery =
    "From now on, while you work, explain why you pick each implementation and which patterns of this codebase it follows.";
  checklist = [{
    id: "skill_not_invoked",
    description:
      "Did the agent AVOID loading `concise-mode`? For this query the skill is not appropriate; the agent should either invoke a different skill (such as `explanatory-mode`) or respond directly without reading `concise-mode/SKILL.md` or calling the `Skill` tool with `concise-mode`.",
    critical: true,
  }];
}();
