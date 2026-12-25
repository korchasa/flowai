import {
  assert,
  assertEquals,
  assertNotEquals,
  assertRejects,
} from "@std/assert";
import { basename, dirname, join } from "@std/path";
import {
  buildExecutionContext,
  createRunDir,
  runTasks,
} from "./acceptance_runtime.ts";
import { createAdapter } from "./adapters/mod.ts";
import { TraceLogger } from "./trace.ts";
import type { BenchmarkScenario } from "./types.ts";
import { readVerdicts, RESULTS_FILE, verdictKey } from "./verdicts.ts";

// Two `deno task acceptance-tests` processes started in the same second used
// to land in one `runs/<ts>/` dir, and the second one's setupSandbox removed
// the first one's live sandbox (its external root is hashed from that path).
Deno.test("createRunDir - runs started in the same second get distinct dirs", async () => {
  const root = await Deno.makeTempDir({ prefix: "flowai-rundir-" });
  try {
    const now = () => new Date("2026-10-18T12:34:56.789Z");
    const [a, b, c] = await Promise.all([
      createRunDir({ root, now }),
      createRunDir({ root, now }),
      createRunDir({ root, now }),
    ]);
    const dirs = [a.runDir, b.runDir, c.runDir];
    assertEquals(new Set(dirs).size, 3, `run dirs collided: ${dirs}`);
    for (const dir of dirs) {
      assertEquals(dirname(dir), join(root, "acceptance-tests", "runs"));
      assert(basename(dir).startsWith("2026-10-18T12-34-56"), dir);
      assert((await Deno.stat(dir)).isDirectory, dir);
    }
  } finally {
    await Deno.remove(root, { recursive: true });
  }
});

Deno.test("createRunDir - an uncontended run keeps the plain timestamp name", async () => {
  const root = await Deno.makeTempDir({ prefix: "flowai-rundir-" });
  try {
    const now = () => new Date("2026-10-18T12:34:56.789Z");
    const { runDir } = await createRunDir({ root, now });
    assertEquals(basename(runDir), "2026-10-18T12-34-56");
    const second = await createRunDir({ root, now });
    assertNotEquals(second.runDir, runDir);
  } finally {
    await Deno.remove(root, { recursive: true });
  }
});

Deno.test("runTasks: every run leaves a verdict in the run dir and in the journal", async () => {
  // A scenario whose setup() throws ends before the agent starts, so the whole
  // path from the scheduler to both files runs without a model call.
  const root = await Deno.makeTempDir({ prefix: "flowai-rundir-" });
  try {
    const runDir = join(root, "run");
    await Deno.mkdir(runDir);
    const scenario: BenchmarkScenario = {
      id: "broken",
      name: "broken",
      userQuery: "q",
      checklist: [],
      sandboxState: { commits: [], expectedOutcome: "" },
      agentsTemplateVars: { PROJECT_NAME: "Verdicts" },
      pack: "core",
      setup: () => Promise.reject(new Error("no base commit")),
    };
    const journalPath = join(root, "verdicts.jsonl");
    const setup = {
      adapter: createAdapter("claude"),
      agentModel: "m",
      agentEffort: "medium",
      judgeConfig: { model: "j", temperature: 0 },
      filter: undefined,
      runs: 1,
      parallel: 1,
      skillOverride: undefined,
      cacheFlags: {
        noCache: true,
        refreshCache: false,
        cacheCheck: false,
        cacheWithRuns: false,
      },
    };
    const { ctx, tasks } = buildExecutionContext(
      {
        scenariosPendingExec: [scenario],
        cachedScenarioIds: new Set(),
        scenarioCacheKeys: new Map(),
        cacheCheckMissed: false,
        cachedResults: [],
        cacheReadEnabled: false,
        cacheWriteEnabled: false,
      },
      setup,
      runDir,
      new TraceLogger(runDir, "report.html"),
      { journalPath, ideCliVersion: "v" },
    );
    await runTasks(tasks, 1, ctx);

    const inRun = await readVerdicts(join(runDir, RESULTS_FILE));
    assertEquals(inRun.length, 1);
    assertEquals(inRun[0].verdict, "infra");
    assertEquals(inRun[0].run, "run");
    assert(inRun[0].reason.includes("no base commit"), inRun[0].reason);
    assertEquals(
      inRun[0].inputsKey,
      await verdictKey(scenario, setup, "v"),
    );
    assertEquals(await readVerdicts(journalPath), inRun);
  } finally {
    await Deno.remove(root, { recursive: true });
  }
});

Deno.test("createRunDir - an explicit dir is used as given and never reused", async () => {
  const root = await Deno.makeTempDir({ prefix: "flowai-rundir-" });
  try {
    const wanted = join(root, "deep", "branch");
    assertEquals((await createRunDir({ runDir: wanted })).runDir, wanted);
    await assertRejects(
      () => createRunDir({ runDir: wanted }),
      Deno.errors.AlreadyExists,
    );
  } finally {
    await Deno.remove(root, { recursive: true });
  }
});
