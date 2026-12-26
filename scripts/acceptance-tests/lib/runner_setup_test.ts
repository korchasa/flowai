import { assertEquals } from "@std/assert";
import { createAdapter } from "./adapters/mod.ts";
import { initSandboxGit } from "./runner.ts";
import type { BenchmarkScenario, SandboxContext } from "./types.ts";
import { runGit } from "./utils.ts";

// setup() must learn where the framework went: `.claude/` on the claude arm,
// `.codex/` on codex. A scenario that guesses one arm's dir aborts or tests the
// wrong file on the other (update-basic, adapt-agents-basic, 2026-10-18).
for (const ide of ["claude", "codex"]) {
  Deno.test(`initSandboxGit: setup() receives the ${ide} arm's IDE and configDir`, async () => {
    const adapter = createAdapter(ide);
    const sandbox = await Deno.makeTempDir({ prefix: "setup-ctx-" });
    const seen: SandboxContext[] = [];
    const scenario = {
      setup: (_path: string, ctx: SandboxContext) => {
        seen.push(ctx);
        return Promise.resolve();
      },
    } as unknown as BenchmarkScenario;
    try {
      await initSandboxGit(sandbox, scenario, adapter);
      assertEquals(seen, [{ ide, configDir: `.${ide}` }]);
    } finally {
      await Deno.remove(sandbox, { recursive: true });
    }
  });
}

// Claude Code loads `CLAUDE.md`, scenarios edit `AGENTS.md`: without the mirror
// the agent works by the unedited rules (commit-doc-schema-discovery, 2026-12-24).
async function sandboxAfterSetup(
  ide: string,
  setup: (path: string) => Promise<void>,
): Promise<{ claude: string; status: string; commits: number }> {
  const sandbox = await Deno.makeTempDir({ prefix: "setup-mirror-" });
  try {
    await Deno.writeTextFile(`${sandbox}/AGENTS.md`, "template\n");
    await Deno.writeTextFile(`${sandbox}/CLAUDE.md`, "template\n");
    const scenario = { setup } as unknown as BenchmarkScenario;
    await initSandboxGit(sandbox, scenario, createAdapter(ide));
    const status = await runGit(sandbox, ["status", "--porcelain"]);
    const count = await runGit(sandbox, ["rev-list", "--count", "HEAD"]);
    return {
      claude: await Deno.readTextFile(`${sandbox}/CLAUDE.md`),
      status: new TextDecoder().decode(status.stdout),
      commits: Number(new TextDecoder().decode(count.stdout)),
    };
  } finally {
    await Deno.remove(sandbox, { recursive: true });
  }
}

const editAgents = (path: string) =>
  Deno.writeTextFile(`${path}/AGENTS.md`, "edited\n");

Deno.test("initSandboxGit: a committed AGENTS.md edit reaches CLAUDE.md, committed", async () => {
  const got = await sandboxAfterSetup("claude", async (path) => {
    await editAgents(path);
    await runGit(path, ["commit", "-am", "edit"]);
  });
  assertEquals(got, { claude: "edited\n", status: "", commits: 2 });
});

Deno.test("initSandboxGit: an uncommitted AGENTS.md edit reaches CLAUDE.md uncommitted", async () => {
  const got = await sandboxAfterSetup("claude", editAgents);
  assertEquals(got, {
    claude: "edited\n",
    status: " M AGENTS.md\n M CLAUDE.md\n",
    commits: 1,
  });
});

Deno.test("initSandboxGit: a CLAUDE.md that setup() wrote itself is kept", async () => {
  const got = await sandboxAfterSetup("claude", async (path) => {
    await editAgents(path);
    await Deno.writeTextFile(`${path}/CLAUDE.md`, "own\n");
  });
  assertEquals(got.claude, "own\n");
});

Deno.test("initSandboxGit: other arms get no mirror", async () => {
  const got = await sandboxAfterSetup("codex", editAgents);
  assertEquals(got.claude, "template\n");
});
