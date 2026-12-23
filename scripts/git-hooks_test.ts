// [REF:fr:leak-guard | FR-LEAK-GUARD]
import { assertEquals, assertStringIncludes } from "@std/assert";
import { dirname, fromFileUrl, join } from "@std/path";

const HOOKS = join(dirname(fromFileUrl(import.meta.url)), "git-hooks");
const RULES = `[[rules]]
id = "work"
description = "work data"
regex = '''zebra-prod'''
`;

/** CI runners have no gitleaks; there the cases that need a real scan are reported as ignored. */
const hasGitleaks = await new Deno.Command("sh", {
  args: ["-c", "command -v gitleaks"],
  stdout: "null",
}).output().then((r) => r.success);

async function run(
  cwd: string,
  args: string[],
  env: Record<string, string> = {},
) {
  const out = await new Deno.Command("git", { args, cwd, env }).output();
  const text = new TextDecoder();
  return {
    code: out.code,
    log: text.decode(out.stdout) + text.decode(out.stderr),
  };
}

async function git(cwd: string, ...args: string[]) {
  const r = await run(cwd, args);
  if (r.code !== 0) throw new Error(`git ${args.join(" ")}: ${r.log}`);
}

/** A repository with both hooks installed, an ignored rule file and a bare remote. */
async function withRepo(
  body: (repo: string) => Promise<void>,
  { rules = true } = {},
) {
  const root = await Deno.makeTempDir({ prefix: "leak-guard-" });
  try {
    const repo = join(root, "repo");
    await new Deno.Command("git", {
      args: ["init", "--bare", "remote.git"],
      cwd: root,
    }).output();
    await new Deno.Command("git", {
      args: ["init", "-b", "main", repo],
      cwd: root,
    }).output();
    await git(repo, "config", "user.email", "test@localhost");
    await git(repo, "config", "user.name", "Test");
    await git(repo, "config", "core.hooksPath", join(repo, ".git", "hooks"));
    await git(repo, "remote", "add", "origin", join(root, "remote.git"));
    await Deno.writeTextFile(join(repo, ".gitignore"), "/.gitleaks.toml\n");
    await git(repo, "add", ".");
    await git(repo, "commit", "-m", "init");
    await git(repo, "push", "origin", "main");
    for (const hook of ["pre-commit", "pre-push"]) {
      await Deno.copyFile(join(HOOKS, hook), join(repo, ".git", "hooks", hook));
      await Deno.chmod(join(repo, ".git", "hooks", hook), 0o755);
    }
    if (rules) await Deno.writeTextFile(join(repo, ".gitleaks.toml"), RULES);
    await body(repo);
  } finally {
    await Deno.remove(root, { recursive: true });
  }
}

async function stage(repo: string, text: string) {
  await Deno.writeTextFile(join(repo, "note.md"), text);
  await git(repo, "add", "note.md");
}

Deno.test("leak guard: a missing rule file blocks the commit and the push", async () => {
  await withRepo(async (repo) => {
    await stage(repo, "clean\n");
    const commit = await run(repo, ["commit", "-m", "note"]);
    assertEquals(commit.code, 1);
    assertStringIncludes(commit.log, ".gitleaks.toml is missing");

    await git(repo, "commit", "--no-verify", "-m", "note");
    const push = await run(repo, ["push", "origin", "main"]);
    assertEquals(push.code, 1);
    assertStringIncludes(push.log, ".gitleaks.toml is missing");
  }, { rules: false });
});

Deno.test("leak guard: the rule file itself cannot be committed", async () => {
  await withRepo(async (repo) => {
    await git(repo, "add", "-f", ".gitleaks.toml");
    const r = await run(repo, ["commit", "-m", "rules"]);
    assertEquals(r.code, 1);
    assertStringIncludes(r.log, "must stay out of git");
  });
});

Deno.test("leak guard: a missing gitleaks blocks the commit", async () => {
  await withRepo(async (repo) => {
    await stage(repo, "clean\n");
    const r = await run(repo, ["commit", "-m", "note"], {
      PATH: "/usr/bin:/bin",
    });
    assertEquals(r.code, 1);
    assertStringIncludes(r.log, "gitleaks is not in PATH");
  });
});

Deno.test({
  name: "leak guard: work data blocks a commit, clean text passes",
  ignore: !hasGitleaks,
  fn: () =>
    withRepo(async (repo) => {
      await stage(repo, "seen on zebra-prod\n");
      const bad = await run(repo, ["commit", "-m", "note"]);
      assertEquals(bad.code, 1);
      assertStringIncludes(bad.log, "note.md");
      assertEquals(
        bad.log.includes("zebra-prod"),
        false,
        "the match is redacted",
      );

      await stage(repo, "seen on one environment\n");
      assertEquals((await run(repo, ["commit", "-m", "note"])).code, 0);
      assertEquals((await run(repo, ["push", "origin", "main"])).code, 0);
    }),
});

Deno.test({
  name:
    "leak guard: a commit from a linked worktree uses the rules of the main checkout",
  ignore: !hasGitleaks,
  fn: () =>
    withRepo(async (repo) => {
      const tree = join(dirname(repo), "tree");
      await git(repo, "worktree", "add", tree, "-b", "side");
      await stage(tree, "seen on zebra-prod\n");
      const r = await run(tree, ["commit", "-m", "note"]);
      assertEquals(r.code, 1);
      assertStringIncludes(r.log, "hold a secret or work data");
    }),
});

Deno.test({
  name:
    "leak guard: a push is blocked by a file or a message of an unpushed commit",
  ignore: !hasGitleaks,
  fn: () =>
    withRepo(async (repo) => {
      await stage(repo, "seen on zebra-prod\n");
      await git(repo, "commit", "--no-verify", "-m", "note");
      // Removed again in the next commit: the text would still reach the remote.
      await stage(repo, "clean\n");
      await git(repo, "commit", "--no-verify", "-m", "clean");
      const file = await run(repo, ["push", "origin", "main"]);
      assertEquals(file.code, 1);
      assertStringIncludes(file.log, "a commit of refs/heads/main holds");

      await git(repo, "reset", "--hard", "origin/main");
      await git(repo, "commit", "--allow-empty", "-m", "fix zebra-prod");
      const message = await run(repo, ["push", "origin", "main"]);
      assertEquals(message.code, 1);
      assertStringIncludes(
        message.log,
        "a commit message of refs/heads/main holds",
      );
    }),
});

Deno.test({
  name:
    "leak guard: published history and a branch deletion do not block a push",
  ignore: !hasGitleaks,
  fn: () =>
    withRepo(async (repo) => {
      await stage(repo, "seen on zebra-prod\n");
      await git(repo, "commit", "--no-verify", "-m", "note");
      await git(repo, "push", "--no-verify", "origin", "main");
      await git(repo, "commit", "--allow-empty", "-m", "next");
      assertEquals((await run(repo, ["push", "origin", "main:side"])).code, 0);
      assertEquals((await run(repo, ["push", "origin", ":side"])).code, 0);
    }),
});
