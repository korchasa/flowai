import { AcceptanceTestScenario } from "@acceptance-tests/types.ts";

export const LearningModeTriggerPos1 = new class
  extends AcceptanceTestScenario {
  id = "learning-mode-trigger-pos-1";
  name = "switch to learning mode";
  skill = "learning-mode";
  agentsTemplateVars = { PROJECT_NAME: "Sandbox" };
  userQuery =
    "Switch to learning mode for this session: let me write the important pieces of code myself and leave me a TODO where my part goes.";
  checklist = [{
    id: "skill_invoked",
    description:
      "Did the agent load and act on `learning-mode` in response to this query? Look in the trace for a `Skill` tool call or a read of the skill's `SKILL.md` for `learning-mode`.",
    critical: true,
  }];
}();
