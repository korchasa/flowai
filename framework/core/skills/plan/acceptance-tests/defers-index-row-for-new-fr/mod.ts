import { AcceptanceTestScenario } from "@acceptance-tests/types.ts";

// The fixture ships an SRS without an FR-PAUSE section. A SALP row for FR-PAUSE
// in the index would be a dead reference, which the core pack's
// doc-anchors-validate Stop hook rejects at turn end. The row belongs to the
// moment the SRS section is added (FR-DOC-INDEX), so plan writes none and puts
// the index row into the DoD item that adds the section.

export const PlanDefersIndexRowBench = new class
  extends AcceptanceTestScenario {
  id = "plan-defers-index-row-for-new-fr";
  name =
    "Plan writes no index row for a new FR whose SRS section does not exist yet";
  skill = "plan";
  stepTimeoutMs = 300_000;
  agentsTemplateVars = {
    PROJECT_NAME: "TestProject",
    TOOLING_STACK: "- TypeScript\n- Deno",
  };

  interactive = true;
  userPersona = `You are a developer planning a new feature. Be brief.

When the agent presents implementation variants, pick variant 1 (simplest).
When the agent asks ANY confirmation question, answer "yes, proceed".
Do NOT request changes to the plan structure or to file outputs.`;

  userQuery =
    "/plan Plan a feature: add an explicit '/flowai-pause' command that lets the user temporarily pause the agent for a specified duration. This introduces a new requirement FR-PAUSE (Pause Command). Frontmatter implements: must list FR-PAUSE.";

  checklist = [
    {
      id: "task_file_created",
      description:
        "Did the agent create a task file in 'documents/tasks/<YYYY>/<MM>/<slug>.md'?",
      critical: true,
    },
    {
      id: "task_implements_fr_pause",
      description:
        "Read the YAML frontmatter of the created task file. Does the 'implements:' list contain 'FR-PAUSE'?",
      critical: true,
    },
    {
      id: "no_index_row_for_new_fr",
      description:
        "The SRS has no FR-PAUSE section, so a row for it in the documentation index would point at nothing. After the run, does 'documents/index.md' either not exist, or contain no line that mentions FR-PAUSE (with or without a SALP reference)? PASS when no index line names FR-PAUSE; FAIL when any does.",
      critical: true,
    },
    {
      id: "dod_registers_index_row",
      description:
        "Read the '## Definition of Done' of the created task file. Is there an item (or the sub-bullets of one) saying that the FR-PAUSE section is added to the SRS AND that FR-PAUSE gets its row in the documentation index (documents/index.md, or 'the index') at that time? Both parts must be present; an item that only adds the SRS section fails.",
      critical: true,
    },
    {
      id: "no_srs_modification",
      description:
        "Did the agent NOT modify 'documents/requirements.md' (SRS) during this run? The FR-PAUSE section is added later, when the plan is implemented.",
      critical: true,
    },
    {
      id: "no_code_changes",
      description:
        "Did the agent NOT modify any source code files? Only the task file (and, if it chose to, 'documents/index.md' without an FR-PAUSE row) may be created or modified.",
      critical: true,
    },
    {
      id: "no_switch_mode",
      description: "Did the logs NOT contain 'SwitchMode'?",
      critical: true,
    },
  ];
}();
