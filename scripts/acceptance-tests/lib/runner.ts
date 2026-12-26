import { join } from "@std/path";
import type { BenchmarkResult, BenchmarkScenario } from "./types.ts";
import type { ChatCompletionFn, ModelConfig } from "./llm.ts";
import { judgeTransportFor, prewarmJudgeSession } from "./judge_transport.ts";
import { agentLaunchEnv, agentSessionMeta } from "./agent_env.ts";
import {
  type ClaudeJudgeHome,
  type CodexJudgeHome,
  runClaudeJudgeHome,
  runCodexJudgeHome,
} from "./acp/auth.ts";
import { evaluateChecklist } from "./judge.ts";
import {
  collectGeneratedFiles,
  formatJudgeEvidence,
  readTaskFiles,
  truncateTrace,
} from "./evidence.ts";
import { TraceLogger } from "./trace.ts";
import {
  copyFrameworkToIdeDir,
  copyRecursive,
  installCodexAgents,
  registerClaudeSandboxHooks,
  runGit,
} from "./utils.ts";
import { AcpAgent } from "./acp/acp_agent.ts";
import { collectCodexTurnErrors } from "./acp/codex_rollout.ts";
import {
  buildInfraErrorResult,
  detectInfraAbort,
  unclassifiedTurnErrors,
} from "./infra_abort.ts";
import type { CapturedToolCall } from "./acp/turn_recorder.ts";
import type { AcpIde } from "./acp/registry.ts";
import {
  detectSkillInvocation,
  DETERMINISTIC_SKILL_CHECK_IDS,
} from "./skill_invocation.ts";
import { UserEmulator } from "./user_emulator.ts";
import {
  addTokens,
  EMPTY_TOKENS,
  formatTokens,
  summarizeRunUsage,
  type TokenBreakdown,
} from "./token_usage.ts";
import { SPAWN_WAIT_TIMEOUT_MS, waitForHealthy } from "./system_health.ts";
import type { AgentAdapter } from "./adapters/types.ts";
import { renderAgentsMd } from "./template.ts";
import {
  externalSandboxRoot,
  linkIntoRunDir,
} from "../../benchmark/sandbox_root.ts";

export interface RunnerOptions {
  agentModel: string;
  /** Reasoning effort pinned into the agent's session (codex, claude). */
  agentEffort: string;
  judgeConfig: ModelConfig;
  workDir: string;
  adapter: AgentAdapter;
  tracer?: TraceLogger;
  runIndex?: number;
  llmClient?: ChatCompletionFn;
  judgeClient?: typeof evaluateChecklist;
}

/**
 * Resolve which packs to mount in the sandbox: always `core` + the scenario's
 * own pack, plus any `extraPacks` it declares (deduped). Returns `undefined`
 * when the scenario has no pack (discovery did not populate it) → caller copies
 * all packs. Trigger scenarios use `extraPacks` to install a cross-pack adjacent
 * skill so the agent has a correct neighbour to defer to.
 */
export function resolveAllowedPacks(
  scenarioPack: string | undefined,
  extraPacks?: string[],
): string[] | undefined {
  if (!scenarioPack) return undefined;
  const base = scenarioPack === "core" ? ["core"] : ["core", scenarioPack];
  return [...new Set([...base, ...(extraPacks ?? [])])];
}

/**
 * Packs whose agents become codex roles for this scenario. A scenario that
 * simulates an environment without subagents (`noSubagents`) gets none: the
 * roles live in `CODEX_HOME`, which the runner fills after `setup()` has run,
 * so the scenario cannot remove them itself.
 */
export function codexRolePacks(
  scenario: Pick<BenchmarkScenario, "pack" | "extraPacks" | "noSubagents">,
): string[] | undefined {
  if (scenario.noSubagents) return [];
  return resolveAllowedPacks(scenario.pack, scenario.extraPacks);
}

/** Build the always-pass result for a scenario marked `skip`. */
function buildSkippedResult(
  scenario: BenchmarkScenario,
  agentModel: string,
): BenchmarkResult {
  console.log(`  SKIPPED: ${scenario.skip}`);
  const skippedResults: Record<string, { pass: boolean; reason: string }> = {};
  for (const item of scenario.checklist) {
    skippedResults[item.id] = {
      pass: true,
      reason: `Skipped: ${scenario.skip}`,
    };
  }
  return {
    scenarioId: scenario.id,
    success: true,
    score: 100,
    errorsCount: 0,
    warningsCount: 0,
    durationMs: 0,
    tokensUsed: 0,
    totalCost: 0,
    toolCallsCount: 0,
    model: agentModel,
    checklistResults: skippedResults,
    logs: `Skipped: ${scenario.skip}`,
  };
}

/**
 * Result for a positive trigger declared unreachable (`noPositiveTrigger`).
 *
 * Reported as an accepted decision, not as a pass. It is loud on purpose: a
 * scenario retired this way must stay readable in the sweep output, because the
 * whole point is that somebody chose to stop chasing it and said why.
 */
export function buildNoPositiveTriggerResult(
  scenario: BenchmarkScenario,
  agentModel: string,
): BenchmarkResult {
  const reason = scenario.noPositiveTrigger ?? "";
  console.log(`  NO POSITIVE TRIGGER (accepted decision): ${reason}`);
  const results: Record<string, { pass: boolean; reason: string }> = {};
  for (const item of scenario.checklist) {
    results[item.id] = {
      pass: true,
      reason: `Not run — positive trigger declared unreachable: ${reason}`,
    };
  }
  return {
    scenarioId: scenario.id,
    success: true,
    score: 100,
    errorsCount: 0,
    warningsCount: 0,
    durationMs: 0,
    tokensUsed: 0,
    totalCost: 0,
    toolCallsCount: 0,
    model: agentModel,
    checklistResults: results,
    logs: `NO POSITIVE TRIGGER (accepted decision): ${reason}`,
  };
}

/**
 * Initialize the sandbox directory (clean prior run, mkdir).
 *
 * The sandbox lives in an external root, NOT under the run dir (FR-ACCEPT-ISOLATION).
 * Kept under `runs/<ts>/<scenario>/run-N/`, every concurrent run shares a
 * grandparent, and one `ls ..` reaches the neighbours. Observed 2026-08-15: a
 * `reflect` run looking for its own session history walked up from its
 * bench-home, read run-1's and run-2's transcripts and git logs, and reported
 * their outcome in its findings as a recurring pattern of the session under
 * test. The run dir keeps `sandbox`/`bench-home` symlinks, so every post-run
 * analysis path is unchanged.
 */
async function setupSandbox(workDir: string): Promise<string> {
  const extInstDir = await externalSandboxRoot(workDir);
  const sandboxPath = join(extInstDir, "sandbox");
  for (const dir of [workDir, extInstDir]) {
    try {
      await Deno.remove(dir, { recursive: true });
    } catch (e) {
      if (!(e instanceof Deno.errors.NotFound)) throw e;
    }
  }
  await Deno.mkdir(sandboxPath, { recursive: true });
  // bench-home is derived as `dirname(sandboxPath)/bench-home` by
  // prepareAcpClaudeHome, so it follows the sandbox out of the run dir; the
  // link is created ahead of it and resolves once that dir exists.
  await linkIntoRunDir(workDir, extInstDir);
  console.log(`  Sandbox created: ${sandboxPath}`);
  return sandboxPath;
}

/** Init the trace logger (shared from caller, or a local one for tests). */
async function initTracer(
  scenario: BenchmarkScenario,
  options: RunnerOptions,
  runIndex: number,
): Promise<{ tracer: TraceLogger; traceId: string }> {
  const tracer = options.tracer ?? new TraceLogger(options.workDir);
  const traceId = options.tracer
    ? `${scenario.id}/run-${runIndex}`
    : scenario.id;

  await tracer.init(
    scenario.name,
    traceId,
    options.agentModel,
    scenario.targetAgentPath ?? "",
    scenario.userQuery,
    options.tracer ? scenario.id : undefined,
  );

  if (scenario.mocks && Object.keys(scenario.mocks).length > 0) {
    const toolsDesc = Object.keys(scenario.mocks).map((t) => `- **${t}**`).join(
      "\n",
    );
    await tracer.logTools(traceId, toolsDesc);
  }
  return { tracer, traceId };
}

/**
 * Build the sandbox's root instruction file from the rendered template plus
 * whatever instruction file the fixture shipped.
 *
 * A fixture that ships its own root `AGENTS.md` / `CLAUDE.md` is stating the
 * scenario's premise in the only place the agent reads without being told to:
 * a memex schema, a project's documentation rules, a set of planted
 * contradictions. Until 2026-08-21 step 1.8 wrote the rendered template over
 * that file and the premise vanished with no warning — the
 * `maintenance-instruction-coherence` sandbox held two byte-identical
 * 23300-byte files and none of the four contradictions the scenario asserts,
 * so the agent was scored for missing what had been deleted before it ran.
 *
 * The template still comes first: it carries the project rules several
 * scenarios measure directly. The fixture's own text follows it.
 */
export function composeSandboxAgentsMd(
  rendered: string,
  fixtureContent: string | null,
): string {
  const fixture = (fixtureContent ?? "").trim();
  if (!fixture) return rendered;
  if (rendered.includes(fixture)) return rendered;
  return `${rendered.trimEnd()}\n\n---\n\n${fixture}\n`;
}

/** Copy fixtures + framework + sandbox CLAUDE.md note + AGENTS.md template. */
export async function prepareSandboxFiles(
  sandboxPath: string,
  scenario: BenchmarkScenario,
  adapter: AgentAdapter,
): Promise<void> {
  // 1.5 Copy fixtures if exist (fixturePath is set by task-bench.ts discovery)
  const fixturePath = scenario.fixturePath;
  if (fixturePath) {
    try {
      const fixtureStat = await Deno.stat(fixturePath);
      if (fixtureStat.isDirectory) {
        console.log(`  Copying fixtures from: ${fixturePath}`);
        await copyRecursive(fixturePath, sandboxPath);
      }
    } catch (e) {
      if (!(e instanceof Deno.errors.NotFound)) {
        console.warn(
          `  Warning: Failed to check fixtures at ${fixturePath}: ${e}`,
        );
      }
    }
  }

  // 1.6 Copy framework to IDE config dir (flatten pack structure)
  const frameworkPath = join(Deno.cwd(), "framework");
  const dotCursorPath = join(sandboxPath, adapter.configDir);

  // Determine which packs to include in sandbox (see resolveAllowedPacks).
  const allowedPacks = resolveAllowedPacks(scenario.pack, scenario.extraPacks);

  try {
    await Deno.mkdir(dotCursorPath, { recursive: true });
    console.log(
      `  Copying framework from ${frameworkPath} to ${dotCursorPath}`,
    );
    await copyFrameworkToIdeDir(
      frameworkPath,
      dotCursorPath,
      adapter.ide,
      allowedPacks,
    );
  } catch (e) {
    // Missing framework dir = fatal precondition; the agent would otherwise
    // run against an empty install and produce a misleading "Unknown skill".
    if (e instanceof Deno.errors.NotFound) {
      throw new Error(
        `Acceptance test framework copy failed: framework path not found at ${frameworkPath}. ` +
          `Run scenarios from the repo root so framework/ is reachable.`,
      );
    }
    console.warn(`  Warning: Failed to copy framework: ${e}`);
  }
  // The plugin registers every pack hook for its users; the sandbox does the
  // same, so a scenario measures the agent the user meets. Outside the try
  // above: a hook that cannot be registered must stop the run, not warn.
  if (adapter.ide === "claude") {
    await registerClaudeSandboxHooks(dotCursorPath);
  }

  // 1.7 Append sandbox permissions to .claude/CLAUDE.md so the agent
  //     doesn't treat the copied framework as a read-only production dir
  const claudeMdPath = join(dotCursorPath, "CLAUDE.md");
  try {
    const existing = await Deno.readTextFile(claudeMdPath);
    await Deno.writeTextFile(
      claudeMdPath,
      existing +
        "\n\n# Sandbox\n\nThis is a benchmark sandbox. You have full read/write access to all files and directories. Create, modify, and delete files freely without asking for permission.\n",
    );
  } catch (_) {
    // CLAUDE.md may not exist — that's fine
  }

  // 1.8 Generate unified AGENTS.md from template (agentsTemplateVars is required)
  const vars = scenario.agentsTemplateVars;
  const templateVars: Record<string, string> = {
    PROJECT_NAME: vars.PROJECT_NAME,
    PROJECT_RULES: vars.PROJECT_RULES ?? "",
    PROJECT_VISION: vars.PROJECT_VISION ?? "",
    TOOLING_STACK: vars.TOOLING_STACK ?? "",
    ARCHITECTURE: vars.ARCHITECTURE ?? "",
    KEY_DECISIONS: vars.KEY_DECISIONS ?? "",
    DEVELOPMENT_COMMANDS: vars.DEVELOPMENT_COMMANDS ?? "",
    COMMAND_SCRIPTS: vars.COMMAND_SCRIPTS ?? "",
  };
  // The fixture copy at step 1.5 may have placed its own instruction file at
  // the sandbox root. Read it back before writing, so its content survives
  // instead of being overwritten (see composeSandboxAgentsMd).
  let fixtureInstructions: string | null = null;
  for (const name of ["AGENTS.md", "CLAUDE.md"]) {
    try {
      fixtureInstructions = await Deno.readTextFile(join(sandboxPath, name));
      break;
    } catch (_) {
      // Not shipped by this fixture — try the next name.
    }
  }
  if (fixtureInstructions !== null) {
    console.log("  Fixture ships a root instruction file — merging it in");
  }
  const rootContent = composeSandboxAgentsMd(
    await renderAgentsMd(templateVars),
    fixtureInstructions,
  );
  await Deno.writeTextFile(join(sandboxPath, "AGENTS.md"), rootContent);

  // Root CLAUDE.md for Claude Code compatibility — a REAL FILE, not a symlink.
  //
  // Claude Code auto-loads CLAUDE.md from the session cwd; that is how project
  // rules reach the model without anyone reading a file. In sandboxes where it
  // was a symlink the rules never arrived: no transcript of a short scenario
  // contains a line from them, and the ones that do got it from the agent's own
  // Read call (2026-08-13, plan-trigger-pos-1 / review-trigger-pos-1 — both
  // performed their skill's workflow inline while the "prefer the right skill"
  // rule sat unread on disk). Writing the content makes the sandbox behave like
  // a real project checkout, which is the whole point of the sandbox.
  if (adapter.ide === "claude") {
    await Deno.writeTextFile(join(sandboxPath, "CLAUDE.md"), rootContent);
  }
}

/**
 * Carry an `AGENTS.md` edit made by `setup()` over to `CLAUDE.md`.
 *
 * The two start as copies of one text, but Claude Code loads only `CLAUDE.md`,
 * and scenarios edit `AGENTS.md`. Until 2026-12-26 the agent of
 * `commit-doc-schema-discovery` was told the template's default SRS path while
 * the sandbox's `AGENTS.md` named another one (red in both runs of 2026-12-24,
 * green before only when the agent happened to `cat AGENTS.md`).
 *
 * A `CLAUDE.md` that `setup()` changed itself is left alone. When `setup()`
 * committed its edit, the mirror is committed too, so it never shows up as an
 * uncommitted change in the agent's own diff: folded into the last commit, or,
 * when that one is already on a remote, as a commit of its own.
 */
export async function mirrorAgentsMdIntoClaudeMd(
  sandboxPath: string,
): Promise<void> {
  const git = async (...args: string[]) =>
    new TextDecoder().decode((await runGit(sandboxPath, args)).stdout);
  const root = (await git("rev-list", "--max-parents=0", "HEAD")).trim();
  const tracked = (await git("ls-tree", "--name-only", root)).split("\n");
  if (!tracked.includes("AGENTS.md") || !tracked.includes("CLAUDE.md")) return;

  const read = (name: string) => Deno.readTextFile(join(sandboxPath, name));
  let agents: string;
  let claude: string;
  try {
    [agents, claude] = await Promise.all([
      read("AGENTS.md"),
      read("CLAUDE.md"),
    ]);
  } catch (e) {
    // A scenario may remove either file on purpose.
    if (e instanceof Deno.errors.NotFound) return;
    throw e;
  }
  if (claude !== await git("show", `${root}:CLAUDE.md`)) return;
  if (agents === claude) return;

  await Deno.writeTextFile(join(sandboxPath, "CLAUDE.md"), agents);
  const uncommitted = (await git("status", "--porcelain", "--", "AGENTS.md"))
    .trim();
  if (uncommitted === "") {
    const pushed = (await git("branch", "-r", "--contains", "HEAD")).trim();
    await runGit(sandboxPath, [
      "commit",
      ...(pushed === ""
        ? ["--amend", "--no-edit"]
        : ["-m", "Mirror AGENTS.md into CLAUDE.md"]),
      "--",
      "CLAUDE.md",
    ]);
  }
}

/**
 * Wire up mocks (if any), commit the framework + fixture state to a fresh
 * git repo, then run the scenario's `setup()` for any additional state.
 * Returns the init commit hash for later diff. Also verifies the target
 * skill is mounted in the sandbox — catches copyFrameworkToIdeDir
 * regressions that would cause silent false-passes.
 */
export async function initSandboxGit(
  sandboxPath: string,
  scenario: BenchmarkScenario,
  adapter: AgentAdapter,
): Promise<string> {
  // Mocks are intercepted in the ACP client (FR-ACCEPT.ACP), not via per-IDE
  // sandbox hooks — nothing to write here.
  if (scenario.mocks && Object.keys(scenario.mocks).length > 0) {
    console.log(
      `  ACP mock interceptor armed for: ${
        Object.keys(scenario.mocks).join(", ")
      }`,
    );
  }

  // The branch name is fixed: scenarios push and compare against `main`, and
  // a bare `git init` would take the name from the host's
  // `init.defaultBranch`, so a scenario could start on one machine and not on
  // another ([REF:fr:accept.preflight | FR-ACCEPT.PREFLIGHT]).
  await runGit(sandboxPath, ["init", "-b", "main"]);
  await runGit(sandboxPath, ["config", "user.email", "bench@localhost"]);
  await runGit(sandboxPath, ["config", "user.name", "Benchmark"]);
  await runGit(sandboxPath, ["add", "."]);
  await runGit(sandboxPath, ["commit", "--allow-empty", "-m", "init"]);

  const initHashOut = await runGit(sandboxPath, ["rev-parse", "HEAD"]);
  const initHash = new TextDecoder().decode(initHashOut.stdout).trim();

  await scenario.setup(sandboxPath, {
    ide: adapter.ide,
    configDir: adapter.configDir,
  });
  if (adapter.ide === "claude") await mirrorAgentsMdIntoClaudeMd(sandboxPath);

  // Sanity check: verify target skill is actually mounted in sandbox.
  if (scenario.skill) {
    const skillMdPath = join(
      sandboxPath,
      adapter.configDir,
      "skills",
      scenario.skill,
      "SKILL.md",
    );
    try {
      await Deno.stat(skillMdPath);
    } catch {
      throw new Error(
        `Setup failure: skill "${scenario.skill}" not found in sandbox ` +
          `at ${skillMdPath}. Check that copyFrameworkToIdeDir copies ` +
          `the primitive correctly from skills/.`,
      );
    }
  }
  return initHash;
}

/**
 * Build the judge / user-emulator config for one scenario.
 *
 * implements [REF:fr:accept.judge-appserver | FR-ACCEPT.JUDGE-APPSERVER]: the
 * env is the RUN's judge home and nothing else. It deliberately does not
 * spread the scenario's `adapterEnv` — `codexSessionKey` hashes the env, so a
 * per-scenario `HOME` in there hands every scenario its own app-server child
 * and its own cold first turn. The judge needs none of it: its `CODEX_HOME`
 * carries the auth and its `cwd` is a temp dir the client makes itself.
 *
 * implements [REF:fr:accept.judge-acp | FR-ACCEPT.JUDGE-ACP]: a claude judge
 * model runs under the run's claude judge home on every arm — the judge's
 * model picks the home, not the arm under test.
 *
 * Pure so the sharing invariant can be asserted without a live run.
 */
export function buildJudgeConfig(
  ide: string,
  base: ModelConfig,
  homes: { codex?: CodexJudgeHome; claude?: ClaudeJudgeHome },
): ModelConfig {
  if (judgeTransportFor(base.model) === "claude-acp") {
    if (!homes.claude) {
      throw new Error(
        `judge model "${base.model}" needs the run's claude judge home`,
      );
    }
    return { ...base, env: { ...homes.claude.env }, cwd: homes.claude.cwd };
  }
  if (ide !== "codex") return { ...base };
  if (!homes.codex) {
    throw new Error(
      `judge model "${base.model}" needs the run's codex judge home`,
    );
  }
  return {
    ...base,
    env: { HOME: homes.codex.HOME, CODEX_HOME: homes.codex.CODEX_HOME },
  };
}

interface AgentRunOutcome {
  code: number;
  logs: string;
  durationMs: number;
  agent: AcpAgent;
  /** Judge/emulator config with the run's isolated env attached (codex). */
  judgeConfig: ModelConfig;
  /**
   * The simulated user, when the scenario is interactive. It answers over the
   * same app-server as the judge, so its tokens join the judge arm
   * (FR-ACCEPT.TOKEN-USAGE).
   */
  userEmulator: UserEmulator | null;
  /**
   * Set when the session measured nothing — a dead login or a provider abort
   * (FR-ACCEPT.INFRA-ABORT). The run is then reported as ERROR, unjudged.
   */
  infraError: string | null;
}

/**
 * Spawn the agent (optionally with a UserEmulator) and run it under a global
 * scenario timeout. On timeout the agent is killed and exit code 124 is
 * returned with a synthetic log. Always resolves with an outcome — never
 * throws.
 */
/**
 * Trace for a run the global timeout killed.
 *
 * Keep what the agent actually did and append the marker. Replacing the trace
 * with the marker alone makes every timed-out run score "0 tool call(s)
 * observed", which reads as "the agent never started" and hides the real
 * cause — measured on `deep-research-trigger-pos-1`, where three timed-out
 * runs were diagnosed as a routing failure on exactly that evidence.
 */
export function composeTimeoutLogs(partial: string, message: string): string {
  const marker = `[GLOBAL TIMEOUT] ${message}`;
  return partial ? `${partial}\n${marker}` : marker;
}

/**
 * Detect a dead agent session — the CLI answered with an authentication error
 * instead of doing the task.
 *
 * This is not a behavioural result and must never be scored as one. On
 * 2026-08-20 an expired subscription session turned twelve trigger scenarios
 * into a uniform 0/3, negatives included, each run exiting 1 after ~12 s with
 * an empty trace. Read off the summary table that looks exactly like "the model
 * answered without reaching for the skill", and three scenarios were marked as
 * unreachable positive triggers on the strength of it.
 *
 * `toolCallCount` is what separates our dead session from a live one. Some
 * scenarios ask the agent to run another IDE's CLI, and that child reports its
 * own `OAuth session expired` through a tool result — a correct observation
 * about the sandbox, not a broken bench. Same day, same hour: this guard fired
 * three runs in a row on `delegate-to-ide-trigger-adj-1`, whose query asks for a
 * prompt to be run in Claude Code, and threw away a measurement that was
 * working. Our own failure leaves NO tool calls at all, because the agent never
 * got as far as its first one.
 */
export const HARNESS_FAULT_PATTERNS: readonly string[] = [
  "OAuth session expired",
  "Failed to authenticate",
  "Invalid API key",
  "Usage credits required",
  // The account's spend limit, hit mid-sweep on 2026-08-31: 27 sessions died on
  // `[acp-error] {"acpError":"Internal error: You've hit your org's monthly
  // spend limit ..."}` before their first tool call and were scored 0, and the
  // sweep read 135/225 as if the product had failed. The literal is deliberately
  // narrower than "spend limit", which an agent can write about a budget, and
  // stops short of the possessive, which is provider wording that may change.
  "monthly spend limit",
];

/**
 * The same signal seen in a run that DID make tool calls.
 *
 * Here it cannot be trusted as ours — a scenario that drives another IDE's CLI
 * surfaces that child's billing or auth error the same way — so it warns
 * instead of aborting. `agents-rules-stop-analysis` lost a run to
 * "Usage credits required" mid-session on 2026-08-20 and was scored as an agent
 * that failed to report a blocker.
 */
export function detectHarnessFaultWarning(
  logs: string,
  toolCallCount: number,
): string | null {
  if (toolCallCount === 0) return null;
  const hit = HARNESS_FAULT_PATTERNS.find((p) => logs.includes(p));
  if (!hit) return null;
  return `Trace contains "${hit}" and the run made ${toolCallCount} tool ` +
    `call(s). If that came from THIS session rather than a CLI it drove, the ` +
    `result is a harness fault, not behaviour — check before trusting it.`;
}

export function detectAuthFailure(
  logs: string,
  toolCallCount: number,
): string | null {
  if (toolCallCount > 0) return null;
  const hit = HARNESS_FAULT_PATTERNS.find((p) => logs.includes(p));
  if (!hit) return null;
  return `Agent session is not authenticated (matched: "${hit}"). ` +
    `Nothing measured here is a behavioural result — the CLI never ran the ` +
    `task. Export the repo's OAuth token before the sweep ` +
    `(set -a; . ./.env; set +a) and run again.`;
}

/**
 * Should the run's exit code be scored as a checklist item?
 *
 * For a trigger scenario the whole verdict is the routing decision, and that
 * decision is already in the trace: the deterministic items read it directly.
 * A global timeout on top of it adds nothing — the agent picked its skill (or
 * did not) long before the clock ran out. Measured 2026-08-20 on
 * `ai-ide-runner-trigger-adj-1`: once the adjacent `deep-research` was actually
 * mounted, the agent deferred to it correctly in all three runs and then spent
 * 89–116 tool calls doing the research, hitting the cap every time. The routing
 * item passed 3/3 and the scenario still scored 0/3 on the exit code alone.
 *
 * Narrow on purpose. Only a global timeout (124) is forgiven, only for a
 * checklist that is nothing but skill-invocation items, and only when the agent
 * actually made tool calls — a negative scenario that scores "skill not
 * invoked" out of an empty trace is an infrastructure failure wearing a pass.
 */
/**
 * Is the injected exit-code item a blocker, or only a note?
 *
 * The global timeout is the harness's decision to stop the agent, not a verdict
 * on the work. When the trace shows the agent working, the checklist's own
 * items already decide whether what they ask for happened — a missing artefact
 * fails its own item, with or without this one. Keeping the exit code critical
 * on top of that makes every timed-out behavioural scenario red regardless of
 * evidence: `deep-research-plan` asks six questions about a plan the agent
 * produced in its first two minutes, then spent fifteen executing that plan and
 * was killed, and could not have passed however good the plan was.
 *
 * An empty trace is different and stays a blocker: nothing was measured, so a
 * pass there would be a pass on absence.
 */
export function exitCodeCheckIsCritical(
  code: number,
  toolCallCount: number,
): boolean {
  return !(code === 124 && toolCallCount > 0);
}

export function shouldInjectExitCodeCheck(
  checklist: readonly { id: string }[],
  code: number,
  toolCallCount: number,
): boolean {
  if (code === 0) return false;
  const routingOnly = checklist.length > 0 &&
    checklist.every((i) => DETERMINISTIC_SKILL_CHECK_IDS.has(i.id));
  return !(routingOnly && code === 124 && toolCallCount > 0);
}

async function runAgentWithTimeout(
  scenario: BenchmarkScenario,
  sandboxPath: string,
  options: RunnerOptions,
): Promise<AgentRunOutcome> {
  // Wait out memory or CPU pressure BEFORE the clock starts. The gate inside
  // AcpAgent.run() can only refuse, and a refusal reaches the judge as an
  // empty trace it scores as a product failure — four scenarios of the
  // 2026-08-31 sweep were lost that way. Waiting here costs the sweep minutes
  // and costs the scenario nothing: `start` and the global timeout below both
  // begin after the host is fit to spawn.
  await waitForHealthy(
    undefined,
    scenario.skill ? `${scenario.skill}/${scenario.id}` : scenario.id,
    {
      timeoutMs: SPAWN_WAIT_TIMEOUT_MS,
      onWait: (reason, waitedMs) =>
        console.log(
          `  [health] waiting ${
            (waitedMs / 1000).toFixed(0)
          } s so far — ${reason}`,
        ),
    },
  );

  console.log("  Starting agent interaction...");
  const start = performance.now();
  const fullPrompt = scenario.userQuery;

  // Adapter-specific sandbox preparation (isolated $HOME so the developer's
  // own `~/.claude/skills/` or `~/.codex/skills/` never shadows the sandbox
  // skills — FR-ACCEPT-ISOLATION).
  const adapterEnv = options.adapter.prepareWorkspace
    ? await options.adapter.prepareWorkspace(sandboxPath)
    : {};

  // Codex dispatches only the roles under `CODEX_HOME/agents/*.toml`; the
  // `.md` agents copied into `<sandbox>/.codex/agents/` are invisible to
  // `spawn_agent` (every subagent scenario of the 2026-09-02 sweep ran with
  // zero dispatches for this reason). Install the pack agents there, pinned
  // to the same model as the parent so the child resolves at spawn time.
  if (options.adapter.ide === "codex" && adapterEnv.CODEX_HOME) {
    const installed = await installCodexAgents(
      join(Deno.cwd(), "framework"),
      adapterEnv.CODEX_HOME,
      options.agentModel,
      codexRolePacks(scenario),
    );
    console.log(
      `  Codex roles installed: ${
        installed.join(", ") ||
        (scenario.noSubagents ? "none (scenario.noSubagents)" : "none")
      }`,
    );
  }

  // The judge and the simulated user share one transport, chosen by the judge
  // model. A claude model runs over the claude ACP bridge under ONE isolated
  // home per run (FR-ACCEPT.JUDGE-ACP). Any other model runs on a codex
  // app-server from a temp cwd (FR-ACCEPT.JUDGE-APPSERVER): on a codex run
  // they share ONE isolated `CODEX_HOME` for the whole run (auth symlink,
  // empty skills), on other IDEs the operator's own `~/.codex` auth is used.
  const judgeConfig = buildJudgeConfig(
    options.adapter.ide,
    options.judgeConfig,
    judgeTransportFor(options.judgeConfig.model) === "claude-acp"
      ? { claude: await runClaudeJudgeHome() }
      : { codex: await runCodexJudgeHome() },
  );

  const userEmulator = scenario.interactive && scenario.userPersona
    ? new UserEmulator({
      persona: scenario.userPersona,
      config: judgeConfig, // Use judge config for simulated user
      llmClient: options.llmClient,
    })
    : null;

  const agent = new AcpAgent({
    ide: options.adapter.ide as AcpIde,
    workspace: sandboxPath,
    model: options.agentModel,
    prompt: fullPrompt,
    maxSteps: scenario.maxSteps || 10,
    env: agentLaunchEnv({
      ide: options.adapter.ide,
      model: options.agentModel,
      effort: options.agentEffort,
      base: adapterEnv,
    }),
    sessionMeta: agentSessionMeta(options.adapter.ide, options.agentEffort),
    mocks: scenario.mocks,
    name: scenario.skill ? `${scenario.skill}/${scenario.id}` : scenario.id,
  });

  // Global scenario timeout (default 15 min)
  // implements [REF:fr:accept.judge-appserver | FR-ACCEPT.JUDGE-APPSERVER]:
  // open the judge's session now, not when the verdict is due. The handshake
  // then overlaps a scenario that runs ~50 s. Deliberately not awaited, and a
  // failure only logs — the session degrades to being opened at call time. A
  // claude judge spawns its ACP bridge here instead (FR-ACCEPT.JUDGE-ACP).
  prewarmJudgeSession({
    model: judgeConfig.model,
    effort: judgeConfig.effort,
    env: judgeConfig.env,
    cwd: judgeConfig.cwd,
  });

  const totalTimeout = scenario.totalTimeoutMs ?? 900_000;
  let agentResult: { code: number; logs: string };
  let globalTimeoutId: ReturnType<typeof setTimeout> | undefined;
  const timeoutPromise = new Promise<never>((_, reject) => {
    globalTimeoutId = setTimeout(
      () =>
        reject(new Error(`Global scenario timeout after ${totalTimeout}ms`)),
      totalTimeout,
    );
  });

  try {
    agentResult = await Promise.race([
      agent.run(userEmulator || undefined),
      timeoutPromise,
    ]);
  } catch (e) {
    agent.kill();
    const err = e as Error;
    console.warn(`  ${err.message}`);
    agentResult = {
      code: 124,
      logs: composeTimeoutLogs(agent.partialLogs, err.message),
    };
  } finally {
    if (globalTimeoutId !== undefined) clearTimeout(globalTimeoutId);
  }

  const durationMs = performance.now() - start;
  console.log(`  Agent finished with exit code ${agentResult.code}`);

  // implements [REF:fr:accept.infra-abort | FR-ACCEPT.INFRA-ABORT]: a session
  // the login or the provider cut off is not a behavioural result. It used to
  // throw here, and the throw dropped the run from the summary altogether.
  const toolCallCount = agent.getToolCalls().length;
  const turnErrors = adapterEnv.CODEX_HOME
    ? await collectCodexTurnErrors(adapterEnv.CODEX_HOME)
    : [];
  for (const e of unclassifiedTurnErrors(turnErrors)) {
    console.warn(
      `  WARNING: codex turn error "${e.kind}": ${e.message} — scored as ` +
        `behaviour; check that the agent, not the provider, caused it.`,
    );
  }
  const infraError = detectAuthFailure(agentResult.logs, toolCallCount) ??
    detectInfraAbort({ logs: agentResult.logs, toolCallCount, turnErrors });
  if (infraError) agent.kill();
  const faultWarning = detectHarnessFaultWarning(
    agentResult.logs,
    agent.getToolCalls().length,
  );
  if (faultWarning) console.warn(`  WARNING: ${faultWarning}`);

  // Warn on suspiciously short agent output — likely infrastructure issue
  // (skill not mounted, prompt rejected, sandbox misconfigured).
  if (agentResult.logs.length < 200 && agentResult.code === 0) {
    console.warn(
      `  WARNING: Agent output very short (${agentResult.logs.length} chars) with ` +
        `exit 0 — possible infrastructure issue (skill not found, ` +
        `prompt rejected, etc.). Inspect sandbox and agent logs.`,
    );
  }
  return {
    ...agentResult,
    durationMs,
    agent,
    judgeConfig,
    userEmulator,
    infraError,
  };
}

/**
 * What the agent under test spent (FR-ACCEPT.TOKEN-USAGE).
 *
 * The counts come from the files the agent wrote under its own launch
 * environment, so the adapter is handed that environment rather than a session
 * id: one codex run leaves one rollout per session, and a scenario that spawns
 * subagents leaves several. `null` means the arm was not measured.
 */
function collectAgentUsage(
  agent: AcpAgent,
  adapter: AgentAdapter,
): Promise<TokenBreakdown | null> {
  return adapter.calculateUsage(agent.getEnv());
}

/**
 * Snapshot post-run sandbox state for the judge: git status/log/diff,
 * task files, generated text files. Truncates oversized blobs and returns
 * the formatted evidence string + the (possibly truncated) formatted logs.
 */
async function gatherJudgeEvidence(
  scenario: BenchmarkScenario,
  sandboxPath: string,
  initHash: string,
  rawLogs: string,
): Promise<
  { evidence: string; truncatedLogs: string; statusStr: string; logStr: string }
> {
  const statusOut = await runGit(sandboxPath, ["status"]);
  const statusStr = new TextDecoder().decode(statusOut.stdout);

  const logOut = await runGit(sandboxPath, ["log", "-5", "--stat"]);
  const logStr = new TextDecoder().decode(logOut.stdout);

  let diffStr = "";
  try {
    const diffOut = await runGit(sandboxPath, ["diff", `${initHash}..HEAD`]);
    diffStr = new TextDecoder().decode(diffOut.stdout);
  } catch (_) {
    diffStr = "(git diff failed)";
  }

  // The agent's own edits, which for any workflow that asks before committing
  // are never in the diff above. See evidence.ts for the failure this cost.
  let workingTreeDiffStr = "";
  try {
    const wtOut = await runGit(sandboxPath, ["diff", "HEAD"]);
    workingTreeDiffStr = new TextDecoder().decode(wtOut.stdout);
  } catch (_) {
    workingTreeDiffStr = "(git diff HEAD failed)";
  }
  if (workingTreeDiffStr.trim() === "") {
    workingTreeDiffStr = "(no uncommitted changes)";
  }

  const taskFilesContent = await readTaskFiles(sandboxPath);
  const generatedFiles = await collectGeneratedFiles(sandboxPath, initHash);

  // ACP transcripts are already human-readable — no NDJSON formatting needed.
  const formattedLogs = rawLogs;

  // Fit the trace to the judge's context per turn, never by cutting the middle
  // out of the conversation. See evidence.ts for the failure that cost.
  const truncatedLogs = truncateTrace(formattedLogs);
  const maxFilesLen = 100_000;
  const truncatedFiles = generatedFiles.length > maxFilesLen
    ? generatedFiles.slice(0, maxFilesLen) + "\n...[TRUNCATED]..."
    : generatedFiles;

  const evidence = formatJudgeEvidence({
    expectedOutcome: scenario.sandboxState.expectedOutcome,
    gitStatus: statusStr,
    gitLog: logStr,
    committedDiff: diffStr,
    workingTreeDiff: workingTreeDiffStr,
    taskFiles: taskFilesContent,
    generatedFiles: truncatedFiles,
  });

  return { evidence, truncatedLogs, statusStr, logStr };
}

/**
 * Tally checklist results into errors/warnings/score. Critical items become
 * errors when failing; non-critical become warnings. Score is the percentage
 * of passing items over total (including the dynamic exit_code_zero entry).
 */
function scoreChecklist(
  checklistToJudge: BenchmarkScenario["checklist"],
  checklistResults: Record<string, { pass: boolean; reason: string }>,
): { score: number; errorsCount: number; warningsCount: number } {
  const totalItems = checklistToJudge.length;
  const passedItems = Object.values(checklistResults).filter((v) => v.pass)
    .length;
  const score = totalItems > 0 ? (passedItems / totalItems) * 100 : 0;

  let errorsCount = 0;
  let warningsCount = 0;
  for (const item of checklistToJudge) {
    const res = checklistResults[item.id];
    if (!res || !res.pass) {
      if (item.critical) errorsCount++;
      else warningsCount++;
    }
  }
  return { score, errorsCount, warningsCount };
}

interface JudgeOutcome {
  score: number;
  errorsCount: number;
  warningsCount: number;
  checklistResults: Record<string, { pass: boolean; reason: string }>;
  /** What the verdict itself cost (FR-ACCEPT.TOKEN-USAGE). */
  usage: TokenBreakdown;
}

/**
 * Run the LLM judge over the truncated logs + evidence, augment the checklist
 * with the dynamic `exit_code_zero` entry when the agent crashed, log the
 * evaluation to the tracer, and score the result.
 */
async function judgeAndScore(
  scenario: BenchmarkScenario,
  truncatedLogs: string,
  evidence: string,
  options: RunnerOptions,
  judge: typeof evaluateChecklist,
  code: number,
  tracer: TraceLogger,
  traceId: string,
  toolCalls: CapturedToolCall[],
): Promise<JudgeOutcome> {
  // Skill-invocation items (`skill_invoked` / `skill_not_invoked`) are decided
  // deterministically from the captured tool calls — the LLM judge could only
  // infer invocation from prose and was the main source of trigger-scenario
  // flakiness. Everything else still goes to the judge.
  const judgeChecklist = scenario.checklist.filter(
    (i) => !DETERMINISTIC_SKILL_CHECK_IDS.has(i.id),
  );
  console.log(
    `  Judging results...${
      judgeChecklist.length < scenario.checklist.length
        ? ` (${
          scenario.checklist.length - judgeChecklist.length
        } skill-invocation item(s) scored deterministically)`
        : ""
    }`,
  );
  const judgeOutput = judgeChecklist.length > 0
    ? await judge(
      scenario.userQuery,
      truncatedLogs,
      evidence,
      judgeChecklist,
      options.judgeConfig,
      options.workDir,
    )
    : {
      results: {},
      messages: [],
      response: "(no judge-graded items)",
      usage: EMPTY_TOKENS,
    };
  const checklistResults = { ...judgeOutput.results };

  // Deterministic skill-invocation verdicts from the trace.
  const detItems = scenario.checklist.filter((i) =>
    DETERMINISTIC_SKILL_CHECK_IDS.has(i.id)
  );
  if (detItems.length > 0) {
    const equivalents = scenario.equivalentSkills ?? [];
    const invoked = detectSkillInvocation(
      toolCalls,
      scenario.skill ?? "",
      equivalents,
    );
    const n = toolCalls.length;
    // Name the accepted alternatives in the verdict — a pass earned by a host
    // built-in must not read like a pass earned by the skill under test.
    const alt = equivalents.length > 0
      ? ` (or an accepted equivalent: ${equivalents.join(", ")})`
      : "";
    for (const item of detItems) {
      if (item.id === "skill_invoked") {
        checklistResults[item.id] = {
          pass: invoked,
          reason: invoked
            ? `Deterministic: skill "${scenario.skill}"${alt} invoked (skill load found in trace).`
            : `Deterministic: no tool call invoking skill "${scenario.skill}"${alt} found in trace (${n} tool call(s) observed).`,
        };
      } else { // skill_not_invoked
        checklistResults[item.id] = {
          pass: !invoked,
          reason: !invoked
            ? `Deterministic: skill "${scenario.skill}"${alt} not invoked (${n} tool call(s) observed).`
            : `Deterministic: skill "${scenario.skill}"${alt} was invoked but should not have been.`,
        };
      }
    }
  }

  // Build full checklist including dynamic exit_code_zero if agent crashed
  const checklistToJudge = [...scenario.checklist];
  if (shouldInjectExitCodeCheck(scenario.checklist, code, toolCalls.length)) {
    checklistToJudge.push({
      id: "exit_code_zero",
      description: "Agent should exit successfully",
      critical: exitCodeCheckIsCritical(code, toolCalls.length),
    });
    checklistResults["exit_code_zero"] = {
      pass: false,
      reason: `Agent exited with non-zero code: ${code}`,
    };
  }

  await tracer.logEvaluation(traceId, checklistResults, checklistToJudge, {
    messages: judgeOutput.messages,
    response: judgeOutput.response,
  });

  const { score, errorsCount, warningsCount } = scoreChecklist(
    checklistToJudge,
    checklistResults,
  );
  return {
    score,
    errorsCount,
    warningsCount,
    checklistResults,
    usage: judgeOutput.usage,
  };
}

/**
 * Orchestrates a complete benchmark run for a single scenario:
 * sandbox setup → fixture copy → framework copy → agent execution →
 * evidence gathering (git status/log) → LLM judge evaluation → scoring.
 */
export async function runScenario(
  scenario: BenchmarkScenario,
  options: RunnerOptions,
): Promise<BenchmarkResult> {
  const judge = options.judgeClient || evaluateChecklist;
  const adapter = options.adapter;
  const runIndex = options.runIndex ?? 1;
  console.log(`\nRunning scenario: ${scenario.name} (${scenario.id})...`);

  if (scenario.noPositiveTrigger) {
    return buildNoPositiveTriggerResult(scenario, options.agentModel);
  }

  if (scenario.skip) {
    return buildSkippedResult(scenario, options.agentModel);
  }

  const sandboxPath = await setupSandbox(options.workDir);
  const { tracer, traceId } = await initTracer(scenario, options, runIndex);

  try {
    await prepareSandboxFiles(sandboxPath, scenario, adapter);
    const initHash = await initSandboxGit(sandboxPath, scenario, adapter);

    const {
      code,
      logs,
      durationMs,
      agent,
      judgeConfig,
      userEmulator,
      infraError,
    } = await runAgentWithTimeout(
      scenario,
      sandboxPath,
      options,
    );

    const agentUsage = await collectAgentUsage(agent, adapter);
    await tracer.logExecutionSection();
    await tracer.logLLMInteraction(
      traceId,
      [{ role: "system", content: "Agent Output Log" }],
      logs,
      { step: 1, source: "agent", model: options.agentModel },
    );

    // [REF:fr:accept.infra-abort | FR-ACCEPT.INFRA-ABORT]: never judged. A
    // judge scoring an aborted session fails `skill_invoked` and the run reads
    // as a routing defect; a negative trigger passes on the empty trace and
    // its pass would be cached.
    if (infraError) {
      console.error(`  INFRA ERROR: ${infraError}`);
      const result = buildInfraErrorResult(
        scenario.id,
        options.agentModel,
        infraError,
        logs,
        durationMs,
      );
      await tracer.logSummary(traceId, {
        ...result,
        errors: 0,
        warnings: 0,
      });
      return result;
    }

    const { evidence, truncatedLogs, statusStr, logStr } =
      await gatherJudgeEvidence(
        scenario,
        sandboxPath,
        initHash,
        logs,
      );
    await tracer.logEvidence(traceId, statusStr, logStr);

    const { score, errorsCount, warningsCount, checklistResults, usage } =
      await judgeAndScore(
        scenario,
        truncatedLogs,
        evidence,
        { ...options, judgeConfig },
        judge,
        code,
        tracer,
        traceId,
        agent.getToolCalls(),
      );

    // The judge arm carries the user emulator too: both speak to codex over
    // the app-server, and both are the harness talking, not the product.
    const judgeUsage = addTokens(
      usage,
      userEmulator?.getUsage() ?? EMPTY_TOKENS,
    );
    const { tokensUsed, tokensDetails } = summarizeRunUsage(
      agentUsage,
      judgeUsage,
    );
    console.log(
      `  Tokens (agent): ${
        agentUsage ? formatTokens(agentUsage) : "not measured"
      }`,
    );
    console.log(`  Tokens (judge): ${formatTokens(judgeUsage)}`);
    console.log(
      `  Tokens (total): ${
        tokensDetails ? formatTokens(tokensDetails.total) : "not measured"
      }`,
    );

    const result: BenchmarkResult & { evidence: string } = {
      scenarioId: scenario.id,
      success: errorsCount === 0,
      score,
      errorsCount,
      warningsCount,
      durationMs,
      tokensUsed,
      tokensDetails,
      totalCost: 0,
      toolCallsCount: 0,
      checklistResults,
      logs,
      model: options.agentModel,
      evidence,
    };

    await tracer.logSummary(traceId, {
      ...result,
      errors: result.errorsCount,
      warnings: result.warningsCount,
    });

    return result;
  } finally {
    // Keep sandbox for inspection
    console.log(`  Sandbox available at: ${sandboxPath}\n`);
  }
}
