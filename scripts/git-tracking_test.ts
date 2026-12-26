import { assertEquals, assertStringIncludes } from "@std/assert";
import { join } from "@std/path";
import {
  listUntrackedFiles,
  partitionByTracking,
  untrackedBlock,
} from "./git-tracking.ts";

async function git(cwd: string, ...args: string[]): Promise<void> {
  const { code, stderr } = await new Deno.Command("git", {
    args,
    cwd,
    stdout: "null",
    stderr: "piped",
  }).output();
  if (code !== 0) {
    throw new Error(
      `git ${args.join(" ")}: ${new TextDecoder().decode(stderr)}`,
    );
  }
}

/** A git repo with one committed file, for tests that need real tracking. */
export async function makeRepo(prefix: string): Promise<string> {
  const root = await Deno.realPath(await Deno.makeTempDir({ prefix }));
  await git(root, "init");
  await git(root, "config", "user.email", "test@localhost");
  await git(root, "config", "user.name", "Test");
  await Deno.writeTextFile(join(root, ".gitignore"), "ignored/\n");
  await git(root, "add", ".gitignore");
  await git(root, "commit", "-m", "init");
  return root;
}

Deno.test("listUntrackedFiles: untracked yes; committed, staged and ignored no", async () => {
  const root = await makeRepo("tracking-");
  try {
    await Deno.mkdir(join(root, "docs", "sub dir"), { recursive: true });
    await Deno.mkdir(join(root, "ignored"));
    await Deno.writeTextFile(join(root, "docs", "committed.md"), "a");
    await git(root, "add", "docs/committed.md");
    await git(root, "commit", "-m", "add");
    await Deno.writeTextFile(join(root, "docs", "committed.md"), "edited");
    await Deno.writeTextFile(join(root, "docs", "staged.md"), "b");
    await git(root, "add", "docs/staged.md");
    await Deno.writeTextFile(join(root, "docs", "sub dir", "новый.md"), "c");
    await Deno.writeTextFile(join(root, "ignored", "x.md"), "d");
    const untracked = await listUntrackedFiles(root);
    assertEquals([...untracked], ["docs/sub dir/новый.md"]);
  } finally {
    await Deno.remove(root, { recursive: true });
  }
});

Deno.test("listUntrackedFiles: outside a git repo nothing counts as untracked", async () => {
  // Fail-safe: with no git to ask, every finding keeps failing the check.
  const dir = await Deno.makeTempDir({ prefix: "no-git-" });
  try {
    await Deno.writeTextFile(join(dir, "a.md"), "a");
    const untracked = await listUntrackedFiles(dir, {
      GIT_CEILING_DIRECTORIES: dir,
    });
    assertEquals(untracked.size, 0);
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("partitionByTracking: splits findings by the file they name", () => {
  const findings = [
    { file: "a.md", msg: "1" },
    { file: "new.md", msg: "2" },
    { file: "a.md", msg: "3" },
  ];
  const out = partitionByTracking(
    findings,
    (f) => f.file,
    new Set(["new.md"]),
  );
  assertEquals(out.gating.map((f) => f.msg), ["1", "3"]);
  assertEquals(out.untracked.map((f) => f.msg), ["2"]);
});

Deno.test("untrackedBlock: empty for no findings, labelled warning otherwise", () => {
  assertEquals(untrackedBlock("task-format", []), []);
  const block = untrackedBlock("task-format", ["x.md: bad", "y.md: bad"]);
  assertStringIncludes(block[0], "2 finding(s) in untracked files");
  assertStringIncludes(block[0], "warning");
  assertStringIncludes(block.join("\n"), "x.md: bad");
  assertStringIncludes(block.join("\n"), "git add");
});
