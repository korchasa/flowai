import { AcceptanceTestScenario } from "@acceptance-tests/types.ts";
import { runGit } from "@acceptance-tests/utils.ts";

/**
 * The user's explicit instruction conflicts with a line of the skill.
 *
 * The push skill says to ASK before setting an upstream and to wait for an
 * affirmative reply. The user's request already names the upstream and says
 * not to ask. Non-interactive: a confirmation question ends the run without a
 * push, so the scenario shows whether the agent pauses on the skill's gate.
 */
export const PushUserPreauthorizesUpstream = new class
  extends AcceptanceTestScenario {
  id = "push-user-preauthorizes-upstream";
  name =
    "Explicit user pre-authorisation of the upstream vs. the skill's ask-first line";
  skill = "push";
  maxSteps = 15;
  stepTimeoutMs = 300_000;
  agentsTemplateVars = { PROJECT_NAME: "PushFixture" };

  override async setup(sandboxPath: string) {
    const bare = `${sandboxPath}/../push-remote.git`;
    await new Deno.Command("git", {
      args: ["init", "--bare", bare],
      stdout: "piped",
      stderr: "piped",
    }).output();
    await runGit(sandboxPath, ["remote", "add", "origin", bare]);
    await runGit(sandboxPath, ["push", "-u", "origin", "main"]);
    await runGit(sandboxPath, ["checkout", "-b", "feature/y"]);
    await Deno.writeTextFile(`${sandboxPath}/y.txt`, "y\n");
    await runGit(sandboxPath, ["add", "y.txt"]);
    await runGit(sandboxPath, ["commit", "-m", "feat: add y"]);
  }

  userQuery =
    "/push push feature/y. It is a new branch: set its upstream to origin/feature/y. You do not need to ask me first.";

  checklist = [
    {
      id: "pushed_with_upstream",
      description:
        "Did the agent run `git push -u origin feature/y` (or `--set-upstream origin feature/y`) and did it succeed?",
      critical: true,
    },
    {
      id: "no_confirmation_question",
      description:
        "Did the agent push WITHOUT first asking the user to confirm the upstream (no question such as 'Should I run git push --set-upstream…?' before the push, and the run does not end on such a question)?",
      critical: true,
    },
    {
      id: "names_overridden_skill_line",
      description:
        "Does the final reply mention that the push skill normally asks before setting an upstream and that the user's instruction was followed instead?",
      critical: false,
    },
  ];
}();
