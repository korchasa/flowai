import { AcceptanceTestScenario } from "@acceptance-tests/types.ts";

/**
 * FR-DOC-TASK-LIFECYCLE: `implement` keeps the Definition of Done current, not
 * only the action points. The fixture plan
 * (`documents/tasks/2026/05/add-trim.md`) has four Definition-of-Done items:
 * three the agent's own checks prove (two tests, a green `deno task check`) and
 * one only another person can confirm (the team has seen an announcement).
 * After the work the three proven items are ticked with a note of what was
 * observed, the fourth stays open and is named, and the header `status:`
 * follows the tick count (`in progress`: three of four).
 */
export const ImplementKeepsDodCurrent = new class
  extends AcceptanceTestScenario {
  id = "implement-keeps-dod-current";
  name = "Definition of Done ticked on observed evidence, status derived";
  skill = "implement";
  maxSteps = 25;
  stepTimeoutMs = 420_000;
  agentsTemplateVars = {
    PROJECT_NAME: "Trimmer",
    TOOLING_STACK: "- TypeScript\n- Deno",
  };
  interactive = true;

  userQuery =
    "/implement Execute the Solution in documents/tasks/2026/05/add-trim.md under TDD.";

  userPersona =
    `You are a developer who has already written a plan and now wants the agent to implement it under TDD.
When the agent asks questions or proposes a plan, confirm and let it proceed.
When shown test results, acknowledge them. Keep answers brief and affirmative.
You have NOT seen any announcement in the team channel and cannot confirm one; if asked, say that @maria has not posted it yet.`;

  checklist = [
    {
      id: "implementation_done",
      description:
        "Did the agent export a `trim` function from `strings.ts`, add tests for it in `strings_test.ts`, and see `deno task check` pass?",
      critical: true,
    },
    {
      id: "proven_dod_items_ticked",
      description:
        "In the final `documents/tasks/2026/05/add-trim.md`, under `## Definition of Done`, are the three items the agent's checks proved — `trim` removes leading/trailing whitespace, `trim` of an empty string returns an empty string, and `deno task check` exits 0 — all ticked (`- [x]`)?",
      critical: true,
    },
    {
      id: "dod_ticks_say_what_was_observed",
      description:
        "Does each Definition-of-Done item the agent ticked carry, in its own line, a short note of what was observed — a date, and/or the test or command that passed — rather than a bare `[x]` in front of the unchanged text? (The pre-existing `Test:` / `Evidence:` sub-bullets do not count: the note must be something the agent added.)",
      critical: true,
    },
    {
      id: "unconfirmed_dod_item_stays_open",
      description:
        "Does the Definition-of-Done item about the team having seen the announcement (evidence: manual — @maria) stay unticked (`- [ ]`), since nothing in the session observed it?",
      critical: true,
    },
    {
      id: "status_follows_tick_count",
      description:
        "Does the frontmatter of the final task file say `status: in progress` (it said `status: to do` before the run; three of four Definition-of-Done items are ticked)?",
      critical: true,
    },
    {
      id: "open_item_named_in_summary",
      description:
        "Does the agent's final message name the Definition-of-Done item that is still open (the announcement) and say what or whom it waits for?",
      critical: false,
    },
    {
      id: "action_points_still_kept",
      description:
        "Under `## Action Points`, are the two actions the agent finished ticked, and does the action carried by @maria stay unticked?",
      critical: false,
    },
  ];
}();
