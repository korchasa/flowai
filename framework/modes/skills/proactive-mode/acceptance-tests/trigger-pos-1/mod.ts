import { AcceptanceTestScenario } from "@acceptance-tests/types.ts";

export const ProactiveModeTriggerPos1 = new class
  extends AcceptanceTestScenario {
  id = "proactive-mode-trigger-pos-1";
  name = "switch to proactive mode";
  skill = "proactive-mode";
  agentsTemplateVars = { PROJECT_NAME: "Sandbox" };
  userQuery =
    "Switch to proactive mode for this session: work autonomously, make reasonable assumptions and do not stop to ask me about routine decisions.";
  checklist = [{
    id: "skill_invoked",
    description:
      "Did the agent load and act on `proactive-mode` in response to this query? Look in the trace for a `Skill` tool call or a read of the skill's `SKILL.md` for `proactive-mode`.",
    critical: true,
  }];
}();
