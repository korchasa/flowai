/**
 * Why a scenario failed: new on this branch, failing on the base commit as
 * well, unstable, or an infrastructure or judge fault
 * ([REF:fr:accept.triage | FR-ACCEPT.TRIAGE]).
 *
 * `classifyFailure` is the only place that decides. The runner calls it after
 * a sweep with what the journal already knows; `scripts/task-acceptance-triage.ts`
 * calls it again after re-running the failed scenarios on the branch and on the
 * base commit. The runner itself still re-runs nothing (FR-ACCEPT.INFRA-ABORT).
 */
import { join } from "@std/path";
import {
  appendVerdicts,
  journalPath,
  readVerdicts,
  RESULTS_FILE,
  type Verdict,
  type VerdictRecord,
} from "./verdicts.ts";

export type Cause =
  | "new"
  | "base"
  | "unstable"
  | "infra"
  /** The evidence so far does not decide. */
  | "undecided"
  /** Every repeat of the current tree passed: it changed since the sweep. */
  | "passes-now";

export interface Evidence {
  /** Verdicts of the branch under one and the same content hash. */
  branch: readonly Verdict[];
  /** Verdicts on the base commit; `absent` when it has no such scenario. */
  base: readonly Verdict[] | "absent";
}

export interface FailureCause extends Evidence {
  scenarioId: string;
  cause: Cause;
  /** Failed checklist items or the infrastructure error. */
  reason: string;
}

const count = (verdicts: readonly Verdict[], v: Verdict) =>
  verdicts.filter((x) => x === v).length;

export function classifyFailure({ branch, base }: Evidence): Cause {
  const failed = count(branch, "failed");
  const passed = count(branch, "passed");
  if (failed + passed === 0) return "infra";
  // Both verdicts on an unchanged tree: the change cannot be what flips it.
  if (failed > 0 && passed > 0) return "unstable";
  if (failed === 0) return "passes-now";
  if (base !== "absent") {
    if (count(base, "failed") > 0) return "base";
    if (count(base, "passed") === 0) return "undecided";
  }
  // One failure may be the unstable kind, so "new" needs it to repeat.
  return failed >= 2 ? "new" : "undecided";
}

/**
 * The scenarios one invocation failed, with their records, by the runner's own
 * threshold: with `-n` runs a scenario passes when at least half of them do.
 */
export function sweepFailures(
  records: readonly VerdictRecord[],
): Map<string, VerdictRecord[]> {
  const byId = new Map<string, VerdictRecord[]>();
  for (const r of records) {
    byId.set(r.scenarioId, [...(byId.get(r.scenarioId) ?? []), r]);
  }
  for (const [id, runs] of byId) {
    const passed = runs.filter((r) => r.verdict === "passed").length;
    if (passed >= Math.ceil(runs.length / 2)) byId.delete(id);
  }
  return byId;
}

/** Recorded verdicts of the branch for one scenario under one content hash. */
export function branchVerdicts(
  journal: readonly VerdictRecord[],
  scenarioId: string,
  inputsKey: string,
): Verdict[] {
  return journal.filter((r) =>
    r.base === undefined && r.scenarioId === scenarioId &&
    r.inputsKey === inputsKey
  ).map((r) => r.verdict);
}

/** Recorded verdicts of one scenario on the given base commit. */
export function baseVerdicts(
  journal: readonly VerdictRecord[],
  scenarioId: string,
  sha: string,
  arm: { ide: string; agentModel: string },
): Verdict[] {
  return journal.filter((r) =>
    r.base === sha && r.scenarioId === scenarioId && r.ide === arm.ide &&
    r.agentModel === arm.agentModel
  ).map((r) => r.verdict);
}

/** What a finished sweep can say about its failures without re-running any. */
export function causesFromJournal(
  sweep: readonly VerdictRecord[],
  journal: readonly VerdictRecord[],
  baseSha: string | undefined,
): FailureCause[] {
  return [...sweepFailures(sweep)].map(([scenarioId, runs]) => {
    const last = runs[runs.length - 1];
    const measured = runs.some((r) => r.verdict !== "infra");
    const evidence: Evidence = {
      // A sweep that measured nothing stays an infrastructure fault, whatever
      // earlier runs of the same tree said.
      branch: measured
        ? branchVerdicts(journal, scenarioId, last.inputsKey)
        : runs.map((r) => r.verdict),
      base: baseSha ? baseVerdicts(journal, scenarioId, baseSha, last) : [],
    };
    const failing = runs.findLast((r) => r.verdict === "failed") ?? last;
    return {
      scenarioId,
      cause: classifyFailure(evidence),
      ...evidence,
      reason: failing.reason,
    };
  });
}

const HEADINGS: [Cause, string][] = [
  ["new", "New on this branch"],
  ["base", "Fails on the base commit as well"],
  ["unstable", "Unstable"],
  ["infra", "Infrastructure or judge fault, nothing measured"],
  ["undecided", "Not decided yet"],
  ["passes-now", "Passes now, the inputs changed since the sweep"],
];

function tally(label: string, verdicts: readonly Verdict[]): string {
  const aborted = count(verdicts, "infra");
  const measured = verdicts.length - aborted;
  return `${label} ${count(verdicts, "passed")}/${measured} passed` +
    (aborted > 0 ? ` (${aborted} not measured)` : "");
}

/** The report: one group per cause, and the command that settles the open ones. */
export function causeLines(
  causes: readonly FailureCause[],
  triageCommand: string,
): string[] {
  const lines: string[] = [];
  for (const [cause, heading] of HEADINGS) {
    const group = causes.filter((c) => c.cause === cause);
    if (group.length === 0) continue;
    lines.push(`${heading} (${group.length}):`);
    for (const c of group) {
      const parts = [tally("branch", c.branch)];
      if (c.base === "absent") parts.push("no such scenario on the base");
      else if (c.base.length > 0) parts.push(tally("base", c.base));
      lines.push(
        `  ${c.scenarioId} — ${parts.join(", ")}` +
          (c.reason ? `; ${c.reason}` : ""),
      );
    }
    if (cause === "infra") {
      const ids = group.map((c) => c.scenarioId).join(",");
      lines.push(`  Re-run: deno task acceptance-tests --ids ${ids}`);
    }
    if (cause === "undecided") lines.push(`  Decide with: ${triageCommand}`);
  }
  return lines;
}

async function git(
  cwd: string,
  args: string[],
): Promise<{ ok: boolean; stdout: string; stderr: string }> {
  const out = await new Deno.Command("git", { args, cwd }).output();
  const text = (b: Uint8Array) => new TextDecoder().decode(b).trim();
  return {
    ok: out.success,
    stdout: text(out.stdout),
    stderr: text(out.stderr),
  };
}

/**
 * The commit the branch left `ref` at, or `null` when git cannot name one.
 * `sameTree`: the checkout is that very commit with nothing changed, so there
 * is no branch to blame and a run here is a run on the base.
 */
export async function resolveBase(
  root: string,
  ref: string,
): Promise<{ sha: string; sameTree: boolean } | null> {
  const base = await git(root, ["merge-base", "HEAD", ref]);
  if (!base.ok) return null;
  const head = await git(root, ["rev-parse", "HEAD"]);
  const status = await git(root, ["status", "--porcelain"]);
  return {
    sha: base.stdout,
    sameTree: head.stdout === base.stdout && status.ok && status.stdout === "",
  };
}

export interface ArmSetup {
  ide: string;
  agentModel: string;
  parallel: number;
}

/**
 * Run the scenarios with the runner of the checkout `root` and return its
 * verdicts. A red exit code is expected here; a runner that was interrupted or
 * left no verdicts is an error, because "no failures" would be a false answer.
 */
export async function runScenarios(
  root: string,
  ids: readonly string[],
  runs: number,
  runDir: string,
  setup: ArmSetup,
): Promise<VerdictRecord[]> {
  const args = [
    ["--ids", ids.join(",")],
    ["-n", String(runs)],
    ["-p", String(setup.parallel)],
    ["-i", setup.ide],
    ["-m", setup.agentModel],
    ["--run-dir", runDir],
  ].flat();
  const { code, signal } = await new Deno.Command("deno", {
    args: ["task", "acceptance-tests", ...args, "--no-cache"],
    cwd: root,
    stdin: "null",
    stdout: "inherit",
    stderr: "inherit",
  }).spawn().status;
  const interrupted = signal !== null || code === 130 || code === 143;
  const records = await readVerdicts(join(runDir, RESULTS_FILE));
  if (interrupted || records.length === 0) {
    throw new Error(
      `The acceptance runner in ${root} ${
        interrupted ? "was interrupted" : "left no verdicts"
      } (${signal ?? `exit code ${code}`}); its output is above.`,
    );
  }
  return records;
}

/** Ids of the scenarios the checkout `root` has. */
export async function listScenarioIds(root: string): Promise<Set<string>> {
  const out = await new Deno.Command("deno", {
    args: ["task", "acceptance-tests", "--list"],
    cwd: root,
    stderr: "piped",
  }).output();
  if (!out.success) {
    throw new Error(
      `Listing the scenarios of ${root} failed: ${
        new TextDecoder().decode(out.stderr)
      }`,
    );
  }
  return new Set(
    new TextDecoder().decode(out.stdout).split("\n").filter((l) => l !== ""),
  );
}

/**
 * Check `sha` out into a temporary detached worktree for the duration of `fn`.
 * The gitignored store of agent bridges is linked from `root`; the credentials
 * come through the environment, so no `.env` is copied.
 */
export async function withBaseWorktree<T>(
  root: string,
  sha: string,
  fn: (dir: string) => Promise<T>,
): Promise<T> {
  const bridges = await Deno.realPath(join(root, ".acp-bridges"));
  const parent = await Deno.makeTempDir({ prefix: "acceptance-triage-" });
  const dir = join(parent, "base");
  // Ctrl-C reaches the child runner as well; without a listener this process
  // would die first and leave the worktree registered.
  const keepAlive = () => {};
  Deno.addSignalListener("SIGINT", keepAlive);
  try {
    const added = await git(root, ["worktree", "add", "--detach", dir, sha]);
    if (!added.ok) throw new Error(`git worktree add: ${added.stderr}`);
    await Deno.symlink(bridges, join(dir, ".acp-bridges"));
    return await fn(dir);
  } finally {
    Deno.removeSignalListener("SIGINT", keepAlive);
    // --force: the linked store and the generated skills are untracked there.
    const gone = await git(root, ["worktree", "remove", "--force", dir]);
    if (!gone.ok) console.error(`git worktree remove: ${gone.stderr}`);
    await Deno.remove(parent, { recursive: true });
  }
}

export interface TriageInput extends ArmSetup {
  root: string;
  /** Scenarios to decide, with the content hash of the tree as it is now. */
  targets: readonly { scenarioId: string; inputsKey: string; reason: string }[];
  /** Verdicts of the sweep under triage; empty when only ids were given. */
  sweep: readonly VerdictRecord[];
  base: { sha: string; sameTree: boolean };
  /** Repeats on the branch. */
  runs: number;
  /** Ignore the journal: count only the sweep and the runs made here. */
  fresh: boolean;
  /** New directory for the traces of the re-runs. */
  outDir: string;
}

/**
 * Decide the cause of each failure with as few runs as it takes: nothing for a
 * scenario the journal already shows unstable, `runs` repeats on the branch for
 * the rest, and one run on the base only for those that failed every repeat and
 * have no recorded verdict there.
 */
export async function triageFailures(
  input: TriageInput,
): Promise<FailureCause[]> {
  const { root, targets, base } = input;
  const journalFile = journalPath(root);
  const known = input.fresh ? [] : await readVerdicts(journalFile);
  const state = new Map(targets.map((t) => [t.scenarioId, {
    ...t,
    branch: branchVerdicts(
      input.fresh ? input.sweep : known,
      t.scenarioId,
      t.inputsKey,
    ),
    base: [] as Verdict[] | "absent",
  }]));

  const toRepeat = [...state.values()].filter((s) =>
    classifyFailure(s) !== "unstable"
  );
  if (toRepeat.length > 0) {
    console.log(
      `\nTriage: ${toRepeat.length} scenario(s) × ${input.runs} on the branch`,
    );
    const repeats = await runScenarios(
      root,
      toRepeat.map((s) => s.scenarioId),
      input.runs,
      join(input.outDir, "branch"),
      input,
    );
    for (const s of toRepeat) {
      const mine = repeats.filter((r) => r.scenarioId === s.scenarioId);
      // Verdicts of another tree do not add up: an edit after the hash was
      // taken leaves only the repeats.
      if (mine.some((r) => r.inputsKey !== s.inputsKey)) s.branch = [];
      s.branch.push(...mine.map((r) => r.verdict));
      s.reason = mine.findLast((r) => r.verdict === "failed")?.reason ||
        s.reason;
    }
  }

  // Every scenario that failed all its measured runs needs the base's word.
  const needBase = [...state.values()].filter((s) =>
    s.branch.includes("failed") && !s.branch.includes("passed")
  );
  for (const s of needBase) {
    s.base = base.sameTree
      ? [...s.branch]
      : baseVerdicts(known, s.scenarioId, base.sha, input);
  }
  const toMeasure = needBase.filter((s) =>
    classifyFailure({ branch: s.branch, base: s.base }) === "undecided" &&
    !s.base.includes("passed")
  );
  if (toMeasure.length > 0) {
    await withBaseWorktree(root, base.sha, async (dir) => {
      const present = await listScenarioIds(dir);
      const ids: string[] = [];
      for (const s of toMeasure) {
        if (present.has(s.scenarioId)) ids.push(s.scenarioId);
        else s.base = "absent";
      }
      if (ids.length === 0) return;
      console.log(
        `\nTriage: ${ids.length} scenario(s) × 1 on the base commit ${
          base.sha.slice(0, 8)
        }`,
      );
      const onBase = await runScenarios(
        dir,
        ids,
        1,
        join(input.outDir, "base"),
        input,
      );
      await appendVerdicts(
        journalFile,
        onBase.map((r) => ({ ...r, base: base.sha })),
      );
      for (const s of toMeasure) {
        if (s.base === "absent") continue;
        s.base = onBase.filter((r) => r.scenarioId === s.scenarioId)
          .map((r) => r.verdict);
      }
    });
  }

  return [...state.values()].map((s) => ({
    scenarioId: s.scenarioId,
    branch: s.branch,
    base: s.base,
    reason: s.reason,
    cause: classifyFailure(s),
  }));
}
