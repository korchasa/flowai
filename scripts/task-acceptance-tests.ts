/**
 * task-acceptance-tests.ts — Discovers and runs acceptance test scenarios.
 *
 * Walks `framework/<pack>/skills/<skill>/acceptance-tests/`,
 * `framework/<pack>/agents/<agent>/acceptance-tests/`, and
 * `framework/<pack>/acceptance-tests/` for scenario mod.ts files.
 * Runs each through the benchmark runner with LLM-Judge evaluation, and
 * outputs results as console summary + HTML report.
 *
 * The implementation is split across `scripts/acceptance-tests/lib/acceptance_*.ts`
 * modules so this entry point stays a thin orchestrator:
 *   - acceptance_cli.ts            — argv parsing, help text, lock file
 *   - acceptance_discovery.ts      — scenario discovery + filter/override
 *   - acceptance_cache_precheck.ts — pre-run cache lookup + post-run cache write
 *   - acceptance_runtime.ts        — runtime setup, run-dir, task scheduler
 *   - verdicts.ts, triage.ts       — verdict journal, failures split by cause
 *   - acceptance_report.ts         — summary table, pass-rate block, finalizeRun
 *
 * Usage: deno task acceptance-tests [-f filter] [-m model] [-i ide] [-n runs]
 */
import { join, resolve } from "@std/path";
import { loadConfig } from "./acceptance-tests/lib/llm.ts";
import { closeJudgeSessions } from "./acceptance-tests/lib/judge_transport.ts";
import {
  acquireBenchmarkLock,
  parseAndValidateArgs,
  parseIds,
} from "./acceptance-tests/lib/acceptance_cli.ts";
import {
  discoverScenariosWithFailures,
  importFailureLines,
  selectScenarios,
} from "./acceptance-tests/lib/acceptance_discovery.ts";
import { precheckCache } from "./acceptance-tests/lib/acceptance_cache_precheck.ts";
import {
  buildExecutionContext,
  buildRuntimeSetup,
  createRunDir,
  printRunHeader,
  runTasks,
  updateLatestSymlink,
} from "./acceptance-tests/lib/acceptance_runtime.ts";
import {
  finalizeRun,
  printDetailedErrors,
  printPassRates,
  printSummaryTable,
  printTokenCost,
} from "./acceptance-tests/lib/acceptance_report.ts";
import {
  journalPath,
  readVerdicts,
  RESULTS_FILE,
} from "./acceptance-tests/lib/verdicts.ts";
import {
  causeLines,
  causesFromJournal,
  resolveBase,
} from "./acceptance-tests/lib/triage.ts";

// implements [REF:fr:skill-compose | FR-SKILL-COMPOSE]
// Generated SKILL.md files are gitignored build artefacts. The runner copies
// framework/ verbatim into the sandbox via copyFrameworkToIdeDir, so each
// composite + atom SKILL.md must exist on disk before discovery. Idempotent:
// no-op when sources haven't changed.
async function regenerateCompositeSkills(): Promise<void> {
  const cmd = new Deno.Command("deno", {
    args: ["run", "-A", "scripts/generate-skill-composites.ts", "--write"],
    stdout: "piped",
    stderr: "piped",
  });
  const { code, stderr } = await cmd.output();
  if (code !== 0) {
    throw new Error(
      `generate-skill-composites --write failed (exit ${code}): ` +
        new TextDecoder().decode(stderr),
    );
  }
}

/** The causes the journal already decides; the triage command decides the rest. */
async function printFailureCauses(runDir: string): Promise<void> {
  const base = await resolveBase(Deno.cwd(), "origin/main");
  const lines = causeLines(
    causesFromJournal(
      await readVerdicts(join(runDir, RESULTS_FILE)),
      await readVerdicts(journalPath()),
      base?.sha,
    ),
    `deno task acceptance-triage --run ${runDir}`,
  );
  if (lines.length === 0) return;
  console.log("\n--- FAILURES BY CAUSE ---");
  for (const line of lines) console.log(line);
}

/** Parses CLI args, discovers scenarios, runs benchmarks, and prints summary report. */
async function main() {
  await regenerateCompositeSkills();
  const config = await loadConfig();
  const args = parseAndValidateArgs();
  const setup = buildRuntimeSetup(args, config);

  const { scenarios: allScenarios, importFailures } =
    await discoverScenariosWithFailures();
  // A module that does not import has no id: it is in no selection, no batch
  // and no summary. Name it before anything runs and again at the end, and
  // fail the sweep, so a partial set never reads as a full pass.
  const notLoaded = importFailureLines(importFailures, Deno.cwd());
  const printNotLoaded = () => {
    if (notLoaded.length === 0) return;
    console.error(
      `\n--- ${notLoaded.length} SCENARIO MODULE(S) NOT LOADED — their scenarios did not run ---`,
    );
    for (const line of notLoaded) console.error(`  ${line}`);
  };
  const scenariosToRun = selectScenarios(
    allScenarios,
    setup.filter,
    setup.skillOverride,
    parseIds(args.ids as string | undefined),
  );

  // --list: the ids this invocation would run, for a caller that splits the
  // set into batches. One source of discovery for the runner and its callers.
  if (args.list) {
    for (const s of scenariosToRun) console.log(s.id);
    printNotLoaded();
    Deno.exit(notLoaded.length > 0 ? 1 : 0);
  }
  printNotLoaded();

  const lockName = (args.lock as string) || "benchmarks.lock";
  const lockFile = join(Deno.cwd(), "acceptance-tests", lockName);
  await acquireBenchmarkLock(lockFile);

  printRunHeader(setup, scenariosToRun.length);

  const wantedRunDir = args["run-dir"] as string | undefined;
  const { runDir, tracer } = await createRunDir({
    runDir: wantedRunDir && resolve(wantedRunDir),
  });

  const ideCliVersion = await setup.adapter.cliVersion();
  const cache = await precheckCache(
    scenariosToRun,
    setup.cacheFlags,
    setup.runs,
    setup.adapter.ide,
    setup.agentModel,
    ideCliVersion,
    { agentEffort: setup.agentEffort, judge: setup.judgeConfig },
  );

  const { ctx, tasks } = buildExecutionContext(
    cache,
    setup,
    runDir,
    tracer,
    { journalPath: journalPath(), ideCliVersion },
  );

  await runTasks(tasks, setup.parallel, ctx);

  printDetailedErrors(ctx.results, allScenarios);
  printSummaryTable(ctx.results, ctx.totals.totalCostAll);
  printTokenCost(ctx.results);
  if (setup.runs > 1) {
    printPassRates(ctx.results, scenariosToRun, setup.runs);
  }

  // implements [FR-ACCEPT.JUDGE-APPSERVER](../documents/requirements.md#fr-accept.judge-appserver-judge-and-emulators-run-on-a-prewarmed-codex-app-server-ancfraccept.judge-appserver):
  // the judge's app-server children (and, for a claude judge, its ACP bridges
  // under the claude judge transport) outlive the scenarios that opened them;
  // close them before the report or the process never exits.
  await closeJudgeSessions();

  if (!wantedRunDir) await updateLatestSymlink(runDir);
  await printFailureCauses(runDir);
  printNotLoaded();
  finalizeRun(
    ctx.results,
    scenariosToRun,
    setup.runs,
    runDir,
    cache.cacheCheckMissed,
  );
  if (notLoaded.length > 0) Deno.exit(1);
}

if (import.meta.main) {
  try {
    await main();
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    Deno.exit(1);
  }
}
