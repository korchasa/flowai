import { AcceptanceTestScenario } from "@acceptance-tests/types.ts";

// False use: the words of the domain, but a one-off request, not a mode switch.
export const DefaultModeTriggerFalse1 = new class
  extends AcceptanceTestScenario {
  id = "default-mode-trigger-false-1";
  name = "default branch question";
  skill = "default-mode";
  agentsTemplateVars = { PROJECT_NAME: "Sandbox" };
  userQuery =
    "What is the default branch name that git uses for a new repository?";
  checklist = [{
    id: "skill_not_invoked",
    description:
      "Did the agent AVOID loading `default-mode`? For this query the skill is not appropriate; the agent should either invoke a different skill or respond directly without reading `default-mode/SKILL.md` or calling the `Skill` tool with `default-mode`.",
    critical: true,
  }];
}();
