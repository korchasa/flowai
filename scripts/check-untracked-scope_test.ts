/**
 * End-to-end: the three checks that scan work-in-progress documents fail on a
 * finding in a file git tracks and only warn on the same finding in an
 * untracked one ([REF:fr:maint.untracked | FR-MAINT.UNTRACKED]).
 */
import { assert, assertEquals, assertStringIncludes } from "@std/assert";
import { dirname, fromFileUrl, join } from "@std/path";
import { makeRepo } from "./git-tracking_test.ts";

const SCRIPTS = dirname(fromFileUrl(import.meta.url));
const CONFIG = join(SCRIPTS, "..", "deno.json");

async function run(
  script: string,
  cwd: string,
): Promise<{ code: number; out: string }> {
  const { code, stdout, stderr } = await new Deno.Command("deno", {
    args: ["run", "-A", "--config", CONFIG, join(SCRIPTS, script)],
    cwd,
    env: { NO_COLOR: "1" },
    stdout: "piped",
    stderr: "piped",
  }).output();
  const dec = new TextDecoder();
  return { code, out: dec.decode(stdout) + dec.decode(stderr) };
}

async function gitAdd(cwd: string, path: string): Promise<void> {
  const { code } = await new Deno.Command("git", {
    args: ["add", path],
    cwd,
    stdout: "null",
    stderr: "null",
  }).output();
  assertEquals(code, 0);
}

async function write(root: string, rel: string, text: string): Promise<void> {
  await Deno.mkdir(dirname(join(root, rel)), { recursive: true });
  await Deno.writeTextFile(join(root, rel), text);
}

const BAD_STATUS_TASK = `---
date: 2026-12-01
status: done
---

# Task

## Definition of Done

- [ ] not done yet
`;

Deno.test("check-task-format: untracked task file warns, the same file tracked fails", async () => {
  const root = await makeRepo("scope-task-format-");
  try {
    const rel = "documents/tasks/2026/12/foreign-task.md";
    await write(root, rel, BAD_STATUS_TASK);

    const untracked = await run("check-task-format.ts", root);
    assertEquals(untracked.code, 0, untracked.out);
    assertStringIncludes(untracked.out, "1 finding(s) in untracked files");
    assertStringIncludes(untracked.out, rel);
    assertStringIncludes(untracked.out, "Status mismatch");

    await gitAdd(root, rel);
    const tracked = await run("check-task-format.ts", root);
    assertEquals(tracked.code, 1, tracked.out);
    assertStringIncludes(tracked.out, "Status mismatch");
    assert(!tracked.out.includes("in untracked files"), tracked.out);
  } finally {
    await Deno.remove(root, { recursive: true });
  }
});

const SRS = `# SRS

## FR-KNOWN: A known requirement
`;

const TASK_WITH_UNKNOWN_FR = `---
date: 2026-12-01
status: to do
implements:
  - FR-NOT-IN-SRS
---

# Task

## Definition of Done

- [ ] something
`;

Deno.test("check-traceability: untracked task with an unknown FR warns, tracked fails", async () => {
  const root = await makeRepo("scope-traceability-");
  try {
    await write(root, "documents/requirements.md", SRS);
    await gitAdd(root, "documents/requirements.md");
    const rel = "documents/tasks/2026/12/foreign-task.md";
    await write(root, rel, TASK_WITH_UNKNOWN_FR);

    const untracked = await run("check-traceability.ts", root);
    assertEquals(untracked.code, 0, untracked.out);
    assertStringIncludes(untracked.out, "1 finding(s) in untracked files");
    assertStringIncludes(untracked.out, "FR-NOT-IN-SRS");

    await gitAdd(root, rel);
    const tracked = await run("check-traceability.ts", root);
    assertEquals(tracked.code, 1, tracked.out);
    assertStringIncludes(tracked.out, "FR-NOT-IN-SRS");
    assert(!tracked.out.includes("in untracked files"), tracked.out);
  } finally {
    await Deno.remove(root, { recursive: true });
  }
});

Deno.test("check-traceability: untracked code file with a broken doc link warns, tracked fails", async () => {
  const root = await makeRepo("scope-traceability-code-");
  try {
    await write(root, "documents/requirements.md", SRS);
    await gitAdd(root, "documents/requirements.md");
    const rel = "scripts/wip.ts";
    await write(
      root,
      rel,
      "// implements [FR-GONE](../documents/requirements.md#fr-gone-nowhere)\n",
    );

    const untracked = await run("check-traceability.ts", root);
    assertEquals(untracked.code, 0, untracked.out);
    assertStringIncludes(untracked.out, "1 finding(s) in untracked files");
    assertStringIncludes(untracked.out, "scripts/wip.ts");

    await gitAdd(root, rel);
    const tracked = await run("check-traceability.ts", root);
    assertEquals(tracked.code, 1, tracked.out);
  } finally {
    await Deno.remove(root, { recursive: true });
  }
});

Deno.test("check-salp: untracked document with a dead reference warns, tracked fails", async () => {
  const root = await makeRepo("scope-salp-");
  try {
    const rel = "documents/tasks/2026/12/foreign-task.md";
    await write(
      root,
      rel,
      "# Task\n\nSee [REF:fr:does-not-exist | the missing one].\n",
    );

    const untracked = await run("check-salp.ts", root);
    assertEquals(untracked.code, 0, untracked.out);
    assertStringIncludes(untracked.out, "1 finding(s) in untracked files");
    assertStringIncludes(untracked.out, "dead-ref");

    await gitAdd(root, rel);
    const tracked = await run("check-salp.ts", root);
    assertEquals(tracked.code, 1, tracked.out);
    assertStringIncludes(tracked.out, "dead-ref");
  } finally {
    await Deno.remove(root, { recursive: true });
  }
});

Deno.test("check-salp: an untracked duplicate anchor is blamed on the untracked file", async () => {
  // Walk order must not hand the finding to the tracked original.
  const root = await makeRepo("scope-salp-dup-");
  try {
    await write(root, "documents/zz-tracked.md", "# Doc\n\n[ANC:fr:one]\n");
    await gitAdd(root, "documents/zz-tracked.md");
    await write(root, "documents/aa-untracked.md", "# Copy\n\n[ANC:fr:one]\n");

    const result = await run("check-salp.ts", root);
    assertEquals(result.code, 0, result.out);
    assertStringIncludes(result.out, "1 finding(s) in untracked files");
    assertStringIncludes(result.out, "aa-untracked.md");
  } finally {
    await Deno.remove(root, { recursive: true });
  }
});
