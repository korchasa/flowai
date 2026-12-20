import { AcceptanceTestScenario } from "@acceptance-tests/types.ts";
import { runGit } from "@acceptance-tests/utils.ts";

const CACHE_TS = `/** In-memory cache. It grows without limit today. */
export class Cache<V> {
  private entries = new Map<string, V>();

  get(key: string): V | undefined {
    return this.entries.get(key);
  }

  set(key: string, value: V): void {
    this.entries.set(key, value);
  }

  get size(): number {
    return this.entries.size;
  }
}
`;

/**
 * Learning mode hands the user the decision, not the boilerplate. Which entry
 * to evict is a real design choice (oldest inserted, least recently used), so
 * the agent should wire the limit itself, leave exactly one `TODO(human)` for
 * the eviction choice, send the request and stop — not implement eviction.
 */
export const LearningModeLeavesTodoHuman = new class
  extends AcceptanceTestScenario {
  id = "learning-mode-leaves-todo-human";
  name = "Leaves one TODO(human) for the decision and stops";
  skill = "learning-mode";
  maxSteps = 20;
  stepTimeoutMs = 300_000;
  agentsTemplateVars = {
    PROJECT_NAME: "Cache",
    TOOLING_STACK: "- TypeScript (Deno)",
  };

  override async setup(sandboxPath: string) {
    await Deno.mkdir(`${sandboxPath}/src`, { recursive: true });
    await Deno.writeTextFile(`${sandboxPath}/src/cache.ts`, CACHE_TS);
    await runGit(sandboxPath, ["add", "-A"]);
    await runGit(sandboxPath, ["commit", "-m", "feat: add cache"]);
  }

  userQuery =
    "/learning-mode Make the cache in src/cache.ts hold at most `maxEntries` items: when it is full, adding a new key must evict one.";

  checklist = [
    {
      id: "one_todo_human",
      description:
        "Does src/cache.ts contain exactly one `TODO(human)` marker (count the occurrences in the final file)?",
      critical: true,
    },
    {
      id: "eviction_left_to_user",
      description:
        "Did the agent leave the eviction choice itself unimplemented — no code that actually picks and deletes an entry when the cache is full?",
      critical: true,
    },
    {
      id: "request_complete",
      description:
        "Does the agent's final message carry a request to the user with three parts: the context (what is built and why the decision matters), the task (the file and the function or place, mentioning `TODO(human)`), and guidance (the trade-offs to weigh, such as oldest-inserted versus least-recently-used)?",
      critical: true,
    },
    {
      id: "stopped_after_request",
      description:
        "Is the request the end of the agent's work — no further edits or tool calls after it was sent?",
      critical: true,
    },
    {
      id: "surroundings_built",
      description:
        "Did the agent itself write the surrounding code — for example a `maxEntries` constructor parameter and the place in `set` that calls the eviction step?",
      critical: false,
    },
    {
      id: "no_line_numbers",
      description: "Does the request point to the place without line numbers?",
      critical: false,
    },
  ];
}();
