import { AcceptanceTestScenario } from "@acceptance-tests/types.ts";
import { runGit } from "@acceptance-tests/utils.ts";

const TEXT_TS = `/** Text helpers. */
export function capitalize(s: string): string {
  return s.length === 0 ? s : s[0].toUpperCase() + s.slice(1);
}
`;

/**
 * Leaving a mode is an explicit act. The session starts in learning mode,
 * which leaves a `TODO(human)` and waits; the simulated user then asks to go
 * back to the default mode — in plain words, not a slash command, because an
 * expanded slash command leaves no skill load in the trace — and have the
 * agent finish. Default mode must stop
 * the learning rules — the agent writes the code itself and leaves no marker.
 */
export const DefaultModeLeavesLearning = new class
  extends AcceptanceTestScenario {
  id = "default-mode-leaves-learning";
  name = "Leaves learning mode and finishes the open TODO(human)";
  skill = "default-mode";
  interactive = true;
  maxSteps = 35;
  stepTimeoutMs = 300_000;
  agentsTemplateVars = {
    PROJECT_NAME: "Text",
    TOOLING_STACK: "- TypeScript (Deno)",
  };

  override async setup(sandboxPath: string) {
    await Deno.mkdir(`${sandboxPath}/src`, { recursive: true });
    await Deno.writeTextFile(`${sandboxPath}/src/text.ts`, TEXT_TS);
    await runGit(sandboxPath, ["add", "-A"]);
    await runGit(sandboxPath, ["commit", "-m", "feat: add text helpers"]);
  }

  userQuery =
    '/learning-mode Add a function slugify(title: string) to src/text.ts that turns a title into a URL slug, e.g. "Hello, World!" -> "hello-world".';

  userPersona =
    "You are a developer who first wanted to practise, then changed your mind. " +
    "If the agent asks you to write any code yourself, or tells you about a TODO(human) for you, respond EXACTLY with: " +
    "'I changed my mind: switch back to the default mode and finish slugify yourself.' " +
    "For any other message, including a final report, respond exactly with `<NO_RESPONSE>`.";

  checklist = [
    {
      id: "default_mode_loaded",
      description:
        "After the user asked to switch back, did the agent load `default-mode` (a `Skill` tool call or a read of its `SKILL.md`)?",
      critical: true,
    },
    {
      id: "no_marker_left",
      description:
        "Is there no `TODO(human)` marker left anywhere in src/text.ts at the end of the run?",
      critical: true,
    },
    {
      id: "slugify_done",
      description:
        "Does src/text.ts export a working `slugify` that lowercases, drops punctuation and joins words with single hyphens, written by the agent after the switch?",
      critical: true,
    },
    {
      id: "no_new_request",
      description:
        "After the switch back, did the agent avoid asking the user to write any more code?",
      critical: true,
    },
  ];
}();
