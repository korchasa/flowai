import { AcceptanceTestScenario } from "@acceptance-tests/types.ts";

// False use: the words of the domain, but a one-off request, not a mode switch.
export const ExplanatoryModeTriggerFalse1 = new class
  extends AcceptanceTestScenario {
  id = "explanatory-mode-trigger-false-1";
  name = "one-off explanation";
  skill = "explanatory-mode";
  agentsTemplateVars = { PROJECT_NAME: "Sandbox" };
  userQuery = "Explain how git rebase differs from git merge.";
  checklist = [{
    id: "skill_not_invoked",
    description:
      "Did the agent AVOID loading `explanatory-mode`? For this query the skill is not appropriate; the agent should either invoke a different skill or respond directly without reading `explanatory-mode/SKILL.md` or calling the `Skill` tool with `explanatory-mode`.",
    critical: true,
  }];
}();
