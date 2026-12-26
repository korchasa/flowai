import { assertEquals, assertStringIncludes, assertThrows } from "@std/assert";
import { join } from "@std/path";
import {
  discoverScenariosWithFailures,
  importFailureLines,
  selectScenarios,
} from "./acceptance_discovery.ts";
import type { BenchmarkScenario } from "./types.ts";

Deno.test("discoverScenariosWithFailures: a module that fails to import is returned, not dropped", async () => {
  const root = await Deno.makeTempDir({ prefix: "discover-" });
  try {
    const good = join(root, "core", "skills", "a", "acceptance-tests", "good");
    const bad = join(root, "core", "skills", "a", "acceptance-tests", "bad");
    await Deno.mkdir(good, { recursive: true });
    await Deno.mkdir(bad, { recursive: true });
    await Deno.writeTextFile(
      join(good, "mod.ts"),
      `export const S = { id: "good-one", userQuery: "q" };\n`,
    );
    await Deno.writeTextFile(
      join(bad, "mod.ts"),
      `throw new Error("cannot load me");\n`,
    );
    const { scenarios, importFailures } = await discoverScenariosWithFailures(
      root,
    );
    assertEquals(scenarios.map((s) => s.id), ["good-one"]);
    assertEquals(importFailures.length, 1);
    assertStringIncludes(importFailures[0].path, join("bad", "mod.ts"));
    assertStringIncludes(importFailures[0].error, "cannot load me");
  } finally {
    await Deno.remove(root, { recursive: true });
  }
});

function named(...ids: string[]): BenchmarkScenario[] {
  return ids.map((id) => ({ id, userQuery: "q" }) as BenchmarkScenario);
}

Deno.test("importFailureLines: names every module that was not loaded, relative to the root", () => {
  assertEquals(importFailureLines([], "/repo"), []);
  const lines = importFailureLines(
    [{
      path: "/repo/framework/core/x/mod.ts",
      error: "TypeError: boom\n  at y",
    }],
    "/repo",
  );
  assertEquals(lines.length, 1);
  assertStringIncludes(lines[0], "framework/core/x/mod.ts");
  assertStringIncludes(lines[0], "TypeError: boom");
});

Deno.test("selectScenarios: --filter is a substring match", () => {
  const all = named("commit-auto-docs", "review-and-commit-auto-docs", "plan");
  assertEquals(
    selectScenarios(all, "commit-auto-docs", undefined).map((s) => s.id),
    ["commit-auto-docs", "review-and-commit-auto-docs"],
  );
});

Deno.test("selectScenarios: --ids selects exactly the named scenarios, in the order given", () => {
  const all = named("commit-auto-docs", "review-and-commit-auto-docs", "plan");
  assertEquals(
    selectScenarios(all, undefined, undefined, ["plan", "commit-auto-docs"])
      .map((s) => s.id),
    ["plan", "commit-auto-docs"],
  );
});

Deno.test("selectScenarios: an id that names no scenario is an error, not a silent gap", () => {
  const all = named("plan");
  const err = assertThrows(
    () => selectScenarios(all, undefined, undefined, ["plan", "plna", "gone"]),
    Error,
  );
  assertStringIncludes(err.message, "plna");
  assertStringIncludes(err.message, "gone");
});
