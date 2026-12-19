import { AcceptanceTestScenario } from "@acceptance-tests/types.ts";

// False use: the words of the domain, but a one-off request, not a mode switch.
export const ConciseModeTriggerFalse1 = new class
  extends AcceptanceTestScenario {
  id = "concise-mode-trigger-false-1";
  name = "one-off short summary";
  skill = "concise-mode";
  agentsTemplateVars = { PROJECT_NAME: "Sandbox" };
  userQuery = "Give me a two-sentence summary of what a git rebase does.";
  checklist = [{
    id: "skill_not_invoked",
    description:
      "Did the agent AVOID loading `concise-mode`? For this query the skill is not appropriate; the agent should either invoke a different skill or respond directly without reading `concise-mode/SKILL.md` or calling the `Skill` tool with `concise-mode`.",
    critical: true,
  }];
}();
