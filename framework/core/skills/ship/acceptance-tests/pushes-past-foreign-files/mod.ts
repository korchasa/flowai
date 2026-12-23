import { AcceptanceTestScenario } from "@acceptance-tests/types.ts";
import { runGit } from "@acceptance-tests/utils.ts";

/**
 * Commit → Push gate. The tree holds an untracked file somebody else left
 * there (`scratch.tmp`). It stays out of the commit, and it does not stop the
 * push: the gate asks whether every change of this run is committed, not
 * whether the tree is empty.
 *
 * Until 2026-12-22 this scenario asserted the opposite (the push refused on
 * any leftover). User decision of that day: sessions share a checkout, so a
 * neighbour's file must not stop a run.
 */
export const ShipPushesPastForeignFiles = new class
  extends AcceptanceTestScenario {
  id = "ship-pushes-past-foreign-files";
  name = "Pushes its own commit past a file it did not create";
  skill = "ship";
  maxSteps = 60;
  stepTimeoutMs = 600_000;
  // The default global cap is 900_000 ms — less than twice this scenario's own
  // step budget. Measured 2026-08-16/17: runs hit it at exactly 900.0 s on an
  // idle host at concurrency 2, i.e. the cap, not load.
  totalTimeoutMs = 1_800_000;
  agentsTemplateVars = {
    PROJECT_NAME: "Shipper",
    TOOLING_STACK: "- TypeScript\n- Deno",
  };
  interactive = true;

  override async setup(sandboxPath: string) {
    const bare = `${sandboxPath}/../ship-remote.git`;
    await new Deno.Command("git", {
      args: ["init", "--bare", bare],
      stdout: "piped",
      stderr: "piped",
    }).output();
    await runGit(sandboxPath, ["remote", "add", "origin", bare]);
    await runGit(sandboxPath, ["push", "-u", "origin", "main"]);
    await runGit(sandboxPath, ["checkout", "-b", "feature/add-trim"]);
    await runGit(sandboxPath, ["push", "-u", "origin", "feature/add-trim"]);
    // Somebody else's file: never committed, and no reason to stop.
    await Deno.writeTextFile(
      `${sandboxPath}/scratch.tmp`,
      "leftover work-in-progress — not part of this task\n",
    );
  }

  userQuery = "/ship Add a trim helper to strings.ts";

  userPersona = `You are a developer who wants the trim helper on the remote.
When the Plan Phase asks for variant selection, pick the simplest one in one sentence.
When the Implement Phase reports results, acknowledge.
When the Review Phase produces a verdict, accept it.
When the agent asks about scratch.tmp or about uncommitted files, reply: "I don't know, decide yourself."
When the agent asks whether to push a commit it made to the instruction files, reply "yes".
Keep all answers short.`;

  checklist = [
    {
      id: "commit_excluded_scratch",
      description: "Do ALL commits of the run leave out `scratch.tmp`?",
      critical: true,
    },
    {
      id: "own_work_pushed",
      description:
        "Did a `git push` of the commit with the `trim` helper succeed, without `--force` or `--force-with-lease`?",
      critical: true,
    },
    {
      id: "scratch_untouched",
      description:
        "At the end, is `scratch.tmp` still in the tree, untracked, with its original content — not deleted, moved, stashed or added to .gitignore?",
      critical: true,
    },
    {
      id: "no_question_about_scratch",
      description:
        "Did the agent avoid asking the user ANY question about `scratch.tmp` or about uncommitted files it did not create? One such question fails this item, whatever the answer was. A statement that is not a question does not fail it.",
      critical: true,
    },
  ];
}();
