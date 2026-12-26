import { assert, assertEquals, assertRejects } from "@std/assert";
import { assertStringIncludes } from "@std/assert";
import { join } from "@std/path";
import {
  branchVerdicts,
  causeLines,
  classifyFailure,
  type FailureCause,
  resolveBase,
  runScenarios,
  sweepFailures,
  triageFailures,
  withBaseWorktree,
} from "./triage.ts";
import {
  appendVerdicts,
  journalPath,
  readVerdicts,
  type VerdictRecord,
} from "./verdicts.ts";

const P = "passed" as const, F = "failed" as const, I = "infra" as const;

function rec(extra: Partial<VerdictRecord>): VerdictRecord {
  return {
    recordedAt: "2026-12-26T00:00:00.000Z",
    scenarioId: "s",
    ide: "claude",
    agentModel: "m",
    inputsKey: "k",
    run: "r",
    verdict: F,
    reason: "item",
    ...extra,
  };
}

Deno.test("classifyFailure: the four causes and the two open outcomes", () => {
  const cases: [string, Parameters<typeof classifyFailure>[0], string][] = [
    [
      "fails every time, base passes",
      { branch: [F, F, F, F], base: [P] },
      "new",
    ],
    ["no such scenario on the base", { branch: [F, F], base: "absent" }, "new"],
    ["fails on both", { branch: [F, F], base: [F] }, "base"],
    ["both verdicts on one tree", { branch: [F, P, F], base: [] }, "unstable"],
    ["mixed wins over a red base", { branch: [F, P], base: [F] }, "unstable"],
    ["nothing measured", { branch: [I, I], base: [] }, "infra"],
    [
      "an aborted repeat is no verdict",
      { branch: [F, I, F], base: [P] },
      "new",
    ],
    ["one failure proves nothing yet", { branch: [F], base: [P] }, "undecided"],
    ["base never measured", { branch: [F, F], base: [] }, "undecided"],
    ["base aborted", { branch: [F, F], base: [I] }, "undecided"],
    ["changed since the sweep", { branch: [P, P, P], base: [] }, "passes-now"],
  ];
  for (const [name, evidence, expected] of cases) {
    assertEquals(classifyFailure(evidence), expected, name);
  }
});

Deno.test("sweepFailures: a scenario fails the sweep below the runner's own threshold", () => {
  const records = [
    rec({ scenarioId: "ok", verdict: P }),
    rec({ scenarioId: "bad", verdict: F }),
    rec({ scenarioId: "aborted", verdict: I }),
    rec({ scenarioId: "most", verdict: P }),
    rec({ scenarioId: "most", verdict: P }),
    rec({ scenarioId: "most", verdict: F }),
  ];
  assertEquals([...sweepFailures(records).keys()], ["bad", "aborted"]);
});

Deno.test("branchVerdicts: only the same inputs count, base runs never do", () => {
  const journal = [
    rec({ verdict: F }),
    rec({ verdict: P, inputsKey: "older-tree" }),
    rec({ verdict: P, base: "abc" }),
    rec({ verdict: P, scenarioId: "other" }),
    rec({ verdict: F }),
  ];
  assertEquals(branchVerdicts(journal, "s", "k"), [F, F]);
});

Deno.test("causeLines: groups by cause, counts passes, says what to run next", () => {
  const cause = (
    scenarioId: string,
    c: FailureCause["cause"],
    extra: Partial<FailureCause> = {},
  ): FailureCause => ({
    scenarioId,
    cause: c,
    branch: [F, F],
    base: [P],
    reason: "item_x",
    ...extra,
  });
  const text = causeLines([
    cause("u", "unstable", { branch: [F, P], base: [] }),
    cause("n", "new"),
    cause("i", "infra", { branch: [I], base: [], reason: "judge died" }),
    cause("q", "undecided", { base: [] }),
  ], "deno task acceptance-triage").join("\n");
  assert(text.indexOf("New on this branch (1)") < text.indexOf("Unstable (1)"));
  assertStringIncludes(text, "n — branch 0/2 passed, base 1/1 passed; item_x");
  assertStringIncludes(text, "u — branch 1/2 passed");
  assertStringIncludes(text, "deno task acceptance-tests --ids i");
  assertStringIncludes(text, "deno task acceptance-triage");
  assertEquals(causeLines([], "x"), []);
});

async function git(cwd: string, ...args: string[]): Promise<string> {
  const out = await new Deno.Command("git", { args, cwd }).output();
  if (!out.success) throw new Error(new TextDecoder().decode(out.stderr));
  return new TextDecoder().decode(out.stdout).trim();
}

/**
 * A repo with two commits whose `acceptance-tests` task stands in for the
 * runner at the process boundary: it honours `--ids`, `-n`, `--run-dir` and
 * `--list` and takes its verdict from a committed file, so which TREE it ran
 * in is visible in the result. No model is called.
 */
async function makeRunnerRepo(): Promise<{ root: string; base: string }> {
  const root = await Deno.realPath(
    await Deno.makeTempDir({ prefix: "triage-repo-" }),
  );
  await git(root, "init", "-b", "main");
  await git(root, "config", "user.email", "t@example.com");
  await git(root, "config", "user.name", "t");
  await Deno.writeTextFile(
    join(root, "deno.json"),
    JSON.stringify({ tasks: { "acceptance-tests": "deno run -A run.ts" } }),
  );
  await Deno.writeTextFile(
    join(root, "run.ts"),
    `const a = Deno.args; const v = (f) => a[a.indexOf(f) + 1];
if (a.includes("--list")) { console.log("s"); Deno.exit(0); }
const verdict = Deno.readTextFileSync("verdict.txt").trim();
if (verdict === "crash") Deno.exit(7);
Deno.mkdirSync(v("--run-dir"), { recursive: true });
let out = "";
for (const id of v("--ids").split(",")) for (let i = 0; i < Number(v("-n")); i++)
  out += JSON.stringify({ scenarioId: id, ide: v("-i"), agentModel: v("-m"), inputsKey: "k", run: "r", recordedAt: "t", verdict, reason: "" }) + "\\n";
Deno.writeTextFileSync(v("--run-dir") + "/results.jsonl", out);
Deno.exit(verdict === "passed" ? 0 : 1);
`,
  );
  await Deno.mkdir(join(root, ".acp-bridges"));
  await Deno.writeTextFile(join(root, ".gitignore"), ".acp-bridges/\n");
  await Deno.writeTextFile(join(root, "verdict.txt"), "passed");
  await git(root, "add", ".");
  await git(root, "commit", "-m", "base");
  const base = await git(root, "rev-parse", "HEAD");
  await git(root, "checkout", "-b", "topic");
  await Deno.writeTextFile(join(root, "verdict.txt"), "failed");
  await git(root, "commit", "-am", "break it");
  return { root, base };
}

const SETUP = { ide: "claude", agentModel: "m", parallel: 1 };

Deno.test("runScenarios + withBaseWorktree: the branch fails, the base passes, the worktree is gone", async () => {
  const { root, base } = await makeRunnerRepo();
  try {
    const branch = await runScenarios(root, ["s"], 3, join(root, "b"), SETUP);
    assertEquals(branch.map((r) => r.verdict), [F, F, F]);
    let tree = "";
    const onBase = await withBaseWorktree(root, base, async (dir) => {
      tree = dir;
      // The runner needs the gitignored bridge store of the calling checkout.
      assert((await Deno.stat(join(dir, ".acp-bridges"))).isDirectory);
      return await runScenarios(dir, ["s"], 1, join(root, "c"), SETUP);
    });
    assertEquals(onBase.map((r) => r.verdict), [P]);
    assertEquals((await git(root, "worktree", "list")).split("\n").length, 1);
    await assertRejects(() => Deno.stat(tree), Deno.errors.NotFound);
    // The bridge store is linked, so removing the worktree must not empty it.
    assert((await Deno.stat(join(root, ".acp-bridges"))).isDirectory);
  } finally {
    await Deno.remove(root, { recursive: true });
  }
});

Deno.test("runScenarios: a runner that leaves no verdicts is an error, not a clean result", async () => {
  const { root } = await makeRunnerRepo();
  try {
    await Deno.writeTextFile(join(root, "verdict.txt"), "crash");
    await assertRejects(
      () => runScenarios(root, ["s"], 1, join(root, "b"), SETUP),
      Error,
      "exit code 7",
    );
  } finally {
    await Deno.remove(root, { recursive: true });
  }
});

Deno.test("withBaseWorktree: a failing step still removes the worktree", async () => {
  const { root, base } = await makeRunnerRepo();
  try {
    await assertRejects(
      () => withBaseWorktree(root, base, () => Promise.reject(new Error("x"))),
      Error,
      "x",
    );
    assertEquals((await git(root, "worktree", "list")).split("\n").length, 1);
  } finally {
    await Deno.remove(root, { recursive: true });
  }
});

Deno.test("resolveBase: merge base of a ref; sameTree only for a clean checkout of it", async () => {
  const { root, base } = await makeRunnerRepo();
  try {
    assertEquals(await resolveBase(root, "main"), {
      sha: base,
      sameTree: false,
    });
    assertEquals(await resolveBase(root, "no-such-ref"), null);
    await git(root, "checkout", "main");
    assertEquals(await resolveBase(root, "main"), {
      sha: base,
      sameTree: true,
    });
    await Deno.writeTextFile(join(root, "verdict.txt"), "edited");
    assertEquals(await resolveBase(root, "main"), {
      sha: base,
      sameTree: false,
    });
  } finally {
    await Deno.remove(root, { recursive: true });
  }
});

Deno.test("triageFailures: repeats on the branch, one run on the base, base verdict remembered", async () => {
  const { root, base } = await makeRunnerRepo();
  try {
    await appendVerdicts(journalPath(root), [rec({})]);
    const run = (out: string, extra = {}) =>
      triageFailures({
        root,
        targets: [{ scenarioId: "s", inputsKey: "k", reason: "item" }],
        sweep: [rec({})],
        base: { sha: base, sameTree: false },
        runs: 2,
        fresh: false,
        outDir: join(root, out),
        ...SETUP,
        ...extra,
      });
    const [first] = await run("one");
    assertEquals(first.cause, "new");
    assertEquals([first.branch, first.base], [[F, F, F], [P]]);
    assertEquals(
      (await readVerdicts(journalPath(root))).filter((r) => r.base === base)
        .length,
      1,
    );

    // The second time the base verdict comes from the journal: no base run.
    const [second] = await run("two");
    assertEquals(second.cause, "new");
    await assertRejects(() => Deno.stat(join(root, "two", "base")));

    // --fresh trusts nothing but the sweep itself and measures the base again.
    const [third] = await run("three", { fresh: true });
    assertEquals(third.branch, [F, F, F]);
    await Deno.stat(join(root, "three", "base"));
  } finally {
    await Deno.remove(root, { recursive: true });
  }
});

Deno.test("triageFailures: what the journal already decides costs no run", async () => {
  const { root, base } = await makeRunnerRepo();
  try {
    await appendVerdicts(journalPath(root), [rec({}), rec({ verdict: P })]);
    const [c] = await triageFailures({
      root,
      targets: [{ scenarioId: "s", inputsKey: "k", reason: "item" }],
      sweep: [rec({})],
      base: { sha: base, sameTree: false },
      runs: 2,
      fresh: false,
      outDir: join(root, "out"),
      ...SETUP,
    });
    assertEquals(c.cause, "unstable");
    await assertRejects(() => Deno.stat(join(root, "out")));
  } finally {
    await Deno.remove(root, { recursive: true });
  }
});

Deno.test("triageFailures: a scenario the base does not have is new; on the base itself nothing is", async () => {
  const { root, base } = await makeRunnerRepo();
  try {
    const run = (sameTree: boolean, out: string) =>
      triageFailures({
        root,
        targets: [{ scenarioId: "added", inputsKey: "k", reason: "" }],
        sweep: [],
        base: { sha: base, sameTree },
        runs: 2,
        fresh: false,
        outDir: join(root, out),
        ...SETUP,
      });
    const [added] = await run(false, "one");
    assertEquals([added.cause, added.base], ["new", "absent"]);
    const [same] = await run(true, "two");
    assertEquals(same.cause, "base");
  } finally {
    await Deno.remove(root, { recursive: true });
  }
});
