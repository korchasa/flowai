/**
 * Unit tests for the benchmark result cache layer.
 *
 * Covers:
 *   - Deterministic cache-key computation.
 *   - Each input-class invalidates the key when mutated.
 *   - IDE CLI version is included in the key (empty string is a stable value).
 *   - Judge `reason` strings are truncated to MAX_REASON_LEN in trimmed results.
 *   - Read/write round-trip and graceful failure modes (missing file, corrupt
 *     JSON, schema mismatch).
 *   - Drift guard: any cross-package import from `scripts/acceptance-tests/lib/**`
 *     must appear in the whitelist that `computeCacheKey` hashes.
 */

import { assert, assertEquals, assertNotEquals } from "@std/assert";
import { dirname, fromFileUrl, join, relative } from "@std/path";
import type { BenchmarkResult, BenchmarkScenario } from "./types.ts";
import {
  CACHE_SCHEMA_VERSION,
  type CacheEntry,
  cacheFilePath,
  computeCacheKey,
  computeCacheKeyInputs,
  isRoutingOnlyTriggerScenario,
  MAX_REASON_LEN,
  readCache,
  resultFromCache,
  routingFrontmatter,
  trimResultForCache,
  writeCache,
} from "./cache.ts";
import { maybeWriteScenarioCache } from "./acceptance_cache_precheck.ts";
import { buildInfraErrorResult } from "./infra_abort.ts";
import { ACP_LIB_VERSION, acpRegistryFingerprint } from "./acp/registry.ts";

const REPO_ROOT = Deno.cwd();

/** Judge settings every key-input literal below starts from. */
const JUDGE = { model: "gpt-5.6-sol", effort: "medium", temperature: 0 };

/**
 * Creates a self-contained fake scenario under a temp dir so mutations do not
 * touch the real framework tree.
 */
async function makeFakeScenario(root: string): Promise<BenchmarkScenario> {
  const scenarioDir = join(root, "scenario");
  const fixtureDir = join(scenarioDir, "fixture");
  const primitiveDir = join(root, "primitive");
  await Deno.mkdir(fixtureDir, { recursive: true });
  await Deno.mkdir(primitiveDir, { recursive: true });

  await Deno.writeTextFile(join(scenarioDir, "mod.ts"), "// mod.ts v1\n");
  await Deno.writeTextFile(join(fixtureDir, "f.txt"), "fix v1\n");
  await Deno.writeTextFile(join(primitiveDir, "SKILL.md"), "# SKILL v1\n");

  const scenario: BenchmarkScenario = {
    id: "fake-scenario",
    name: "Fake",
    pack: "__no_such_pack__",
    targetAgentPath: join(primitiveDir, "SKILL.md"),
    fixturePath: fixtureDir,
    sandboxState: { commits: [], expectedOutcome: "" },
    setup: () => Promise.resolve(),
    userQuery: "hi",
    agentsTemplateVars: { PROJECT_NAME: "X" },
    checklist: [],
  };
  return scenario;
}

Deno.test("computeCacheKey: deterministic for identical inputs", async () => {
  const tmp = await Deno.makeTempDir({ prefix: "cache-test-" });
  try {
    const scenario = await makeFakeScenario(tmp);
    const key1 = await computeCacheKey({
      scenario,
      ide: "claude",
      agentModel: "claude-sonnet-4-6",
      runs: 1,
      ideCliVersion: "1.0.0",
      agentEffort: "medium",
      judge: JUDGE,
    });
    const key2 = await computeCacheKey({
      scenario,
      ide: "claude",
      agentModel: "claude-sonnet-4-6",
      runs: 1,
      ideCliVersion: "1.0.0",
      agentEffort: "medium",
      judge: JUDGE,
    });
    assertEquals(key1, key2);
    assert(/^[0-9a-f]{64}$/.test(key1), "key should be sha256 hex");
  } finally {
    await Deno.remove(tmp, { recursive: true });
  }
});

Deno.test("computeCacheKey: changes when scenario mod.ts changes", async () => {
  const tmp = await Deno.makeTempDir({ prefix: "cache-test-" });
  try {
    const scenario = await makeFakeScenario(tmp);
    const base = await computeCacheKey({
      scenario,
      ide: "claude",
      agentModel: "m",
      runs: 1,
      ideCliVersion: "",
      agentEffort: "medium",
      judge: JUDGE,
    });
    await Deno.writeTextFile(
      join(dirname(scenario.fixturePath!), "mod.ts"),
      "// mod.ts v2\n",
    );
    const after = await computeCacheKey({
      scenario,
      ide: "claude",
      agentModel: "m",
      runs: 1,
      ideCliVersion: "",
      agentEffort: "medium",
      judge: JUDGE,
    });
    assertNotEquals(base, after);
  } finally {
    await Deno.remove(tmp, { recursive: true });
  }
});

Deno.test("computeCacheKey: changes when primitive SKILL.md changes", async () => {
  const tmp = await Deno.makeTempDir({ prefix: "cache-test-" });
  try {
    const scenario = await makeFakeScenario(tmp);
    const base = await computeCacheKey({
      scenario,
      ide: "claude",
      agentModel: "m",
      runs: 1,
      ideCliVersion: "",
      agentEffort: "medium",
      judge: JUDGE,
    });
    await Deno.writeTextFile(scenario.targetAgentPath!, "# SKILL v2\n");
    const after = await computeCacheKey({
      scenario,
      ide: "claude",
      agentModel: "m",
      runs: 1,
      ideCliVersion: "",
      agentEffort: "medium",
      judge: JUDGE,
    });
    assertNotEquals(base, after);
  } finally {
    await Deno.remove(tmp, { recursive: true });
  }
});

Deno.test("computeCacheKey: changes when fixture file changes", async () => {
  const tmp = await Deno.makeTempDir({ prefix: "cache-test-" });
  try {
    const scenario = await makeFakeScenario(tmp);
    const base = await computeCacheKey({
      scenario,
      ide: "claude",
      agentModel: "m",
      runs: 1,
      ideCliVersion: "",
      agentEffort: "medium",
      judge: JUDGE,
    });
    await Deno.writeTextFile(
      join(scenario.fixturePath!, "f.txt"),
      "fix v2\n",
    );
    const after = await computeCacheKey({
      scenario,
      ide: "claude",
      agentModel: "m",
      runs: 1,
      ideCliVersion: "",
      agentEffort: "medium",
      judge: JUDGE,
    });
    assertNotEquals(base, after);
  } finally {
    await Deno.remove(tmp, { recursive: true });
  }
});

Deno.test("computeCacheKey: changes when ide argument changes", async () => {
  const tmp = await Deno.makeTempDir({ prefix: "cache-test-" });
  try {
    const scenario = await makeFakeScenario(tmp);
    const k1 = await computeCacheKey({
      scenario,
      ide: "claude",
      agentModel: "m",
      runs: 1,
      ideCliVersion: "",
      agentEffort: "medium",
      judge: JUDGE,
    });
    const k2 = await computeCacheKey({
      scenario,
      ide: "cursor",
      agentModel: "m",
      runs: 1,
      ideCliVersion: "",
      agentEffort: "medium",
      judge: JUDGE,
    });
    assertNotEquals(k1, k2);
  } finally {
    await Deno.remove(tmp, { recursive: true });
  }
});

Deno.test("computeCacheKey: changes when agentModel changes", async () => {
  const tmp = await Deno.makeTempDir({ prefix: "cache-test-" });
  try {
    const scenario = await makeFakeScenario(tmp);
    const k1 = await computeCacheKey({
      scenario,
      ide: "claude",
      agentModel: "a",
      runs: 1,
      ideCliVersion: "",
      agentEffort: "medium",
      judge: JUDGE,
    });
    const k2 = await computeCacheKey({
      scenario,
      ide: "claude",
      agentModel: "b",
      runs: 1,
      ideCliVersion: "",
      agentEffort: "medium",
      judge: JUDGE,
    });
    assertNotEquals(k1, k2);
  } finally {
    await Deno.remove(tmp, { recursive: true });
  }
});

Deno.test("computeCacheKey: changes when ideCliVersion changes", async () => {
  const tmp = await Deno.makeTempDir({ prefix: "cache-test-" });
  try {
    const scenario = await makeFakeScenario(tmp);
    const k1 = await computeCacheKey({
      scenario,
      ide: "claude",
      agentModel: "m",
      runs: 1,
      ideCliVersion: "1.2.3",
      agentEffort: "medium",
      judge: JUDGE,
    });
    const k2 = await computeCacheKey({
      scenario,
      ide: "claude",
      agentModel: "m",
      runs: 1,
      ideCliVersion: "1.2.4",
      agentEffort: "medium",
      judge: JUDGE,
    });
    assertNotEquals(k1, k2);
  } finally {
    await Deno.remove(tmp, { recursive: true });
  }
});

Deno.test("computeCacheKey: empty ideCliVersion is stable and does not crash", async () => {
  const tmp = await Deno.makeTempDir({ prefix: "cache-test-" });
  try {
    const scenario = await makeFakeScenario(tmp);
    const a = await computeCacheKey({
      scenario,
      ide: "claude",
      agentModel: "m",
      runs: 1,
      ideCliVersion: "",
      agentEffort: "medium",
      judge: JUDGE,
    });
    const b = await computeCacheKey({
      scenario,
      ide: "claude",
      agentModel: "m",
      runs: 1,
      ideCliVersion: "",
      agentEffort: "medium",
      judge: JUDGE,
    });
    assertEquals(a, b);
  } finally {
    await Deno.remove(tmp, { recursive: true });
  }
});

Deno.test("computeCacheKey: changes when runs count changes", async () => {
  const tmp = await Deno.makeTempDir({ prefix: "cache-test-" });
  try {
    const scenario = await makeFakeScenario(tmp);
    const k1 = await computeCacheKey({
      scenario,
      ide: "claude",
      agentModel: "m",
      runs: 1,
      ideCliVersion: "",
      agentEffort: "medium",
      judge: JUDGE,
    });
    const k3 = await computeCacheKey({
      scenario,
      ide: "claude",
      agentModel: "m",
      runs: 3,
      ideCliVersion: "",
      agentEffort: "medium",
      judge: JUDGE,
    });
    assertNotEquals(k1, k3);
  } finally {
    await Deno.remove(tmp, { recursive: true });
  }
});

Deno.test("computeCacheKey: missing fixture dir does not crash", async () => {
  const tmp = await Deno.makeTempDir({ prefix: "cache-test-" });
  try {
    const scenario = await makeFakeScenario(tmp);
    // Remove the fixture directory entirely.
    await Deno.remove(scenario.fixturePath!, { recursive: true });
    const key = await computeCacheKey({
      scenario,
      ide: "claude",
      agentModel: "m",
      runs: 1,
      ideCliVersion: "",
      agentEffort: "medium",
      judge: JUDGE,
    });
    assert(/^[0-9a-f]{64}$/.test(key));
  } finally {
    await Deno.remove(tmp, { recursive: true });
  }
});

Deno.test("cacheFilePath: produces pack-scoped JSON path", () => {
  const scenario: BenchmarkScenario = {
    id: "my-scenario",
    name: "My",
    pack: "core",
    sandboxState: { commits: [], expectedOutcome: "" },
    setup: () => Promise.resolve(),
    userQuery: "",
    agentsTemplateVars: { PROJECT_NAME: "X" },
    checklist: [],
  };
  const p = cacheFilePath(scenario, "claude");
  assertEquals(
    relative(REPO_ROOT, p).replaceAll("\\", "/"),
    "acceptance-tests/cache/core/my-scenario/claude.json",
  );
});

Deno.test("readCache: returns null on missing file", async () => {
  const scenario: BenchmarkScenario = {
    id: "no-such-scenario-xyz",
    name: "N",
    pack: "__no_pack__",
    sandboxState: { commits: [], expectedOutcome: "" },
    setup: () => Promise.resolve(),
    userQuery: "",
    agentsTemplateVars: { PROJECT_NAME: "X" },
    checklist: [],
  };
  const got = await readCache(scenario, "claude");
  assertEquals(got, null);
});

Deno.test("writeCache + readCache: round-trip", async () => {
  const tmp = await Deno.makeTempDir({ prefix: "cache-test-" });
  const origCwd = Deno.cwd();
  try {
    Deno.chdir(tmp);
    const scenario: BenchmarkScenario = {
      id: "rt",
      name: "RT",
      pack: "p",
      sandboxState: { commits: [], expectedOutcome: "" },
      setup: () => Promise.resolve(),
      userQuery: "",
      agentsTemplateVars: { PROJECT_NAME: "X" },
      checklist: [],
    };
    const entry: CacheEntry = {
      schema: CACHE_SCHEMA_VERSION,
      key: "deadbeef",
      scenarioId: "rt",
      ide: "claude",
      agentModel: "m",
      recordedAt: "2026-04-17T00:00:00.000Z",
      result: {
        success: true,
        score: 100,
        errorsCount: 0,
        warningsCount: 0,
        durationMs: 1234,
        tokensUsed: 10,
        totalCost: 0,
        toolCallsCount: 2,
        model: "m",
        checklistResults: { a: { pass: true, reason: "ok" } },
      },
    };
    await writeCache(scenario, "claude", entry);
    const got = await readCache(scenario, "claude");
    assertEquals(got, entry);
  } finally {
    Deno.chdir(origCwd);
    await Deno.remove(tmp, { recursive: true });
  }
});

Deno.test("readCache: returns null on corrupt JSON", async () => {
  const tmp = await Deno.makeTempDir({ prefix: "cache-test-" });
  const origCwd = Deno.cwd();
  try {
    Deno.chdir(tmp);
    const scenario: BenchmarkScenario = {
      id: "corrupt",
      name: "C",
      pack: "p",
      sandboxState: { commits: [], expectedOutcome: "" },
      setup: () => Promise.resolve(),
      userQuery: "",
      agentsTemplateVars: { PROJECT_NAME: "X" },
      checklist: [],
    };
    const path = cacheFilePath(scenario, "claude");
    await Deno.mkdir(dirname(path), { recursive: true });
    await Deno.writeTextFile(path, "{ not json");
    const got = await readCache(scenario, "claude");
    assertEquals(got, null);
  } finally {
    Deno.chdir(origCwd);
    await Deno.remove(tmp, { recursive: true });
  }
});

Deno.test("readCache: returns null on schema mismatch", async () => {
  const tmp = await Deno.makeTempDir({ prefix: "cache-test-" });
  const origCwd = Deno.cwd();
  try {
    Deno.chdir(tmp);
    const scenario: BenchmarkScenario = {
      id: "schema-mismatch",
      name: "S",
      pack: "p",
      sandboxState: { commits: [], expectedOutcome: "" },
      setup: () => Promise.resolve(),
      userQuery: "",
      agentsTemplateVars: { PROJECT_NAME: "X" },
      checklist: [],
    };
    const path = cacheFilePath(scenario, "claude");
    await Deno.mkdir(dirname(path), { recursive: true });
    await Deno.writeTextFile(path, JSON.stringify({ schema: 999, key: "x" }));
    const got = await readCache(scenario, "claude");
    assertEquals(got, null);
  } finally {
    Deno.chdir(origCwd);
    await Deno.remove(tmp, { recursive: true });
  }
});

Deno.test("trimResultForCache: truncates long judge reasons", () => {
  const longReason = "x".repeat(500);
  const r: BenchmarkResult = {
    scenarioId: "s",
    success: true,
    score: 100,
    errorsCount: 0,
    warningsCount: 0,
    durationMs: 0,
    tokensUsed: 0,
    totalCost: 0,
    toolCallsCount: 0,
    model: "m",
    checklistResults: {
      long: { pass: true, reason: longReason },
      short: { pass: true, reason: "ok" },
    },
    logs: "big",
  };
  const trimmed = trimResultForCache(r);
  assertEquals(trimmed.checklistResults.short.reason, "ok");
  const longTrimmed = trimmed.checklistResults.long.reason;
  assert(
    longTrimmed.length <= MAX_REASON_LEN,
    `reason length ${longTrimmed.length} > ${MAX_REASON_LEN}`,
  );
  assert(longTrimmed.endsWith("…"), "truncated reason must end with ellipsis");
});

Deno.test("trimResultForCache: drops fat fields (logs, evidence)", () => {
  const r = {
    scenarioId: "s",
    success: true,
    score: 100,
    errorsCount: 0,
    warningsCount: 0,
    durationMs: 0,
    tokensUsed: 0,
    totalCost: 0,
    toolCallsCount: 0,
    model: "m",
    checklistResults: {},
    logs: "some logs",
    evidence: "some evidence",
  } as BenchmarkResult;
  const trimmed = trimResultForCache(r);
  assert(!("logs" in trimmed));
  assert(!("evidence" in trimmed));
});

/**
 * FR-ACCEPT-ISOLATION — the cache key MUST include the adapter source so
 * that adding/changing the `prepareWorkspace` HOME-isolation behaviour
 * invalidates stale cached verdicts. Otherwise the first post-merge bench
 * run would re-use cached results computed with the old (broken) Skill
 * resolution.
 *
 * Verifies inclusion by injecting a temp marker file under
 * `scripts/acceptance-tests/lib/adapters/` (the adapter directory walked by the
 * `runner:` prefix) and asserting the key changes.
 */
Deno.test("isolation-key-change: cache key tracks adapter directory contents", async () => {
  const tmp = await Deno.makeTempDir({ prefix: "cache-test-" });
  const adaptersDir = join(
    REPO_ROOT,
    "scripts",
    "acceptance-tests",
    "lib",
    "adapters",
  );
  // Use a non-.ts extension so the imports drift-guard parser does not
  // consume it concurrently. The walker in cache.ts is content-typeless.
  const markerPath = join(
    adaptersDir,
    `_isolation_key_marker_${crypto.randomUUID()}.bin`,
  );
  try {
    const scenario = await makeFakeScenario(tmp);
    const baseline = await computeCacheKey({
      scenario,
      ide: "claude",
      agentModel: "m",
      runs: 1,
      ideCliVersion: "",
      agentEffort: "medium",
      judge: JUDGE,
    });

    await Deno.writeTextFile(markerPath, "isolation-key-marker\n");
    const withMarker = await computeCacheKey({
      scenario,
      ide: "claude",
      agentModel: "m",
      runs: 1,
      ideCliVersion: "",
      agentEffort: "medium",
      judge: JUDGE,
    });
    assertNotEquals(
      baseline,
      withMarker,
      "Adding a file under adapters/ MUST change the cache key — adapter source is part of the runner: prefix walk.",
    );

    await Deno.remove(markerPath);
    const restored = await computeCacheKey({
      scenario,
      ide: "claude",
      agentModel: "m",
      runs: 1,
      ideCliVersion: "",
      agentEffort: "medium",
      judge: JUDGE,
    });
    assertEquals(
      baseline,
      restored,
      "Removing the marker MUST restore the original cache key (proves no other state changed).",
    );
  } finally {
    try {
      await Deno.remove(markerPath);
    } catch (_) { /* already removed in happy path */ }
    await Deno.remove(tmp, { recursive: true });
  }
});

/**
 * Drift guard: if any file under scripts/acceptance-tests/lib/ gains a new
 * relative import that escapes `scripts/acceptance-tests/`, it MUST be added to
 * the whitelist in cache.ts. Otherwise cache keys silently miss the change.
 */
Deno.test("whitelist covers all cross-package imports from lib/", async () => {
  const libDir = fromFileUrl(new URL(".", import.meta.url));
  const benchRoot = dirname(libDir); // scripts/benchmarks
  const { whitelistedCrossPackageFiles } = await import("./cache.ts");
  const whitelist = new Set(
    whitelistedCrossPackageFiles.map((p) => join(REPO_ROOT, p)),
  );

  const { walk } = await import("@std/fs/walk");
  const importRe = /^\s*import\s+(?:[^"']*?from\s+)?["']([^"']+)["']/gm;

  const discovered = new Set<string>();
  for await (
    const entry of walk(libDir, {
      includeDirs: false,
      includeFiles: true,
      match: [/\.ts$/],
    })
  ) {
    if (entry.path.endsWith("_test.ts")) continue;
    const src = await Deno.readTextFile(entry.path);
    for (const m of src.matchAll(importRe)) {
      const spec = m[1];
      if (
        spec.startsWith("@std/") || spec.startsWith("jsr:") ||
        spec.startsWith("npm:") || spec.startsWith("node:") ||
        spec.startsWith("@bench/") ||
        spec.startsWith("@") && !spec.startsWith("@bench/")
      ) {
        continue;
      }
      if (!spec.startsWith(".")) continue; // bare non-std → treated as mapped
      const resolved = join(dirname(entry.path), spec);
      if (!resolved.startsWith(benchRoot)) {
        discovered.add(resolved);
      }
    }
  }

  for (const f of discovered) {
    assert(
      whitelist.has(f),
      `Cross-package import not covered by cache whitelist: ${
        relative(REPO_ROOT, f)
      }. Add it to whitelistedCrossPackageFiles in cache.ts.`,
    );
  }
});

Deno.test("computeCacheKey: ACP lib version + registry fingerprint enter the key", async () => {
  const tmp = await Deno.makeTempDir({ prefix: "cache-test-" });
  try {
    const scenario = await makeFakeScenario(tmp);
    const base = {
      scenario,
      ide: "claude",
      agentModel: "m",
      runs: 1,
      ideCliVersion: "",
      agentEffort: "medium",
      judge: JUDGE,
    } as const;

    // ACP is the only transport, so its lib version + agent-spec table are folded
    // into every key unconditionally — an ACP lib bump or a registry launch-spec
    // edit invalidates stale verdicts. Both must be non-empty (else they would
    // contribute nothing) and the key must be deterministic for fixed inputs.
    assertNotEquals(ACP_LIB_VERSION, "");
    assertNotEquals(acpRegistryFingerprint(), "");
    const a = await computeCacheKey(base);
    const b = await computeCacheKey(base);
    assertEquals(a, b);
  } finally {
    await Deno.remove(tmp, { recursive: true });
  }
});

/**
 * The key must name the file the sweep is actually launched from. Until
 * 2026-08-22 it named `scripts/task-bench.ts`, renamed away on 2026-05-11;
 * a missing path contributes nothing, so the entry point sat in no key at all
 * while the module header claimed it did.
 */
Deno.test("cache key inputs include the CLI entry point that runs the sweep", async () => {
  const tmp = await Deno.makeTempDir({ prefix: "cache-test-" });
  try {
    const inputs = await computeCacheKeyInputs({
      scenario: await makeFakeScenario(tmp),
      ide: "claude",
      agentModel: "m",
      runs: 1,
      ideCliVersion: "",
      agentEffort: "medium",
      judge: JUDGE,
    });
    assert(
      "runner:scripts/task-acceptance-tests.ts" in inputs,
      `CLI entry point missing from the key. runner: entries seen: ${
        Object.keys(inputs).filter((k) => k.startsWith("runner:")).join(", ")
      }`,
    );
  } finally {
    await Deno.remove(tmp, { recursive: true });
  }
});

/**
 * The runner walk decides HOW every scenario executes, so it belongs in every
 * key — but the harness's own unit tests cannot change a single verdict. With
 * them in the walk, editing `process_watchdog_test.ts` invalidated all 318
 * slots at once (measured 2026-08-22). 18 of the 50 files under lib/ are tests.
 */
Deno.test("cache key inputs exclude the harness's own unit tests", async () => {
  const tmp = await Deno.makeTempDir({ prefix: "cache-test-" });
  try {
    const inputs = await computeCacheKeyInputs({
      scenario: await makeFakeScenario(tmp),
      ide: "claude",
      agentModel: "m",
      runs: 1,
      ideCliVersion: "",
      agentEffort: "medium",
      judge: JUDGE,
    });
    const tests = Object.keys(inputs).filter((k) => k.endsWith("_test.ts"));
    assertEquals(
      tests,
      [],
      `Harness unit tests must not enter the cache key: ${tests.join(", ")}`,
    );
  } finally {
    await Deno.remove(tmp, { recursive: true });
  }
});

/**
 * The membership assertions above are static. This one proves the exclusion
 * holds against a file that does not exist yet — the mirror of the adapters
 * marker test, which proves a NON-test file still moves the key.
 */
Deno.test("adding a *_test.ts under lib/ does NOT change the cache key", async () => {
  const tmp = await Deno.makeTempDir({ prefix: "cache-test-" });
  const markerPath = join(
    REPO_ROOT,
    "scripts",
    "acceptance-tests",
    "lib",
    `_cachekey_marker_${crypto.randomUUID().replace(/-/g, "")}_test.ts`,
  );
  try {
    const scenario = await makeFakeScenario(tmp);
    const args = {
      scenario,
      ide: "claude",
      agentModel: "m",
      runs: 1,
      ideCliVersion: "",
      agentEffort: "medium",
      judge: JUDGE,
    };
    const baseline = await computeCacheKey(args);
    // No imports inside — the cross-package drift guard parses every .ts here.
    await Deno.writeTextFile(markerPath, "// cache-key marker, no imports\n");
    assertEquals(
      await computeCacheKey(args),
      baseline,
      "A harness unit test cannot change any scenario's verdict, so it must not change the key.",
    );
  } finally {
    try {
      await Deno.remove(markerPath);
    } catch (_) { /* already gone */ }
    await Deno.remove(tmp, { recursive: true });
  }
});

Deno.test("cache: the token split survives a round trip through the cache", () => {
  const tokensDetails = {
    agent: {
      freshInput: 100,
      cachedInput: 900,
      cacheWrite: 7,
      output: 20,
      reasoning: 10,
      total: 1037,
    },
    judge: {
      freshInput: 5,
      cachedInput: 1,
      cacheWrite: 0,
      output: 2,
      reasoning: 1,
      total: 9,
    },
    total: {
      freshInput: 105,
      cachedInput: 901,
      cacheWrite: 7,
      output: 22,
      reasoning: 11,
      total: 1046,
    },
  };
  const r = {
    scenarioId: "s",
    success: true,
    score: 100,
    errorsCount: 0,
    warningsCount: 0,
    durationMs: 0,
    tokensUsed: 1046,
    tokensDetails,
    totalCost: 0,
    toolCallsCount: 0,
    model: "m",
    checklistResults: {},
    logs: "logs",
  } as BenchmarkResult;
  const trimmed = trimResultForCache(r);
  assertEquals(trimmed.tokensDetails, tokensDetails);

  const entry: CacheEntry = {
    schema: CACHE_SCHEMA_VERSION,
    key: "k",
    scenarioId: "s",
    ide: "codex",
    agentModel: "m",
    recordedAt: "2026-09-15T00:00:00.000Z",
    result: trimmed,
  };
  const restored = resultFromCache(
    { id: "s" } as unknown as BenchmarkScenario,
    entry,
  );
  assertEquals(restored.tokensDetails, tokensDetails);
});

Deno.test("cache: an entry written before the split carries no breakdown", () => {
  const r = {
    scenarioId: "s",
    success: true,
    score: 100,
    errorsCount: 0,
    warningsCount: 0,
    durationMs: 0,
    tokensUsed: 0,
    totalCost: 0,
    toolCallsCount: 0,
    model: "m",
    checklistResults: {},
    logs: "logs",
  } as BenchmarkResult;
  assertEquals(trimResultForCache(r).tokensDetails, undefined);
});

Deno.test("computeCacheKey: changes when the judge model changes", async () => {
  const tmp = await Deno.makeTempDir({ prefix: "cache-test-" });
  try {
    const scenario = await makeFakeScenario(tmp);
    const base = await computeCacheKey({
      scenario,
      ide: "codex",
      agentModel: "gpt-5.6-terra",
      agentEffort: "medium",
      judge: JUDGE,
      runs: 1,
      ideCliVersion: "",
    });
    const after = await computeCacheKey({
      scenario,
      ide: "codex",
      agentModel: "gpt-5.6-terra",
      agentEffort: "medium",
      judge: { ...JUDGE, model: "gpt-5.4" },
      runs: 1,
      ideCliVersion: "",
    });
    assertNotEquals(
      base,
      after,
      "a different judge can return a different verdict",
    );
  } finally {
    await Deno.remove(tmp, { recursive: true });
  }
});

Deno.test("computeCacheKey: changes when judge effort or temperature changes", async () => {
  const tmp = await Deno.makeTempDir({ prefix: "cache-test-" });
  try {
    const scenario = await makeFakeScenario(tmp);
    const mk = (judge: typeof JUDGE) =>
      computeCacheKey({
        scenario,
        ide: "codex",
        agentModel: "gpt-5.6-terra",
        agentEffort: "medium",
        judge,
        runs: 1,
        ideCliVersion: "",
      });
    const base = await mk(JUDGE);
    assertNotEquals(base, await mk({ ...JUDGE, effort: "high" }));
    assertNotEquals(base, await mk({ ...JUDGE, temperature: 1 }));
  } finally {
    await Deno.remove(tmp, { recursive: true });
  }
});

Deno.test("computeCacheKey: changes when the agent effort changes", async () => {
  const tmp = await Deno.makeTempDir({ prefix: "cache-test-" });
  try {
    const scenario = await makeFakeScenario(tmp);
    const base = await computeCacheKey({
      scenario,
      ide: "claude",
      agentModel: "claude-haiku-4-5",
      agentEffort: "medium",
      judge: JUDGE,
      runs: 1,
      ideCliVersion: "",
    });
    const after = await computeCacheKey({
      scenario,
      ide: "claude",
      agentModel: "claude-haiku-4-5",
      agentEffort: "high",
      judge: JUDGE,
      runs: 1,
      ideCliVersion: "",
    });
    assertNotEquals(
      base,
      after,
      "effort changes how the agent under test behaves",
    );
  } finally {
    await Deno.remove(tmp, { recursive: true });
  }
});

Deno.test("cache key inputs no longer hash acceptance-tests/config.json wholesale", async () => {
  const tmp = await Deno.makeTempDir({ prefix: "cache-test-" });
  try {
    const scenario = await makeFakeScenario(tmp);
    const inputs = await computeCacheKeyInputs({
      scenario,
      ide: "codex",
      agentModel: "gpt-5.6-terra",
      agentEffort: "medium",
      judge: JUDGE,
      runs: 1,
      ideCliVersion: "",
    });
    const configKeys = Object.keys(inputs).filter((k) =>
      k.startsWith("config:")
    );
    assertEquals(
      configKeys,
      [],
      "hashing the whole file made an edit to one arm's section invalidate every other arm",
    );
  } finally {
    await Deno.remove(tmp, { recursive: true });
  }
});

Deno.test("computeCacheKey: settings of one arm do not move the key of the other arm", async () => {
  const tmp = await Deno.makeTempDir({ prefix: "cache-test-" });
  try {
    const scenario = await makeFakeScenario(tmp);
    const codexKey = (
      over: Partial<{ agentModel: string; agentEffort: string }>,
    ) =>
      computeCacheKey({
        scenario,
        ide: "codex",
        agentModel: "gpt-5.6-terra",
        agentEffort: "medium",
        judge: JUDGE,
        runs: 1,
        ideCliVersion: "",
        ...over,
      });
    const base = await codexKey({});
    // Switching the claude arm to another model/effort is expressed as a
    // different call, never as a file both arms hash.
    await computeCacheKey({
      scenario,
      ide: "claude",
      agentModel: "claude-haiku-4-5",
      agentEffort: "high",
      judge: JUDGE,
      runs: 1,
      ideCliVersion: "",
    });
    assertEquals(base, await codexKey({}));
  } finally {
    await Deno.remove(tmp, { recursive: true });
  }
});

// A run the provider aborted (FR-ACCEPT.INFRA-ABORT) measured nothing, so it
// can never stand as the scenario's verdict. The green run beside it is the
// positive control: the same context writes an entry when no run was aborted.
Deno.test("maybeWriteScenarioCache: an infrastructure error writes no verdict", async () => {
  const tmp = await Deno.makeTempDir({ prefix: "cache-test-" });
  const origCwd = Deno.cwd();
  try {
    Deno.chdir(tmp);
    const scenario: BenchmarkScenario = {
      id: "infra",
      name: "I",
      pack: "p",
      sandboxState: { commits: [], expectedOutcome: "" },
      setup: () => Promise.resolve(),
      userQuery: "",
      agentsTemplateVars: { PROJECT_NAME: "X" },
      checklist: [],
    };
    const green: BenchmarkResult = {
      scenarioId: "infra",
      success: true,
      score: 100,
      errorsCount: 0,
      warningsCount: 0,
      durationMs: 1,
      tokensUsed: 0,
      totalCost: 0,
      toolCallsCount: 0,
      model: "m",
      checklistResults: {},
      logs: "",
    };
    const ctx = (results: BenchmarkResult[]) => ({
      cacheWriteEnabled: true,
      cachedScenarioIds: new Set<string>(),
      runResults: new Map([["infra", results]]),
      runs: results.length,
      scenarioCacheKeys: new Map([["infra", "k"]]),
      adapter: { ide: "codex" },
      agentModel: "m",
    });

    await maybeWriteScenarioCache(
      scenario,
      ctx([
        green,
        buildInfraErrorResult("infra", "m", "server_overloaded", ""),
      ]),
    );
    assertEquals(await readCache(scenario, "codex"), null);

    await maybeWriteScenarioCache(scenario, ctx([green]));
    assertEquals((await readCache(scenario, "codex"))?.key, "k");
  } finally {
    Deno.chdir(origCwd);
    await Deno.remove(tmp, { recursive: true });
  }
});

// ---------------------------------------------------------------------------
// Trigger scenarios: the key follows what decides skill selection (v4)
// ---------------------------------------------------------------------------

/** A SKILL.md with the given description and body. */
function skillMd(name: string, description: string, body: string): string {
  return `---\nname: ${name}\ndescription: ${description}\n---\n\n${body}\n`;
}

/**
 * Builds a throwaway repo under `root` with three packs:
 *   - `core`  — always installed; skill `commit`, agent `helper`
 *   - `p`     — the scenario's pack; skill `s` (under test) and sibling `t`
 *   - `q`     — installed only through `extraPacks`; skill `x`
 *   - `z`     — never installed; skill `w`
 * plus the AGENTS template. The scenario lives at
 * `framework/p/skills/s/acceptance-tests/<scenarioDir>/` and uses relative
 * paths, so the test must run with `root` as the working directory.
 */
async function makeTriggerRepo(
  root: string,
  opts: {
    scenarioDir?: string;
    checklistIds?: string[];
    extraPacks?: string[];
  } = {},
): Promise<BenchmarkScenario> {
  const scenarioDir = opts.scenarioDir ?? "trigger-pos-1";
  const write = async (rel: string, text: string) => {
    await Deno.mkdir(join(root, dirname(rel)), { recursive: true });
    await Deno.writeTextFile(join(root, rel), text);
  };
  for (const pack of ["core", "p", "q", "z"]) {
    await write(`framework/${pack}/pack.yaml`, `name: ${pack}\n`);
  }
  await write(
    "framework/core/skills/commit/SKILL.md",
    skillMd("commit", "Use when committing.", "commit body v1"),
  );
  await write(
    "framework/core/agents/helper.md",
    "---\nname: helper\ndescription: Helps.\n---\n\nhelper body v1\n",
  );
  await write("framework/core/assets/AGENTS.template.md", "# rules v1\n");
  await write(
    "framework/p/skills/s/SKILL.md",
    skillMd("s", "Use when doing s.", "s body v1"),
  );
  await write("framework/p/skills/s/references/notes.md", "notes v1\n");
  await write(
    "framework/p/skills/t/SKILL.md",
    skillMd("t", "Use when doing t.", "t body v1"),
  );
  await write(
    "framework/q/skills/x/SKILL.md",
    skillMd("x", "Use when doing x.", "x body v1"),
  );
  await write(
    "framework/z/skills/w/SKILL.md",
    skillMd("w", "Use when doing w.", "w body v1"),
  );
  const scenarioRel = `framework/p/skills/s/acceptance-tests/${scenarioDir}`;
  await write(`${scenarioRel}/mod.ts`, "// mod.ts v1\n");

  return {
    id: `s-${scenarioDir}`,
    name: "Trigger",
    pack: "p",
    extraPacks: opts.extraPacks,
    skill: "s",
    targetAgentPath: "framework/p/skills/s/SKILL.md",
    fixturePath: `${scenarioRel}/fixture`,
    sandboxState: { commits: [], expectedOutcome: "" },
    setup: () => Promise.resolve(),
    userQuery: "do s",
    agentsTemplateVars: { PROJECT_NAME: "X" },
    checklist: (opts.checklistIds ?? ["skill_invoked"]).map((id) => ({
      id,
      description: id,
      critical: true,
    })),
  };
}

/**
 * Runs `fn` with `root` as the working directory and returns the key before
 * and after it — the cache resolves `framework/` against `Deno.cwd()`.
 */
async function keyAroundEdit(
  root: string,
  scenario: BenchmarkScenario,
  edit: () => Promise<void>,
): Promise<{ before: string; after: string }> {
  const origCwd = Deno.cwd();
  Deno.chdir(root);
  try {
    const args = {
      scenario,
      ide: "claude",
      agentModel: "m",
      runs: 1,
      ideCliVersion: "",
      agentEffort: "medium",
      judge: JUDGE,
    };
    const before = await computeCacheKey(args);
    await edit();
    const after = await computeCacheKey(args);
    return { before, after };
  } finally {
    Deno.chdir(origCwd);
  }
}

/** Runs `body` against a fresh trigger repo and removes it afterwards. */
async function withTriggerRepo(
  opts: Parameters<typeof makeTriggerRepo>[1],
  body: (root: string, scenario: BenchmarkScenario) => Promise<void>,
): Promise<void> {
  const root = await Deno.makeTempDir({ prefix: "cache-trigger-" });
  try {
    await body(root, await makeTriggerRepo(root, opts));
  } finally {
    await Deno.remove(root, { recursive: true });
  }
}

Deno.test("trigger key: a body-only edit of the skill under test keeps the key", async () => {
  await withTriggerRepo({}, async (root, scenario) => {
    const { before, after } = await keyAroundEdit(root, scenario, async () => {
      await Deno.writeTextFile(
        join(root, "framework/p/skills/s/SKILL.md"),
        skillMd("s", "Use when doing s.", "s body v2 — rewritten workflow"),
      );
      await Deno.writeTextFile(
        join(root, "framework/p/skills/s/references/notes.md"),
        "notes v2\n",
      );
    });
    assertEquals(after, before);
  });
});

Deno.test("trigger key: a description edit of the skill under test moves the key", async () => {
  await withTriggerRepo({}, async (root, scenario) => {
    const { before, after } = await keyAroundEdit(root, scenario, async () => {
      await Deno.writeTextFile(
        join(root, "framework/p/skills/s/SKILL.md"),
        skillMd("s", "Use when doing s, and also s-prime.", "s body v1"),
      );
    });
    assertNotEquals(after, before);
  });
});

Deno.test("trigger key: a description edit of another installed skill moves the key", async () => {
  for (const rel of ["framework/core/skills/commit", "framework/p/skills/t"]) {
    await withTriggerRepo({}, async (root, scenario) => {
      const name = rel.split("/").at(-1)!;
      const { before, after } = await keyAroundEdit(
        root,
        scenario,
        async () => {
          await Deno.writeTextFile(
            join(root, rel, "SKILL.md"),
            skillMd(name, "A different description.", `${name} body v1`),
          );
        },
      );
      assertNotEquals(
        after,
        before,
        `${rel}: description edit must move the key`,
      );
    });
  }
});

Deno.test("trigger key: a body-only edit of another installed skill keeps the key", async () => {
  await withTriggerRepo({}, async (root, scenario) => {
    const { before, after } = await keyAroundEdit(root, scenario, async () => {
      await Deno.writeTextFile(
        join(root, "framework/core/skills/commit/SKILL.md"),
        skillMd("commit", "Use when committing.", "commit body v2"),
      );
    });
    assertEquals(after, before);
  });
});

Deno.test("trigger key: a skill mounted through extraPacks enters the key, an unmounted pack does not", async () => {
  await withTriggerRepo({ extraPacks: ["q"] }, async (root, scenario) => {
    const mounted = await keyAroundEdit(root, scenario, async () => {
      await Deno.writeTextFile(
        join(root, "framework/q/skills/x/SKILL.md"),
        skillMd("x", "A different description.", "x body v1"),
      );
    });
    assertNotEquals(mounted.after, mounted.before);
    const unmounted = await keyAroundEdit(root, scenario, async () => {
      await Deno.writeTextFile(
        join(root, "framework/z/skills/w/SKILL.md"),
        skillMd("w", "A different description.", "w body v1"),
      );
    });
    assertEquals(unmounted.after, unmounted.before);
  });
});

Deno.test("trigger key: an installed agent's frontmatter moves the key, its body does not", async () => {
  await withTriggerRepo({}, async (root, scenario) => {
    const agent = join(root, "framework/core/agents/helper.md");
    const body = await keyAroundEdit(root, scenario, async () => {
      await Deno.writeTextFile(
        agent,
        "---\nname: helper\ndescription: Helps.\n---\n\nhelper body v2\n",
      );
    });
    assertEquals(body.after, body.before);
    const frontmatter = await keyAroundEdit(root, scenario, async () => {
      await Deno.writeTextFile(
        agent,
        "---\nname: helper\ndescription: Helps with x.\n---\n\nhelper body v2\n",
      );
    });
    assertNotEquals(frontmatter.after, frontmatter.before);
  });
});

Deno.test("trigger key: the AGENTS template stays in the key", async () => {
  await withTriggerRepo({}, async (root, scenario) => {
    const { before, after } = await keyAroundEdit(root, scenario, async () => {
      await Deno.writeTextFile(
        join(root, "framework/core/assets/AGENTS.template.md"),
        "# rules v2\n",
      );
    });
    assertNotEquals(after, before);
  });
});

Deno.test("trigger key inputs: frontmatter of every installed skill, no primitive dir", async () => {
  await withTriggerRepo({}, async (root, scenario) => {
    const origCwd = Deno.cwd();
    Deno.chdir(root);
    try {
      const inputs = await computeCacheKeyInputs({
        scenario,
        ide: "claude",
        agentModel: "m",
        runs: 1,
        ideCliVersion: "",
        agentEffort: "medium",
        judge: JUDGE,
      });
      const keys = Object.keys(inputs);
      assertEquals(keys.filter((k) => k.startsWith("primitive:")), []);
      assertEquals(
        keys.filter((k) => k.startsWith("skill.frontmatter:")).sort(),
        [
          "skill.frontmatter:framework/core/skills/commit/SKILL.md",
          "skill.frontmatter:framework/p/skills/s/SKILL.md",
          "skill.frontmatter:framework/p/skills/t/SKILL.md",
        ],
      );
      assert(
        keys.includes("agent.frontmatter:framework/core/agents/helper.md"),
      );
      assert(
        keys.includes(
          "agents.template:framework/core/assets/AGENTS.template.md",
        ),
      );
      assert(
        keys.includes(
          "scenario:framework/p/skills/s/acceptance-tests/trigger-pos-1/mod.ts",
        ),
      );
    } finally {
      Deno.chdir(origCwd);
    }
  });
});

Deno.test("behaviour key: a body-only edit of the skill under test still moves the key", async () => {
  await withTriggerRepo(
    { scenarioDir: "basic", checklistIds: ["did_the_work"] },
    async (root, scenario) => {
      const { before, after } = await keyAroundEdit(
        root,
        scenario,
        async () => {
          await Deno.writeTextFile(
            join(root, "framework/p/skills/s/SKILL.md"),
            skillMd("s", "Use when doing s.", "s body v2"),
          );
        },
      );
      assertNotEquals(after, before);
    },
  );
});

Deno.test("trigger-named scenario with a judge-graded item keeps the full key", async () => {
  await withTriggerRepo(
    { checklistIds: ["skill_invoked", "explains_choice"] },
    async (root, scenario) => {
      const { before, after } = await keyAroundEdit(
        root,
        scenario,
        async () => {
          await Deno.writeTextFile(
            join(root, "framework/p/skills/s/SKILL.md"),
            skillMd("s", "Use when doing s.", "s body v2"),
          );
        },
      );
      assertNotEquals(after, before);
    },
  );
});

Deno.test("routingFrontmatter: the frontmatter block, or the whole file without one", () => {
  const fm = "---\nname: a\ndescription: d\n---\n";
  assertEquals(routingFrontmatter(`${fm}\nbody\n`), fm);
  const crlf = "---\r\nname: a\r\n---\r\n";
  assertEquals(routingFrontmatter(`${crlf}body`), crlf);
  assertEquals(
    routingFrontmatter("# Title\n\nFirst paragraph.\n"),
    "# Title\n\nFirst paragraph.\n",
  );
});

Deno.test("isRoutingOnlyTriggerScenario: trigger directory AND deterministic-only checklist", () => {
  const item = (id: string) => ({ id, description: id, critical: true });
  const at = (dir: string) =>
    `framework/p/skills/s/acceptance-tests/${dir}/fixture`;
  for (const dir of ["trigger-pos-1", "trigger-adj-1", "trigger-false-1"]) {
    assert(
      isRoutingOnlyTriggerScenario({
        fixturePath: at(dir),
        checklist: [item("skill_invoked")],
      }),
      dir,
    );
  }
  assert(
    isRoutingOnlyTriggerScenario({
      fixturePath: at("trigger-adj-1"),
      checklist: [item("skill_not_invoked")],
    }),
  );
  assertEquals(
    isRoutingOnlyTriggerScenario({
      fixturePath: at("basic"),
      checklist: [item("skill_invoked")],
    }),
    false,
  );
  assertEquals(
    isRoutingOnlyTriggerScenario({
      fixturePath: at("trigger-pos-1"),
      checklist: [],
    }),
    false,
  );
  assertEquals(
    isRoutingOnlyTriggerScenario({
      fixturePath: undefined,
      checklist: [item("skill_invoked")],
    }),
    false,
  );
});
