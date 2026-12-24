/**
 * Runs every acceptance scenario's start-up path without an agent
 * ([REF:fr:accept.preflight | FR-ACCEPT.PREFLIGHT]): imports the module,
 * builds the sandbox as the runner does, calls `setup()`, and stops before the
 * agent would start. Exits 1 when a scenario cannot start on some arm.
 *
 * A scenario that passed is remembered in the gitignored
 * `acceptance-tests/cache/preflight.json` and rebuilt only after its own
 * directory, the framework, the runner library or the arm list changes;
 * `--no-cache` rebuilds every sandbox. A fresh checkout (CI) has no such file
 * and checks everything.
 *
 * Usage: deno run -A scripts/check-scenario-setup.ts [-f <id-substring>]
 *        [-j <sandboxes at once>] [--no-cache]
 */
import { join, relative } from "@std/path";
import { parse } from "@std/flags";
import {
  discoverScenariosWithFailures,
  type ScenarioImportFailure,
} from "./acceptance-tests/lib/acceptance_discovery.ts";
import {
  preflightAll,
  type PreflightFailure,
  sharedInputsHash,
  startableScenarios,
} from "./acceptance-tests/lib/preflight.ts";
import { loadConfig } from "./acceptance-tests/lib/llm.ts";

/** Sandboxes built at once: the work is file copies and short git commands. */
const CONCURRENCY = Math.min(8, navigator.hardwareConcurrency || 4);

/** The lines the check prints for its findings; empty when there are none. */
export function formatFailures(
  importFailures: readonly ScenarioImportFailure[],
  failures: readonly PreflightFailure[],
  root: string,
): string[] {
  const lines: string[] = [];
  for (const f of importFailures) {
    lines.push(
      `[scenario-setup] ${relative(root, f.path)}: module does not import — ${
        firstLine(f.error)
      }`,
    );
  }
  for (const f of failures) {
    lines.push(
      `[scenario-setup] ${f.scenarioId} (${f.ide} arm): cannot start — ${
        firstLine(f.message)
      }`,
    );
  }
  return lines;
}

function firstLine(text: string): string {
  return text.split("\n")[0];
}

/** Run `fn` with `console.log` muted: the runner narrates every copy step. */
async function quietly<T>(fn: () => Promise<T>): Promise<T> {
  const original = console.log;
  console.log = () => {};
  try {
    return await fn();
  } finally {
    console.log = original;
  }
}

async function main(): Promise<void> {
  const args = parse(Deno.args, {
    string: ["filter", "jobs"],
    boolean: ["no-cache"],
    alias: { f: "filter", j: "jobs" },
  });
  const jobs = args.jobs ? parseInt(args.jobs, 10) : CONCURRENCY;
  console.log("Checking that every acceptance scenario can start...");
  const config = await loadConfig();
  const defaultIde = config.default_ides[0];
  const otherIdes = Object.keys(config.ides).filter((i) => i !== defaultIde);
  const { scenarios, importFailures } = await discoverScenariosWithFailures();
  const selected = args.filter
    ? scenarios.filter((s) => s.id.includes(String(args.filter)))
    : scenarios;
  const started = performance.now();
  const stamp = args["no-cache"] ? undefined : {
    path: join(Deno.cwd(), "acceptance-tests", "cache", "preflight.json"),
    shared: await sharedInputsHash(),
  };
  const { failures, sandboxes, reused } = await quietly(() =>
    preflightAll(selected, defaultIde, otherIdes, jobs, stamp)
  );
  const lines = formatFailures(importFailures, failures, Deno.cwd());
  for (const line of lines) console.error(line);
  const startable = startableScenarios(selected).length;
  const seconds = ((performance.now() - started) / 1000).toFixed(1);
  const scope =
    `${startable} scenario(s) on the ${defaultIde} arm, those with their own setup() also on ${
      otherIdes.join(", ") || "no other arm"
    } — ${sandboxes} sandbox(es) built, ${reused} unchanged since they last passed, ${seconds} s`;
  if (lines.length > 0) {
    console.error(
      `\n${lines.length} scenario start-up failure(s). Checked ${scope}.`,
    );
    Deno.exit(1);
  }
  console.log(`OK — every scenario reaches the agent start. Checked ${scope}.`);
}

if (import.meta.main) {
  await main();
}
