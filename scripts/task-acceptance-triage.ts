/**
 * task-acceptance-triage.ts — Why did these acceptance scenarios fail?
 *
 * Takes the failures of a finished acceptance run, re-runs them on the branch
 * and on the base commit as far as the local journal of verdicts leaves the
 * cause open, and prints them by cause
 * ([REF:fr:accept.triage | FR-ACCEPT.TRIAGE]).
 *
 * Usage: deno task acceptance-triage [--run <dir> | --ids <id,...>] [-n 3]
 */
import { join, resolve } from "@std/path";
import { parse } from "@std/flags";
import { loadConfig } from "./acceptance-tests/lib/llm.ts";
import { parseIds } from "./acceptance-tests/lib/acceptance_cli.ts";
import { buildRuntimeSetup } from "./acceptance-tests/lib/acceptance_runtime.ts";
import {
  discoverScenarios,
  selectScenarios,
} from "./acceptance-tests/lib/acceptance_discovery.ts";
import {
  readVerdicts,
  RESULTS_FILE,
  verdictKey,
  type VerdictRecord,
} from "./acceptance-tests/lib/verdicts.ts";
import {
  causeLines,
  causesFromJournal,
  type FailureCause,
  resolveBase,
  sweepFailures,
  triageFailures,
} from "./acceptance-tests/lib/triage.ts";

const HELP = `
Usage: deno task acceptance-triage [options]

Splits failed acceptance scenarios into: new on this branch, failing on the
base commit as well, unstable, infrastructure or judge fault. Re-runs call the
agent and the judge, so export CLAUDE_CODE_OAUTH_TOKEN as for acceptance-tests.

Options:
  --run <dir>       Finished run to take the failures from (default: acceptance-tests/runs/latest)
  --ids <id,...>    Decide these scenarios instead, e.g. after a parallel sweep of many small runs
  -n, --runs <n>    Repeats on the branch (default: 3)
  --base <ref>      Compare with the commit the branch left this ref at (default: origin/main)
  -i, --ide <s>     With --ids: IDE adapter (default: from config). A run brings its own
  -m, --model <s>   With --ids: agent model (default: from config). A run brings its own
  -p, --parallel    Max concurrent scenarios (default: 1)
  --fresh           Do not use verdicts recorded by earlier runs
  --help            Show this message

Exit code: 0 when every failure is unstable, on the base as well, or gone;
1 when one is new, undecided or was not measured.
`;

function parseArgs() {
  const args = parse(Deno.args, {
    string: ["run", "ids", "runs", "base", "ide", "model", "parallel"],
    boolean: ["fresh", "help"],
    alias: { n: "runs", i: "ide", m: "model", p: "parallel", h: "help" },
    default: { runs: "3", base: "origin/main", parallel: "1" },
    unknown: (arg) => {
      throw new Error(`Unknown argument: ${arg}\n${HELP}`);
    },
  });
  if (args.help) {
    console.log(HELP);
    Deno.exit(0);
  }
  if (args.run !== undefined && args.ids !== undefined) {
    throw new Error("--run and --ids are mutually exclusive.");
  }
  if (args.ids === undefined && (args.ide || args.model)) {
    throw new Error("-i and -m go with --ids: a run brings its own.");
  }
  for (const name of ["runs", "parallel"] as const) {
    if (!/^[1-9]\d*$/.test(args[name])) {
      throw new Error(`--${name} takes a positive whole number.`);
    }
  }
  return args;
}

/** The base commit, checked to carry a runner that records its verdicts. */
async function requireBase(root: string, ref: string) {
  const base = await resolveBase(root, ref);
  if (!base) {
    throw new Error(
      `No common commit with "${ref}". Fetch it, or name another with --base.`,
    );
  }
  const probe = await new Deno.Command("git", {
    args: [
      "cat-file",
      "-e",
      `${base.sha}:scripts/acceptance-tests/lib/verdicts.ts`,
    ],
    cwd: root,
    stderr: "null",
  }).output();
  if (!probe.success) {
    throw new Error(
      `The runner of the base commit ${base.sha.slice(0, 8)} predates the ` +
        `verdict record, so its result cannot be read. Name a later commit ` +
        `with --base.`,
    );
  }
  return base;
}

async function readSweep(runDir: string): Promise<VerdictRecord[]> {
  const path = join(runDir, RESULTS_FILE);
  const records = await readVerdicts(path);
  if (records.length === 0) {
    throw new Error(
      `${path} holds no verdicts: the run is from before they were recorded, ` +
        `or every scenario came from the cache. Name another run with --run, ` +
        `or scenarios with --ids.`,
    );
  }
  if (records.some((r) => r.skillOverride)) {
    throw new Error(
      "The run replaced its skill with --skill-override; there is no base to compare it with.",
    );
  }
  return records;
}

async function main(): Promise<void> {
  const args = parseArgs();
  const root = Deno.cwd();
  const config = await loadConfig();
  const ids = parseIds(args.ids);
  const sweep = ids ? [] : await readSweep(
    args.run
      ? resolve(args.run)
      : join(root, "acceptance-tests", "runs", "latest"),
  );

  // Aborted scenarios are already explained and stay the operator's to re-run.
  const infra: FailureCause[] = causesFromJournal(sweep, sweep, undefined)
    .filter((c) => c.cause === "infra");
  const failures = sweepFailures(sweep);
  for (const c of infra) failures.delete(c.scenarioId);
  const wanted = ids ?? [...failures.keys()];

  let decided: FailureCause[] = [];
  let heading = "";
  if (wanted.length > 0) {
    const setup = buildRuntimeSetup(
      {
        _: [],
        ide: sweep[0]?.ide ?? args.ide,
        model: sweep[0]?.agentModel ?? args.model,
        parallel: args.parallel,
      },
      config,
    );
    const base = await requireBase(root, args.base);
    const scenarios = selectScenarios(
      await discoverScenarios(),
      undefined,
      undefined,
      wanted,
    );
    const version = await setup.adapter.cliVersion();
    const targets = await Promise.all(scenarios.map(async (s) => ({
      scenarioId: s.id,
      inputsKey: await verdictKey(s, setup, version),
      reason: failures.get(s.id)?.findLast((r) => r.verdict === "failed")
        ?.reason ?? "",
    })));
    const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
    decided = await triageFailures({
      root,
      targets,
      sweep,
      base,
      runs: parseInt(args.runs, 10),
      fresh: args.fresh,
      outDir: join(root, "acceptance-tests", "runs", `triage-${stamp}`),
      ide: setup.adapter.ide,
      agentModel: setup.agentModel,
      parallel: setup.parallel,
    });
    heading = ` (base ${base.sha.slice(0, 8)}${
      base.sameTree ? ", this checkout" : ""
    })`;
  }

  const causes = [...decided, ...infra];
  if (causes.length === 0) {
    console.log("The run has no failed scenarios.");
    return;
  }
  console.log(`\n--- FAILURES BY CAUSE${heading} ---`);
  const undecided = decided.filter((c) => c.cause === "undecided")
    .map((c) => c.scenarioId).join(",");
  for (
    const line of causeLines(
      causes,
      `deno task acceptance-triage --ids ${undecided}`,
    )
  ) console.log(line);
  if (causes.some((c) => ["new", "undecided", "infra"].includes(c.cause))) {
    Deno.exit(1);
  }
}

if (import.meta.main) {
  try {
    await main();
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    Deno.exit(1);
  }
}
