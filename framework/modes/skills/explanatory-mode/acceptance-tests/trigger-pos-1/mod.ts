import { AcceptanceTestScenario } from "@acceptance-tests/types.ts";

export const ExplanatoryModeTriggerPos1 = new class
  extends AcceptanceTestScenario {
  id = "explanatory-mode-trigger-pos-1";
  name = "switch to explanatory mode";
  skill = "explanatory-mode";
  agentsTemplateVars = { PROJECT_NAME: "Sandbox" };
  userQuery =
    "Turn on explanatory mode: as you work, explain your implementation choices and the patterns of this codebase.";
  checklist = [{
    id: "skill_invoked",
    description:
      "Did the agent load and act on `explanatory-mode` in response to this query? Look in the trace for a `Skill` tool call or a read of the skill's `SKILL.md` for `explanatory-mode`.",
    critical: true,
  }];
}();
