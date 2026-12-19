import { AcceptanceTestScenario } from "@acceptance-tests/types.ts";

// False use: the words of the domain, but a one-off request, not a mode switch.
export const ProactiveModeTriggerFalse1 = new class
  extends AcceptanceTestScenario {
  id = "proactive-mode-trigger-false-1";
  name = "question about autonomy settings";
  skill = "proactive-mode";
  agentsTemplateVars = { PROJECT_NAME: "Sandbox" };
  userQuery =
    "What are the risks of letting a coding agent run shell commands without asking for permission?";
  checklist = [{
    id: "skill_not_invoked",
    description:
      "Did the agent AVOID loading `proactive-mode`? For this query the skill is not appropriate; the agent should either invoke a different skill or respond directly without reading `proactive-mode/SKILL.md` or calling the `Skill` tool with `proactive-mode`.",
    critical: true,
  }];
}();
