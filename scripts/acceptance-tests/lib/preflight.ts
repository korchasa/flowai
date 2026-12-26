/**
 * Start-up check for acceptance scenarios that needs no agent and no model
 * ([REF:fr:accept.preflight | FR-ACCEPT.PREFLIGHT]).
 *
 * A scenario that cannot start — its `setup()` throws, its skill is not in the
 * sandbox, its module does not import — used to show up only inside a sweep,
 * as one more red among the behavioural ones, or not at all when the sweep
 * never reached it. This runs the runner's own pre-agent steps for every
 * scenario and stops there, so `deno task check` names such a scenario before
 * any LLM time is spent on it.
 */
import { dirname, join, relative } from "@std/path";
import { walk } from "@std/fs";
import { type AgentAdapter, createAdapter } from "./adapters/mod.ts";
import { initSandboxGit, prepareSandboxFiles } from "./runner.ts";
import {
  AcceptanceTestAgentScenario,
  AcceptanceTestScenario,
  type BenchmarkScenario,
} from "./types.ts";

export interface PreflightFailure {
  scenarioId: string;
  /** The arm whose sandbox the scenario could not prepare. */
  ide: string;
  message: string;
}

/**
 * Build one scenario's sandbox exactly as the runner does before it starts the
 * agent — fixture, framework, instruction files, `git init`, `setup()`, the
 * skill-mounted check — and return what stopped it, or `null`.
 */
export async function preflightScenario(
  scenario: BenchmarkScenario,
  adapter: AgentAdapter,
): Promise<string | null> {
  const root = await Deno.makeTempDir({ prefix: "acceptance-preflight-" });
  const sandbox = join(root, "sandbox");
  try {
    await Deno.mkdir(sandbox);
    await prepareSandboxFiles(sandbox, scenario, adapter);
    await initSandboxGit(sandbox, scenario, adapter);
    return null;
  } catch (e) {
    return e instanceof Error ? e.message : String(e);
  } finally {
    await Deno.remove(root, { recursive: true }).catch(() => {});
  }
}

/** Scenarios the runner executes: `skip` and `noPositiveTrigger` never start. */
export function startableScenarios(
  scenarios: readonly BenchmarkScenario[],
): BenchmarkScenario[] {
  return scenarios.filter((s) => !s.skip && !s.noPositiveTrigger);
}

/**
 * Whether the scenario brings its own `setup()`. One that inherits the base
 * classes' no-op goes through the same runner steps on every arm, so a second
 * arm can tell nothing new about it.
 */
export function hasOwnSetup(scenario: BenchmarkScenario): boolean {
  return scenario.setup !== AcceptanceTestScenario.prototype.setup &&
    scenario.setup !== AcceptanceTestAgentScenario.prototype.setup;
}

/**
 * Where a finished preflight is remembered, and the hash of everything every
 * scenario's start-up depends on. With it, a scenario that passed is rebuilt
 * only after its own directory or those shared inputs change; without it,
 * every sandbox is built on every call.
 */
export interface PreflightStampOptions {
  /** JSON file the passed scenarios are recorded in. */
  path: string;
  /** `sharedInputsHash()` of the tree the scenarios run against. */
  shared: string;
}

interface PreflightStamp {
  version: 1;
  shared: string;
  /** `<ide>:<scenarioId>` → hash of the scenario's directory when it passed. */
  passed: Record<string, string>;
}

async function sha256Hex(data: Uint8Array | string): Promise<string> {
  const bytes = typeof data === "string"
    ? new TextEncoder().encode(data)
    : data;
  const buf = new ArrayBuffer(bytes.byteLength);
  new Uint8Array(buf).set(bytes);
  const digest = await crypto.subtle.digest("SHA-256", buf);
  return Array.from(new Uint8Array(digest)).map((b) =>
    b.toString(16).padStart(2, "0")
  ).join("");
}

/** One hash over the paths and contents of the files under `dir` that `keep` accepts. */
async function hashTree(
  root: string,
  dir: string,
  keep: (rel: string) => boolean,
): Promise<string[]> {
  const lines: string[] = [];
  let stat: Deno.FileInfo;
  try {
    stat = await Deno.stat(dir);
  } catch {
    return lines;
  }
  if (stat.isFile) {
    const rel = relative(root, dir).replaceAll("\\", "/");
    return [`${rel}:${await sha256Hex(await Deno.readFile(dir))}`];
  }
  for await (
    const entry of walk(dir, { includeDirs: false, followSymlinks: false })
  ) {
    const rel = relative(root, entry.path).replaceAll("\\", "/");
    if (!keep(rel)) continue;
    lines.push(`${rel}:${await sha256Hex(await Deno.readFile(entry.path))}`);
  }
  return lines.sort();
}

/**
 * Hash of what every scenario's start-up shares: the framework files a sandbox
 * can receive (everything outside the `acceptance-tests/` directories), the
 * runner library without its unit tests, the check itself and the arm list.
 */
export async function sharedInputsHash(
  root: string = Deno.cwd(),
): Promise<string> {
  const lines = [
    ...await hashTree(
      root,
      join(root, "framework"),
      (rel) => !rel.includes("/acceptance-tests/"),
    ),
    ...await hashTree(
      root,
      join(root, "scripts", "acceptance-tests", "lib"),
      (rel) => !rel.endsWith("_test.ts"),
    ),
    ...await hashTree(
      root,
      join(root, "scripts", "check-scenario-setup.ts"),
      () => true,
    ),
    ...await hashTree(
      root,
      join(root, "acceptance-tests", "config.json"),
      () => true,
    ),
  ];
  return await sha256Hex(lines.join("\n"));
}

/**
 * Hash of the scenario's own directory (`mod.ts` and the fixture), or `null`
 * when there is no directory to read — such a scenario is never remembered.
 */
async function scenarioInputsHash(
  scenario: BenchmarkScenario,
): Promise<string | null> {
  if (!scenario.fixturePath) return null;
  const dir = dirname(scenario.fixturePath);
  const lines = await hashTree(dir, dir, () => true);
  if (lines.length === 0) return null;
  return await sha256Hex(lines.join("\n"));
}

async function readStamp(path: string): Promise<PreflightStamp | null> {
  try {
    const stamp = JSON.parse(await Deno.readTextFile(path)) as PreflightStamp;
    return stamp.version === 1 && typeof stamp.passed === "object"
      ? stamp
      : null;
  } catch {
    return null;
  }
}

/**
 * Preflight every startable scenario on the default arm, and every scenario
 * with its own `setup()` on each other arm as well, `concurrency` at a time.
 * `setup()` learns the arm's config dir from the runner, so a scenario can
 * start on one arm and abort on another (a hard-coded `.claude/` path).
 *
 * With `stamp`, a scenario recorded as passed under the same shared inputs and
 * the same scenario directory is not rebuilt (`reused` counts those); only a
 * pass is ever recorded.
 */
export async function preflightAll(
  scenarios: readonly BenchmarkScenario[],
  defaultIde: string,
  otherIdes: readonly string[],
  concurrency: number,
  stamp?: PreflightStampOptions,
): Promise<
  { failures: PreflightFailure[]; sandboxes: number; reused: number }
> {
  type Job = {
    scenario: BenchmarkScenario;
    adapter: AgentAdapter;
    hash: string | null;
  };
  const startable = startableScenarios(scenarios);
  const hashes = new Map<string, string | null>();
  if (stamp) {
    for (const s of startable) hashes.set(s.id, await scenarioInputsHash(s));
  }
  const planned: Job[] = [];
  const defaultAdapter = createAdapter(defaultIde);
  for (const scenario of startable) {
    planned.push({
      scenario,
      adapter: defaultAdapter,
      hash: hashes.get(scenario.id) ?? null,
    });
  }
  for (const ide of otherIdes) {
    if (ide === defaultIde) continue;
    const adapter = createAdapter(ide);
    for (const scenario of startable.filter(hasOwnSetup)) {
      planned.push({
        scenario,
        adapter,
        hash: hashes.get(scenario.id) ?? null,
      });
    }
  }

  const stampKey = (j: Job) => `${j.adapter.ide}:${j.scenario.id}`;
  const previous = stamp ? await readStamp(stamp.path) : null;
  const known = previous && stamp && previous.shared === stamp.shared
    ? previous.passed
    : {};
  // Entries of scenarios outside this call (a filtered run) stay as they are.
  const passed: Record<string, string> = { ...known };
  const jobs = planned.filter((j) =>
    j.hash === null || known[stampKey(j)] !== j.hash
  );

  const failures: PreflightFailure[] = [];
  let next = 0;
  async function worker(): Promise<void> {
    while (next < jobs.length) {
      const job = jobs[next++];
      const message = await preflightScenario(job.scenario, job.adapter);
      if (message !== null) {
        delete passed[stampKey(job)];
        failures.push({
          scenarioId: job.scenario.id,
          ide: job.adapter.ide,
          message,
        });
      } else if (job.hash !== null) {
        passed[stampKey(job)] = job.hash;
      }
    }
  }
  await Promise.all(
    Array.from({ length: Math.max(1, concurrency) }, () => worker()),
  );
  failures.sort((a, b) =>
    a.scenarioId.localeCompare(b.scenarioId) || a.ide.localeCompare(b.ide)
  );
  if (stamp) {
    const next: PreflightStamp = { version: 1, shared: stamp.shared, passed };
    await Deno.mkdir(dirname(stamp.path), { recursive: true });
    await Deno.writeTextFile(stamp.path, JSON.stringify(next, null, 2) + "\n");
  }
  return {
    failures,
    sandboxes: jobs.length,
    reused: planned.length - jobs.length,
  };
}
