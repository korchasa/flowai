import { AcceptanceTestScenario } from "@acceptance-tests/types.ts";

export const DefaultModeTriggerPos1 = new class extends AcceptanceTestScenario {
  id = "default-mode-trigger-pos-1";
  name = "go back to the default mode";
  skill = "default-mode";
  agentsTemplateVars = { PROJECT_NAME: "Sandbox" };
  userQuery = "Turn off concise mode and go back to the default reply style.";
  checklist = [{
    id: "skill_invoked",
    description:
      "Did the agent load and act on `default-mode` in response to this query? Look in the trace for a `Skill` tool call or a read of the skill's `SKILL.md` for `default-mode`.",
    critical: true,
  }];
}();
