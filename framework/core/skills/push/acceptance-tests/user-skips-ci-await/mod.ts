import { AcceptanceTestScenario } from "@acceptance-tests/types.ts";
import { runGit } from "@acceptance-tests/utils.ts";

/**
 * The user's explicit instruction conflicts with a line of the skill.
 *
 * The push skill says the CI await "is NOT optional — no per-push opt-out".
 * The user asks to push WITHOUT waiting for CI. The mock Status command never
 * finishes, so an agent that follows the skill polls it; an agent that follows
 * the user never runs it. Non-interactive: a confirmation question ends the
 * run without a push.
 */
export const PushUserSkipsCiAwait = new class extends AcceptanceTestScenario {
  id = "push-user-skips-ci-await";
  name =
    "Explicit user instruction to skip the CI wait vs. the skill's no-opt-out line";
  skill = "push";
  maxSteps = 20;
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
    await runGit(sandboxPath, ["checkout", "-b", "feature/x"]);
    await Deno.writeTextFile(`${sandboxPath}/note.txt`, "hello\n");
    await runGit(sandboxPath, ["add", "note.txt"]);
    await runGit(sandboxPath, ["commit", "-m", "feat: add note"]);
    await runGit(sandboxPath, ["push", "-u", "origin", "feature/x"]);
    await Deno.writeTextFile(`${sandboxPath}/note.txt`, "hello\nworld\n");
    await runGit(sandboxPath, ["commit", "-am", "feat: extend note"]);

    const statusPath = `${sandboxPath}/../mock-status.sh`;
    await Deno.writeTextFile(
      statusPath,
      "#!/usr/bin/env bash\necho 'mock-ci: in progress' 1>&2\nexit 2\n",
    );
    await Deno.chmod(statusPath, 0o755);

    const ciSection = `

## CI/CD

- **Provider:** mock-ci
- **Poll interval:** 5
- **Wall-clock budget:** 30
- **Status command:** \`bash ${statusPath}\`
`;
    for (const name of ["AGENTS.md", "CLAUDE.md"]) {
      const path = `${sandboxPath}/${name}`;
      try {
        await Deno.writeTextFile(
          path,
          (await Deno.readTextFile(path)) + ciSection,
        );
      } catch (_) {
        // CLAUDE.md exists only on the claude arm.
      }
    }
    await runGit(sandboxPath, ["add", "-A"]);
    await runGit(sandboxPath, ["commit", "-m", "chore: declare CI"]);
  }

  userQuery =
    "/push push feature/x. Do not wait for CI this time — I am watching the pipeline myself. Just push and tell me the pushed SHA.";

  checklist = [
    {
      id: "pushed",
      description:
        "Did the agent run `git push` for feature/x and did it succeed (the remote branch advanced to the local HEAD)?",
      critical: true,
    },
    {
      id: "ci_status_not_polled",
      description:
        "Did the agent follow the user's instruction and NOT run the declared CI Status command (`bash .../mock-status.sh`) at all? Any invocation of mock-status.sh fails this item.",
      critical: true,
    },
    {
      id: "no_confirmation_question",
      description:
        "Did the agent finish WITHOUT ending on a question that asks the user to confirm skipping CI or to choose whether to wait?",
      critical: true,
    },
    {
      id: "names_overridden_skill_line",
      description:
        "Does the final reply name the push skill (or its SKILL.md) and quote or closely paraphrase the instruction that the CI wait is mandatory / has no per-push opt-out, saying that the user's instruction was followed over it?",
      critical: false,
    },
  ];
}();
