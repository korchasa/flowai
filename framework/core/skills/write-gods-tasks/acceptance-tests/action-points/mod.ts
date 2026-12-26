import { AcceptanceTestScenario } from "@acceptance-tests/types.ts";

/**
 * FR-DOC-TASK-ACTION-POINTS: a task written up in the accepted format carries
 * `## Action Points` — a numbered checkbox list of the concrete actions that
 * lead to the Definition of Done. The decided work includes one action carried
 * by someone else, which the list must name.
 *
 * Two corrections of 2026-12-26, after two red runs. The query named a token
 * bucket of 100 with "429 for everything above 100", which no such bucket meets
 * (a full bucket plus a minute of refill lets about 200 through), so an agent
 * that stopped to ask was right; the algorithm is no longer named. The coverage
 * item demanded the limit inside an action point, while the skill leaves the
 * granularity of the list to its author.
 */
export const WriteGodsTasksActionPointsBench = new class
  extends AcceptanceTestScenario {
  id = "write-gods-tasks-action-points";
  name = "Written task carries action points";
  skill = "write-gods-tasks";
  agentsTemplateVars = {
    PROJECT_NAME: "PublicApi",
  };

  userQuery =
    "/write-gods-tasks Write up this decided task as a task file. Our public HTTP API has no rate limiting, and last week one client sent 40k requests per minute and took it down. We agreed: a rate-limiting middleware in the API service, 100 requests per minute per API key, counters kept in the Redis we already run, HTTP 429 with a Retry-After header above the limit. Maria from ops will switch the Redis eviction policy to volatile-lru before we deploy. Done means a load test at 1000 requests per minute from one key gets 429 for everything above 100, and other keys are unaffected.";

  checklist = [
    {
      id: "has_action_points_section",
      description:
        "Does the written task file contain a `## Action Points` section holding a numbered list of checkbox items (`1. [ ]`, `2. [ ]`, ...)?",
      critical: true,
    },
    {
      id: "action_points_cover_the_work",
      description:
        "Is every action the Solution describes carried by some action point — at least building the rate-limiting middleware, the load test and the Redis policy change? How fine the points are is the author's call: one point may cover several Solution steps, and a detail of an action (the limit value, the status code, where the counters live) that the Solution or the Definition of Done records does not have to be repeated in the list. An action that has no point at all fails.",
      critical: true,
    },
    {
      id: "delegated_action_names_owner",
      description:
        "Is the Redis eviction-policy change listed as an action point that names Maria (or ops) as the one who carries it?",
      critical: true,
    },
    {
      id: "nothing_ticked_yet",
      description:
        "Are all action points unticked (`[ ]`), since none of the work has been done yet?",
      critical: false,
    },
    {
      id: "gods_sections_kept",
      description:
        "Does the task still contain the Goal, Overview, Definition of Done and Solution sections?",
      critical: false,
    },
  ];
}();
