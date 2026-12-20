/**
 * Experiment arm: an opt-in reshaping of the sandbox for one-off A/B studies
 * (documents/research/ship-as-instruction/). Off unless `FLOWAI_ACCEPT_ARM`
 * names a JSON file; with it unset every function here is a no-op, so the
 * runner behaves exactly as before.
 *
 * The arm file may say:
 * - `excludeSkills` — skill directories NOT copied into the sandbox; the
 *   runner's "target skill is mounted" check is skipped for them;
 * - `userInstructions` — a file written to `<bench-home>/.claude/CLAUDE.md`,
 *   the user-level (account) instruction file Claude Code loads at start;
 * - `queries` — scenario id → user query that replaces the scenario's own,
 *   for the agent and for the judge alike.
 *
 * Relative paths in the arm file resolve against the arm file's directory.
 */
import { dirname, isAbsolute, join } from "@std/path";

export interface ExperimentArm {
  excludeSkills: string[];
  userInstructions?: string;
  queries: Record<string, string>;
}

const ENV = "FLOWAI_ACCEPT_ARM";

/** Parses an arm file's JSON; fails loudly on unknown keys or wrong types. */
export function parseArm(raw: string, baseDir: string): ExperimentArm {
  const data = JSON.parse(raw) as Record<string, unknown>;
  const known = new Set(["excludeSkills", "userInstructions", "queries"]);
  for (const k of Object.keys(data)) {
    if (!known.has(k)) throw new Error(`${ENV}: unknown key "${k}"`);
  }
  const excludeSkills = data.excludeSkills ?? [];
  if (
    !Array.isArray(excludeSkills) ||
    !excludeSkills.every((s) => typeof s === "string")
  ) {
    throw new Error(`${ENV}: excludeSkills must be a string array`);
  }
  const queries = data.queries ?? {};
  if (
    typeof queries !== "object" || queries === null ||
    !Object.values(queries).every((q) => typeof q === "string")
  ) {
    throw new Error(`${ENV}: queries must map scenario ids to strings`);
  }
  let userInstructions: string | undefined;
  if (data.userInstructions !== undefined) {
    if (typeof data.userInstructions !== "string") {
      throw new Error(`${ENV}: userInstructions must be a path string`);
    }
    userInstructions = isAbsolute(data.userInstructions)
      ? data.userInstructions
      : join(baseDir, data.userInstructions);
  }
  return {
    excludeSkills,
    userInstructions,
    queries: queries as Record<string, string>,
  };
}

let cached: ExperimentArm | null | undefined;

/** The active arm, or null when `FLOWAI_ACCEPT_ARM` is unset. */
export function activeArm(): ExperimentArm | null {
  if (cached !== undefined) return cached;
  const path = Deno.env.get(ENV);
  cached = path ? parseArm(Deno.readTextFileSync(path), dirname(path)) : null;
  return cached;
}

/** True when the active arm keeps this skill out of the sandbox. */
export function isSkillExcluded(name: string): boolean {
  return activeArm()?.excludeSkills.includes(name) ?? false;
}

/**
 * Replaces the query of every scenario the arm names, on a clone (the
 * discovered scenario objects stay untouched). Scenarios the arm does not
 * name keep their own query.
 */
export function applyArmQueries<T extends { id: string; userQuery: string }>(
  scenarios: T[],
  arm: ExperimentArm | null = activeArm(),
): T[] {
  if (!arm) return scenarios;
  return scenarios.map((s) => {
    const q = arm.queries[s.id];
    if (q === undefined) return s;
    const clone = Object.create(
      Object.getPrototypeOf(s),
      Object.getOwnPropertyDescriptors(s),
    ) as T;
    clone.userQuery = q;
    return clone;
  });
}

/** Writes the arm's user-level instruction file into the bench-home. */
export async function writeArmUserInstructions(
  benchHome: string,
): Promise<void> {
  const path = activeArm()?.userInstructions;
  if (!path) return;
  await Deno.writeTextFile(
    join(benchHome, ".claude", "CLAUDE.md"),
    await Deno.readTextFile(path),
  );
}
