/**
 * What each finished scenario run decided, as one JSON line per run
 * ([REF:fr:accept.triage | FR-ACCEPT.TRIAGE]).
 *
 * The same line goes to two files:
 *   - `<run dir>/results.jsonl` — the verdicts of one invocation, so a later
 *     command knows what failed in it;
 *   - `acceptance-tests/cache/verdicts.jsonl` — the local, gitignored journal
 *     of every invocation in this checkout.
 *
 * The result cache cannot serve here: it keeps one slot per scenario and only
 * passes. The journal keeps failures too, under the cache's own content hash,
 * so two different verdicts under one hash show a scenario that is unstable on
 * an unchanged tree. Lines are appended as runs finish, so a killed sweep still
 * leaves the verdicts it reached.
 */
import { dirname, join } from "@std/path";
import {
  computeCacheKey,
  type JudgeKeyFields,
  MAX_REASON_LEN,
} from "./cache.ts";
import type { BenchmarkResult, BenchmarkScenario } from "./types.ts";

export type Verdict = "passed" | "failed" | "infra";

export interface VerdictRecord {
  recordedAt: string;
  scenarioId: string;
  ide: string;
  agentModel: string;
  /** Content hash of everything that decides the verdict — see `cache.ts`. */
  inputsKey: string;
  /** Name of the run directory that holds the traces. */
  run: string;
  verdict: Verdict;
  /** Failed checklist items, or the first line of the infrastructure error. */
  reason: string;
  /** Commit the run was made on, when it was a re-run on the base commit. */
  base?: string;
  /** Set when `--skill-override` replaced the skill under test. */
  skillOverride?: string;
}

/** Name of the per-run file inside a run directory. */
export const RESULTS_FILE = "results.jsonl";

/** The checkout's journal of verdicts. */
export function journalPath(root: string = Deno.cwd()): string {
  return join(root, "acceptance-tests", "cache", "verdicts.jsonl");
}

/** The settings a verdict depends on besides the files that are hashed. */
export interface VerdictKeySetup {
  adapter: { ide: string };
  agentModel: string;
  agentEffort: string;
  judgeConfig: JudgeKeyFields;
}

/**
 * The result cache's key for one run of the scenario. `runs` is pinned to 1:
 * each line describes a single run, whatever `-n` the invocation used.
 */
export function verdictKey(
  scenario: BenchmarkScenario,
  setup: VerdictKeySetup,
  ideCliVersion: string,
): Promise<string> {
  return computeCacheKey({
    scenario,
    ide: setup.adapter.ide,
    agentModel: setup.agentModel,
    agentEffort: setup.agentEffort,
    judge: setup.judgeConfig,
    runs: 1,
    ideCliVersion,
  });
}

/** The journal line of one finished run. */
export function toVerdictRecord(
  result: BenchmarkResult,
  meta: Pick<VerdictRecord, "ide" | "inputsKey" | "run" | "skillOverride">,
): VerdictRecord {
  const verdict: Verdict = result.infraError
    ? "infra"
    : result.success
    ? "passed"
    : "failed";
  const reason = verdict === "infra"
    ? result.infraError!.split("\n")[0].slice(0, MAX_REASON_LEN)
    : verdict === "failed"
    ? Object.entries(result.checklistResults).filter(([, r]) => !r.pass)
      .map(([id]) => id).join(", ")
    : "";
  return {
    recordedAt: new Date().toISOString(),
    scenarioId: result.scenarioId,
    ide: meta.ide,
    agentModel: result.model,
    inputsKey: meta.inputsKey,
    run: meta.run,
    verdict,
    reason,
    ...(meta.skillOverride ? { skillOverride: meta.skillOverride } : {}),
  };
}

/** Append the records in one write, so parallel runners do not mix lines. */
export async function appendVerdicts(
  path: string,
  records: readonly VerdictRecord[],
): Promise<void> {
  if (records.length === 0) return;
  await Deno.mkdir(dirname(path), { recursive: true });
  await Deno.writeTextFile(
    path,
    records.map((r) => JSON.stringify(r) + "\n").join(""),
    { append: true },
  );
}

/** Every record of the file in order; an absent file holds none. */
export async function readVerdicts(path: string): Promise<VerdictRecord[]> {
  let text: string;
  try {
    text = await Deno.readTextFile(path);
  } catch (e) {
    if (e instanceof Deno.errors.NotFound) return [];
    throw e;
  }
  return text.split("\n").flatMap((line, i) => {
    if (line.trim() === "") return [];
    try {
      return [JSON.parse(line) as VerdictRecord];
    } catch (e) {
      throw new Error(
        `${path}:${i + 1} is not a verdict record (${
          e instanceof Error ? e.message : e
        }). Delete the line, or the file to start the record anew.`,
      );
    }
  });
}
