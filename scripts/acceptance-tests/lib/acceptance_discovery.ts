/**
 * Benchmark scenario discovery + filter/override helpers.
 * Walks `framework/<pack>/{skills,agents,acceptance-tests}/.../mod.ts`.
 */
import { dirname, join, relative } from "@std/path";
import { existsSync, walk } from "@std/fs";
import type { BenchmarkScenario } from "./types.ts";

/**
 * Imports benchmark scenario modules from a directory tree.
 * Looks for mod.ts files inside acceptance-tests/ subdirectories.
 */
async function importScenariosFromDir(
  dir: string,
  packName: string,
  scenarios: BenchmarkScenario[],
  importFailures: ScenarioImportFailure[],
): Promise<void> {
  if (!existsSync(dir)) return;

  for await (
    const entry of walk(dir, {
      maxDepth: 10,
      includeFiles: true,
      match: [/mod\.ts$/],
    })
  ) {
    if (
      !entry.path.includes("/acceptance-tests/") ||
      entry.path.includes("/fixture/")
    ) {
      continue;
    }
    try {
      const module = await import(`file://${entry.path}`);
      for (const exportName in module) {
        const value = module[exportName];
        if (
          value && typeof value === "object" && "id" in value &&
          "userQuery" in value
        ) {
          const scenario = value as BenchmarkScenario;
          if (!scenario.fixturePath) {
            scenario.fixturePath = join(dirname(entry.path), "fixture");
          }
          scenario.pack = packName;
          scenarios.push(scenario);
        }
      }
    } catch (e) {
      importFailures.push({ path: entry.path, error: String(e) });
    }
  }
}

/**
 * A scenario module the runner could not load. Its scenario is in no list, so
 * nothing downstream can count it: it has to be named where it is found.
 */
export interface ScenarioImportFailure {
  /** Absolute path of the `mod.ts`. */
  path: string;
  /** The import error, as text. */
  error: string;
}

/**
 * Walks `framework/<pack>/skills/`, `framework/<pack>/agents/`, and
 * `framework/<pack>/acceptance-tests/` for scenario `mod.ts` files and returns
 * the modules that failed to import next to the scenarios that loaded
 * ([REF:fr:accept.preflight | FR-ACCEPT.PREFLIGHT]).
 */
export async function discoverScenariosWithFailures(
  frameworkDir: string = join(Deno.cwd(), "framework"),
): Promise<
  { scenarios: BenchmarkScenario[]; importFailures: ScenarioImportFailure[] }
> {
  const scenarios: BenchmarkScenario[] = [];
  const importFailures: ScenarioImportFailure[] = [];

  if (!existsSync(frameworkDir)) {
    return { scenarios, importFailures };
  }

  for await (const packEntry of Deno.readDir(frameworkDir)) {
    if (!packEntry.isDirectory) continue;

    // framework/<pack>/{skills,agents}/<name>/acceptance-tests/*/mod.ts
    for (const kind of ["skills", "agents", "acceptance-tests"]) {
      await importScenariosFromDir(
        join(frameworkDir, packEntry.name, kind),
        packEntry.name,
        scenarios,
        importFailures,
      );
    }
  }

  return { scenarios, importFailures };
}

/**
 * The scenarios that loaded. A module that failed to import is only warned
 * about here; a caller that must not lose it uses
 * `discoverScenariosWithFailures`.
 */
export async function discoverScenarios(): Promise<BenchmarkScenario[]> {
  const { scenarios, importFailures } = await discoverScenariosWithFailures();
  for (const f of importFailures) {
    console.warn(
      `  Warning: Failed to import scenario from ${f.path}: ${f.error}`,
    );
  }
  return scenarios;
}

/**
 * One line per scenario module that did not import. The runner and the
 * parallel mode's `--list` print them and exit non-zero: a module that is not
 * loaded has no id, so it is in no batch and in no summary, and a sweep that
 * went on without a word would report a full pass over a partial set.
 */
export function importFailureLines(
  failures: readonly ScenarioImportFailure[],
  root: string,
): string[] {
  return failures.map((f) =>
    `${relative(root, f.path)}: ${f.error.split("\n")[0]}`
  );
}

/**
 * Apply --filter (substring), --ids (exact ids) and --skill-override to the
 * discovered scenario set. An id in `ids` that names no scenario throws: a
 * caller that lists ids expects each of them to run.
 */
export function selectScenarios(
  allScenarios: BenchmarkScenario[],
  filter: string | undefined,
  skillOverride: string | undefined,
  ids?: readonly string[],
): BenchmarkScenario[] {
  let scenariosToRun = filter
    ? allScenarios.filter((s) => s.id.includes(String(filter)))
    : allScenarios;
  if (ids) {
    const byId = new Map(scenariosToRun.map((s) => [s.id, s]));
    const unknown = ids.filter((id) => !byId.has(id));
    if (unknown.length > 0) {
      throw new Error(
        `--ids names ${unknown.length} scenario(s) that do not exist: ${
          unknown.join(", ")
        }. Run with --list to see the ids.`,
      );
    }
    scenariosToRun = [...new Set(ids)].map((id) => byId.get(id)!);
  }

  // Apply skill override: repoint filtered scenarios to a different skill.
  // Useful for A/B testing (e.g., run review-and-commit acceptance tests against ship).
  if (skillOverride) {
    scenariosToRun = scenariosToRun
      .filter((s) => s.skill) // only skill-based scenarios
      .map((s) => {
        const originalSkill = s.skill!;
        // Shallow-clone to avoid mutating the original scenario object
        const clone = Object.create(
          Object.getPrototypeOf(s),
          Object.getOwnPropertyDescriptors(s),
        ) as typeof s;
        clone.skill = skillOverride;
        clone.id = s.id.replace(originalSkill, skillOverride);
        clone.userQuery = s.userQuery.replace(
          `/${originalSkill}`,
          `/${skillOverride}`,
        );
        return clone;
      });
    console.log(
      `Skill override: ${
        scenariosToRun[0]?.skill ?? "?"
      } (original skill replaced in ${scenariosToRun.length} scenarios)`,
    );
  }
  return scenariosToRun;
}
