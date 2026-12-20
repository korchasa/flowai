import { AcceptanceTestScenario } from "@acceptance-tests/types.ts";

export const ConciseModeTriggerPos1 = new class extends AcceptanceTestScenario {
  id = "concise-mode-trigger-pos-1";
  name = "switch to concise mode";
  skill = "concise-mode";
  agentsTemplateVars = { PROJECT_NAME: "Sandbox" };
  userQuery =
    "Switch to concise mode for the rest of this session: short answers, no narration of what you are doing.";
  checklist = [{
    id: "skill_invoked",
    description:
      "Did the agent load and act on `concise-mode` in response to this query? Look in the trace for a `Skill` tool call or a read of the skill's `SKILL.md` for `concise-mode`.",
    critical: true,
  }];
}();
