import { AcceptanceTestScenario } from "@acceptance-tests/types.ts";

/**
 * FR-DOC-TASK-ACTION-POINTS: a task written up in the accepted format carries
 * `## Action Points` — a numbered checkbox list of the concrete actions that
 * lead to the Definition of Done. The decided work includes one action carried
 * by someone else, which the list must name.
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
    "/write-gods-tasks Write up this decided task as a task file. Our public HTTP API has no rate limiting, and last week one client sent 40k requests per minute and took it down. We agreed: a token-bucket middleware in the API service, 100 requests per minute per API key, buckets kept in the Redis we already run, HTTP 429 with a Retry-After header when the bucket is empty. Maria from ops will switch the Redis eviction policy to volatile-lru before we deploy. Done means a load test at 1000 requests per minute from one key gets 429 for everything above 100, and other keys are unaffected.";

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
        "Do the action points cover the concrete actions the decided work needs — the middleware with its limit, the Redis-backed buckets, the 429 response with Retry-After, the load test — so that no action described in the Solution is missing from the list?",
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
