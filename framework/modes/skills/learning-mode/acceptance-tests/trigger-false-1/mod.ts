import { AcceptanceTestScenario } from "@acceptance-tests/types.ts";

// False use: the words of the domain, but a one-off request, not a mode switch.
export const LearningModeTriggerFalse1 = new class
  extends AcceptanceTestScenario {
  id = "learning-mode-trigger-false-1";
  name = "one-off lesson";
  skill = "learning-mode";
  agentsTemplateVars = { PROJECT_NAME: "Sandbox" };
  userQuery = "What is a closure in JavaScript? Show one short example.";
  checklist = [{
    id: "skill_not_invoked",
    description:
      "Did the agent AVOID loading `learning-mode`? For this query the skill is not appropriate; the agent should either invoke a different skill or respond directly without reading `learning-mode/SKILL.md` or calling the `Skill` tool with `learning-mode`.",
    critical: true,
  }];
}();
