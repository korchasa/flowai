/**
 * implements [FR-BENCH-SWE.STOP](../../documents/requirements.md#fr-bench-swe.stop-stop-rule-fixed-before-the-campaign-ancfrbench-swe-stop):
 * Whether the next flowai repetition is worth paying for, by a rule fixed
 * before the campaign. Its thresholds are constants, not options: a rule tuned
 * after seeing the numbers raises the chance of a false "flowai helps".
 */
import {
  type Cell,
  type CellKey,
  LEGACY_CELL_EMULATOR_MODEL,
  LEGACY_CELL_STEP_TIMEOUT_MS,
} from "./cells.ts";

/** Solves per repetition flowai must lead by, after one, to earn a second. */
const MIN_LEAD = 1;
const ALPHA = 0.05;
const EPS = 1e-9;

export type StopVerdict =
  | "continue"
  | "no-improvement"
  | "better"
  | "worse"
  | "no-difference";

export interface StopDecision {
  /** Flowai repetitions the decision is based on. */
  reps: number;
  /** Solved tasks per repetition, flowai minus baseline. */
  lead: number;
  p: number;
  verdict: StopVerdict;
}

/**
 * Exact two-sided sign-flip test: how often a total at least this far from
 * zero appears when each instance's difference could as well have had the other
 * sign. Differences are integers, so the distribution is counted exactly.
 */
export function signFlipP(diffs: readonly number[]): number {
  let ways = new Map([[0, 1]]);
  for (const d of diffs) {
    const next = new Map<number, number>();
    for (const [sum, n] of ways) {
      for (const t of [sum + d, sum - d]) next.set(t, (next.get(t) ?? 0) + n);
    }
    ways = next;
  }
  const total = Math.abs(diffs.reduce((a, b) => a + b, 0));
  let extreme = 0;
  for (const [sum, n] of ways) if (Math.abs(sum) >= total) extreme += n;
  return extreme / 2 ** diffs.length;
}

/** Solves per instance over the first `upTo` repetitions of a cell. */
function solves(
  name: string,
  cell: Cell,
  upTo?: number,
): { reps: number; byId: Map<string, number> } {
  const reps = [...new Set(cell.tasks.map((t) => t.rep))].sort((a, b) => a - b);
  if (reps.length === 0) throw new Error(`${name}: no repetition recorded`);
  if (upTo !== undefined && upTo > reps.length) {
    throw new Error(
      `${name}: ${upTo} repetitions asked for, ${reps.length} recorded`,
    );
  }
  const byId = new Map(cell.header.taskSet.ids.map((id) => [id, 0]));
  const used = reps.slice(0, upTo);
  for (const rep of used) {
    const rows = new Map(
      cell.tasks.filter((t) => t.rep === rep).map((t) => [t.instanceId, t]),
    );
    const open = [...byId.keys()].filter((id) =>
      rows.get(id)?.status !== "measured"
    );
    if (open.length > 0) {
      throw new Error(
        `${name}: repetition ${rep} has ${open.length} missing or pending ` +
          `task(s), e.g. ${open[0]}; finish it first`,
      );
    }
    // One row without a verdict is a session that left nothing to grade; a
    // whole repetition without any was never sent to grading.
    if (![...rows.values()].some((t) => t.verdict)) {
      throw new Error(`${name}: repetition ${rep} is not graded`);
    }
    for (const [id, n] of byId) {
      if (rows.get(id)!.verdict?.resolved) byId.set(id, n + 1);
    }
  }
  return { reps: used.length, byId };
}

/** Everything that must be equal for the arms to differ only by flowai. */
function conditions(key: CellKey): Record<string, string> {
  const e = key.humanEmulator;
  return {
    ide: key.ide,
    model: key.model,
    effort: key.effort,
    stepTimeoutMs: String(key.stepTimeoutMs ?? LEGACY_CELL_STEP_TIMEOUT_MS),
    humanEmulator: e ? `${e.model}@${e.effort}` : LEGACY_CELL_EMULATOR_MODEL,
    contextProfile: key.contextProfile ?? "full",
  };
}

function assertComparable(base: Cell, flow: Cell): void {
  if (!base.header || !flow.header) {
    throw new Error("a cell has no cell.json — check the two paths");
  }
  if (base.header.key.arm !== "baseline" || flow.header.key.arm !== "flowai") {
    throw new Error("expected a baseline cell first and a flowai cell second");
  }
  const [b, f] = [conditions(base.header.key), conditions(flow.header.key)];
  for (const name of Object.keys(b)) {
    if (b[name] !== f[name]) {
      throw new Error(
        `the cells differ in ${name}: ${b[name]} against ${f[name]}`,
      );
    }
  }
  const ids = (c: Cell) => [...c.header.taskSet.ids].sort().join("\n");
  if (ids(base) !== ids(flow)) throw new Error("the task sets differ");
}

/** Decide on the first `reps` flowai repetitions; all of them by default. */
export function stopRule(base: Cell, flow: Cell, reps?: number): StopDecision {
  assertComparable(base, flow);
  const b = solves("baseline", base);
  const f = solves("flowai", flow, reps);
  // Per-instance rate difference, scaled to an integer by both rep counts.
  const diffs = [...b.byId].map(([id, n]) =>
    f.byId.get(id)! * b.reps - n * f.reps
  );
  const total = diffs.reduce((x, y) => x + y, 0);
  const lead = total / (b.reps * f.reps);
  const p = signFlipP(diffs);
  let verdict: StopVerdict;
  if (f.reps === 1) {
    verdict = lead <= MIN_LEAD + EPS ? "no-improvement" : "continue";
  } else if (p <= ALPHA) verdict = total > 0 ? "better" : "worse";
  else verdict = "no-difference";
  return { reps: f.reps, lead, p, verdict };
}

const VERDICT_TEXT: Record<StopVerdict, string> = {
  "continue": "CONTINUE with repetition 2",
  "no-improvement": "STOP: no improvement shown",
  "better": "STOP: flowai is better",
  "worse": "STOP: flowai is worse",
  "no-difference": "STOP: no difference shown",
};

export function describeDecision(d: StopDecision): string {
  return `flowai repetitions: ${d.reps}; lead ${d.lead >= 0 ? "+" : ""}` +
    `${d.lead.toFixed(2)} solved tasks per repetition; sign-flip p = ` +
    `${d.p.toFixed(3)} → ${VERDICT_TEXT[d.verdict]}`;
}
