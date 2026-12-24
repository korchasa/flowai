import { assert, assertEquals, assertStringIncludes } from "@std/assert";
import { join } from "@std/path";
import { createAdapter } from "./adapters/mod.ts";
import {
  hasOwnSetup,
  preflightAll,
  preflightScenario,
  sharedInputsHash,
} from "./preflight.ts";
import { AcceptanceTestScenario, type BenchmarkScenario } from "./types.ts";

function scenario(
  id: string,
  setup: BenchmarkScenario["setup"],
  extra: Partial<BenchmarkScenario> = {},
): BenchmarkScenario {
  return {
    id,
    name: id,
    userQuery: "q",
    checklist: [],
    sandboxState: { commits: [], expectedOutcome: "" },
    agentsTemplateVars: { PROJECT_NAME: "Preflight" },
    pack: "core",
    setup,
    ...extra,
  };
}

Deno.test("preflightScenario: a scenario whose setup() works reports nothing", async () => {
  const seen: string[] = [];
  const failure = await preflightScenario(
    scenario("ok", async (path, ctx) => {
      seen.push(ctx.configDir);
      // The runner's own preparation ran first: git repo with the init commit.
      await Deno.stat(join(path, ".git"));
      await Deno.stat(join(path, "AGENTS.md"));
    }),
    createAdapter("claude"),
  );
  assertEquals(failure, null);
  assertEquals(seen, [".claude"]);
});

Deno.test("preflightScenario: a throwing setup() is reported with its message", async () => {
  const failure = await preflightScenario(
    scenario("broken", () => Promise.reject(new Error("no base commit"))),
    createAdapter("claude"),
  );
  assert(failure !== null);
  assertStringIncludes(failure, "no base commit");
});

Deno.test("preflightScenario: a skill the sandbox does not carry is reported", async () => {
  const failure = await preflightScenario(
    scenario("ghost", () => Promise.resolve(), { skill: "no-such-skill-xyz" }),
    createAdapter("claude"),
  );
  assert(failure !== null);
  assertStringIncludes(failure, "no-such-skill-xyz");
});

Deno.test("preflightScenario: the temporary sandbox is removed afterwards", async () => {
  let sandbox = "";
  await preflightScenario(
    scenario("cleanup", (path) => {
      sandbox = path;
      return Promise.reject(new Error("boom"));
    }),
    createAdapter("claude"),
  );
  assert(sandbox !== "");
  let exists = true;
  try {
    await Deno.stat(sandbox);
  } catch {
    exists = false;
  }
  assertEquals(exists, false);
});

class InheritedSetup extends AcceptanceTestScenario {
  id = "inherited";
  name = "inherited";
  skill = "commit";
  userQuery = "q";
  checklist = [];
  agentsTemplateVars = { PROJECT_NAME: "Preflight" };
  pack = "core";
}

Deno.test("hasOwnSetup: the base classes' no-op is not an own setup()", () => {
  assertEquals(hasOwnSetup(new InheritedSetup()), false);
  assertEquals(hasOwnSetup(scenario("own", () => Promise.resolve())), true);
});

Deno.test("preflightAll: own setup() runs on every arm, the rest on the default arm only", async () => {
  const calls: string[] = [];
  const { failures, sandboxes } = await preflightAll(
    [
      scenario("fine", (_p, ctx) => {
        calls.push(`fine:${ctx.ide}`);
        return Promise.resolve();
      }),
      scenario("codex-only-break", (_p, ctx) => {
        calls.push(`codex-only-break:${ctx.ide}`);
        return ctx.ide === "codex"
          ? Promise.reject(new Error("hard-coded .claude"))
          : Promise.resolve();
      }),
      new InheritedSetup(),
      scenario("skipped", () => Promise.reject(new Error("never called")), {
        skip: "not ready",
      }),
      scenario("unreachable", () => Promise.reject(new Error("never called")), {
        noPositiveTrigger: "measured",
      }),
    ],
    "claude",
    ["codex", "claude"],
    2,
  );
  assertEquals(calls.sort(), [
    "codex-only-break:claude",
    "codex-only-break:codex",
    "fine:claude",
    "fine:codex",
  ]);
  // fine ×2, codex-only-break ×2, inherited ×1 (default arm only).
  assertEquals(sandboxes, 5);
  assertEquals(failures.length, 1);
  assertEquals(failures[0].scenarioId, "codex-only-break");
  assertEquals(failures[0].ide, "codex");
  assertStringIncludes(failures[0].message, "hard-coded .claude");
});

/** A scenario with a real directory on disk, so its inputs can be hashed. */
async function onDisk(
  root: string,
  id: string,
  setup: BenchmarkScenario["setup"],
): Promise<BenchmarkScenario> {
  const dir = join(root, id);
  await Deno.mkdir(join(dir, "fixture"), { recursive: true });
  await Deno.writeTextFile(join(dir, "mod.ts"), `// ${id}\n`);
  await Deno.writeTextFile(join(dir, "fixture", "README.md"), `# ${id}\n`);
  return scenario(id, setup, { fixturePath: join(dir, "fixture") });
}

Deno.test("preflightAll: a scenario that passed is not rebuilt until its inputs change", async () => {
  const root = await Deno.makeTempDir({ prefix: "preflight-stamp-" });
  try {
    const calls: string[] = [];
    const count = (id: string) => () => {
      calls.push(id);
      return Promise.resolve();
    };
    const scenarios = [
      await onDisk(root, "alpha", count("alpha")),
      await onDisk(root, "beta", count("beta")),
    ];
    const stamp = { path: join(root, "stamp.json"), shared: "shared-1" };
    const run = () => preflightAll(scenarios, "claude", [], 2, stamp);

    const first = await run();
    assertEquals(first.sandboxes, 2);
    assertEquals(first.reused, 0);
    assertEquals(calls.sort(), ["alpha", "beta"]);

    calls.length = 0;
    const second = await run();
    assertEquals(second.sandboxes, 0);
    assertEquals(second.reused, 2);
    assertEquals(calls, []);

    // One scenario's fixture changes: only that scenario is rebuilt.
    await Deno.writeTextFile(
      join(root, "beta", "fixture", "README.md"),
      "# changed\n",
    );
    const third = await run();
    assertEquals(third.sandboxes, 1);
    assertEquals(third.reused, 1);
    assertEquals(calls, ["beta"]);

    // The shared inputs (framework, runner) change: everything is rebuilt.
    calls.length = 0;
    const fourth = await preflightAll(scenarios, "claude", [], 2, {
      ...stamp,
      shared: "shared-2",
    });
    assertEquals(fourth.sandboxes, 2);
    assertEquals(calls.sort(), ["alpha", "beta"]);
  } finally {
    await Deno.remove(root, { recursive: true });
  }
});

Deno.test("preflightAll: a failing scenario is never remembered as passed", async () => {
  const root = await Deno.makeTempDir({ prefix: "preflight-stamp-fail-" });
  try {
    let calls = 0;
    const scenarios = [
      await onDisk(root, "broken", () => {
        calls++;
        return Promise.reject(new Error("still broken"));
      }),
    ];
    const stamp = { path: join(root, "stamp.json"), shared: "s" };
    const first = await preflightAll(scenarios, "claude", [], 1, stamp);
    const second = await preflightAll(scenarios, "claude", [], 1, stamp);
    assertEquals(first.failures.length, 1);
    assertEquals(second.failures.length, 1);
    assertEquals(second.reused, 0);
    assertEquals(calls, 2);
  } finally {
    await Deno.remove(root, { recursive: true });
  }
});

Deno.test("preflightAll: a scenario with no directory to hash is rebuilt every time", async () => {
  const root = await Deno.makeTempDir({ prefix: "preflight-stamp-nodir-" });
  try {
    let calls = 0;
    const scenarios = [scenario("no-dir", () => {
      calls++;
      return Promise.resolve();
    })];
    const stamp = { path: join(root, "stamp.json"), shared: "s" };
    await preflightAll(scenarios, "claude", [], 1, stamp);
    const second = await preflightAll(scenarios, "claude", [], 1, stamp);
    assertEquals(second.reused, 0);
    assertEquals(calls, 2);
  } finally {
    await Deno.remove(root, { recursive: true });
  }
});

Deno.test("sharedInputsHash: moves with the framework and the runner, not with a scenario or a test", async () => {
  const root = await Deno.makeTempDir({ prefix: "preflight-shared-" });
  try {
    const files: Record<string, string> = {
      "framework/core/skills/a/SKILL.md": "skill",
      "framework/core/skills/a/acceptance-tests/s1/mod.ts": "scenario",
      "scripts/acceptance-tests/lib/runner.ts": "runner",
      "scripts/acceptance-tests/lib/runner_test.ts": "test",
      "scripts/check-scenario-setup.ts": "check",
      "acceptance-tests/config.json": "{}",
    };
    for (const [rel, text] of Object.entries(files)) {
      await Deno.mkdir(join(root, rel, ".."), { recursive: true });
      await Deno.writeTextFile(join(root, rel), text);
    }
    const base = await sharedInputsHash(root);
    const after = async (rel: string) => {
      await Deno.writeTextFile(join(root, rel), files[rel] + " edited");
      const h = await sharedInputsHash(root);
      await Deno.writeTextFile(join(root, rel), files[rel]);
      return h;
    };
    assert(await after("framework/core/skills/a/SKILL.md") !== base);
    assert(await after("scripts/acceptance-tests/lib/runner.ts") !== base);
    assert(await after("acceptance-tests/config.json") !== base);
    assertEquals(
      await after("framework/core/skills/a/acceptance-tests/s1/mod.ts"),
      base,
    );
    assertEquals(
      await after("scripts/acceptance-tests/lib/runner_test.ts"),
      base,
    );
    assertEquals(await sharedInputsHash(root), base);
  } finally {
    await Deno.remove(root, { recursive: true });
  }
});

Deno.test("sandbox git: the branch is main whatever the host's default branch is", async () => {
  // A scenario's setup() pushes and compares against `main`. `git init` names
  // the first branch after the host's `init.defaultBranch`, so on a machine
  // where that is not `main` (a stock Linux CI runner) such a scenario could
  // not start. The host default is replaced here through GIT_CONFIG_GLOBAL in
  // a child process, so the other tests of this run keep their git config.
  const libDir = new URL(".", import.meta.url);
  const repoRoot = new URL("../../../", import.meta.url).pathname;
  const tmp = await Deno.makeTempDir({ prefix: "preflight-gitconfig-" });
  try {
    const gitConfig = join(tmp, "gitconfig");
    await Deno.writeTextFile(
      gitConfig,
      "[init]\n\tdefaultBranch = trunk\n[user]\n\tname = probe\n\temail = probe@example.com\n",
    );
    const code = `
      import { preflightScenario } from "${
      new URL("preflight.ts", libDir).href
    }";
      import { createAdapter } from "${
      new URL("adapters/mod.ts", libDir).href
    }";
      const failure = await preflightScenario({
        id: "branch", name: "branch", userQuery: "q", checklist: [],
        sandboxState: { commits: [], expectedOutcome: "" },
        agentsTemplateVars: { PROJECT_NAME: "Preflight" }, pack: "core",
        setup: async (path) => {
          const out = await new Deno.Command("git", { args: ["symbolic-ref", "--short", "HEAD"], cwd: path }).output();
          console.log("BRANCH=" + new TextDecoder().decode(out.stdout).trim());
        },
      }, createAdapter("claude"));
      console.log("FAILURE=" + failure);
    `;
    const out = await new Deno.Command(Deno.execPath(), {
      args: ["eval", code],
      cwd: repoRoot,
      env: { GIT_CONFIG_GLOBAL: gitConfig },
      stdout: "piped",
      stderr: "piped",
    }).output();
    const stdout = new TextDecoder().decode(out.stdout);
    assert(out.success, new TextDecoder().decode(out.stderr));
    assertStringIncludes(stdout, "FAILURE=null");
    assertStringIncludes(stdout, "BRANCH=main");
  } finally {
    await Deno.remove(tmp, { recursive: true });
  }
});
