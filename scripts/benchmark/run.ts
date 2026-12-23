/**
 * Same-harness A/B agent driver for the SWE-bench benchmark (FR-BENCH-SWE).
 *
 * Both arms run the SAME harness — one IDE over the ACP transport, Claude Code
 * by default and codex on request (FR-BENCH-SWE.IDE) — so the only difference
 * within a campaign is flowai:
 *   - baseline: nothing installed, neutral "fix the bug" prompt.
 *   - flowai:   local `core` pack + process-rules AGENTS.md installed, prompt
 *               steering plan → implement → review.
 * This isolates flowai's contribution (unlike comparing against a published
 * different-scaffold submission).
 *
 * For each (instance, arm):
 *   1. prepare a clean checkout at base_commit;
 *   2. flowai arm: install the local `core` pack + AGENTS.md;
 *   3. drive the IDE agent autonomously on the issue;
 *   4. capture the working-tree diff → swebench prediction.
 *
 * Produces `<out>/<arm>.jsonl` for `verify`/`report`. No commit/push — swebench
 * grades the patch directly.
 *
 * Human emulation (recorded in every report): EVERY turn after the first is
 * authored by an LLM playing the human (`human_emulator.ts`), in both arms. It
 * reads ONLY the issue and what the agent just said — never gold patches or
 * FAIL_TO_PASS. In the flowai arm it authorizes a variant, sends a bad plan back
 * to the planner, answers questions, hands over the review task, or ends the
 * session; in the bare arm it answers or ends with DONE. It never assesses the
 * work: it cannot see the diff, and judging is swebench's job.
 *
 * The cost is a stochastic turn in both arms. It still under-approximates a real
 * human, who carries context the issue text lacks.
 */

import { join, resolve } from "@std/path";
import { ensureDir } from "@std/fs";
import { AcpAgent } from "@acceptance-tests/acp/acp_agent.ts";
import { claudeAgentEnv, codexAgentEnv } from "@acceptance-tests/agent_env.ts";
import {
  closeClaudeBridge,
  judgeTransportFor,
} from "@acceptance-tests/judge_transport.ts";
import {
  SPAWN_WAIT_TIMEOUT_MS,
  waitForHealthy,
} from "@acceptance-tests/system_health.ts";
import type { AcpIde } from "@acceptance-tests/acp/registry.ts";
import { createAdapter } from "@acceptance-tests/adapters/mod.ts";
import { copyFrameworkToIdeDir } from "@acceptance-tests/utils.ts";
import { prepareBenchCodexHome } from "@acceptance-tests/acp/auth.ts";
import type { InstanceData } from "./dataset.ts";
import {
  type CacheTtl,
  claudeSessionEnv,
  claudeSessionMeta,
  resolveCacheTtl,
} from "./claude_session.ts";
import { sessionEffortMismatch } from "./effort_check.ts";
import { prepareSandbox } from "./prepare_sandbox.ts";
import { agentPythonEnv, installProjectDeps, VENV_DIR } from "./install_env.ts";
import { externalSandboxRoot, linkIntoRunDir } from "./sandbox_root.ts";
import { installAgentsMd, installDocStubs } from "./agents_md.ts";
import {
  preserveClaudeTranscripts,
  type SessionStore,
} from "./session_store.ts";
import { captureDiff, type Prediction, toPrediction } from "./predictions.ts";
import {
  baselineTask,
  type CommandPrefix,
  commandPrefixFor,
  planTurn,
} from "./operator.ts";
import {
  AnswerEmulatorOperator,
  FlowaiOperator,
  makeCliAnswerEmulator,
  makeCliOperatorEmulator,
} from "./human_emulator.ts";
import { collectSessionMetrics, fmtCost } from "./metrics.ts";
import { collectWebAudit } from "./webaudit.ts";
import { collectPeekAudit } from "./peek_audit.ts";

/** AcpAgent user-emulator contract — both arm operators satisfy it. */
type Operator = {
  getResponse: (
    messages: Array<{ role: string; content: string }>,
  ) => Promise<string | null>;
};

export type Arm = "baseline" | "flowai";

const CORE_PACKS = ["core"];

export interface RunOptions {
  arm: Arm;
  instanceIds: string[];
  model: string;
  /**
   * IDE under test (FR-BENCH-SWE.IDE). Defaults to `claude`, the acceptance
   * tests' default arm since 2026-10-17; `codex` stays selectable. Both arms of
   * one campaign MUST use the same IDE — it is a harness variable, not the
   * thing being measured (flowai is).
   */
  ide?: AcpIde;
  /**
   * Model for the gate/answer human emulator — one referee for both arms keeps
   * campaigns comparable. Pinned separately from `model` (the AGENT's) and run
   * at a fixed effort; see `humanEmulatorConfig` for the defaults and why.
   */
  humanEmulatorModel?: string;
  outDir: string;
  /** Per-agent-session timeout (ms). SWE-bench fixes need long autonomous runs. */
  stepTimeoutMs: number;
  // (see SESSION_BUDGET_MS below for the default and why it is 40 minutes)
  /** Repo root (framework/ + template resolved relative to this). */
  repoRoot: string;
  /**
   * Reasoning effort PINNED for the AGENT. MUST be identical in both arms — the
   * same-harness A/B differs only by flowai, never by effort. The human
   * emulator no longer follows it (`humanEmulatorConfig` fixes the referee at
   * medium), so a campaign can change the subject's operating point without
   * also moving the judge. Defaults to `medium`, the live campaigns' point.
   */
  effort?: string;
  /** Prompt-cache lifetime of a claude agent; default per arm. */
  cacheTtl?: CacheTtl;
}

/**
 * implements [FR-BENCH-SWE.SYMMETRY](../../documents/requirements.md#fr-bench-swe.symmetry-one-human-emulator-for-both-arms-equal-human-availability-ancfrbench-swe-symmetry):
 * Claude Code inherits the operator's shell env (Deno.Command does not clear
 * it), so a stray `CLAUDE_CODE_DISABLE_ADAPTIVE_THINKING` from the shell that
 * launched the benchmark would switch reasoning off behind the effort level —
 * and the two arms, run at different times, could then differ by that alone.
 * The level itself travels in the session options (`claudeSessionMeta`).
 */
export function effortEnv(): Record<string, string> {
  return { CLAUDE_CODE_DISABLE_ADAPTIVE_THINKING: "0" };
}

/**
 * implements [FR-BENCH-SWE.ISOLATION]: the environment for the human emulator's
 * transport child — the claude ACP bridge or the codex app-server, chosen by
 * the emulator's model (`judgeTransportFor`).
 *
 * The emulator SHARES the agent's session store (user decision 2026-08-09 —
 * checked afterwards by `peek_audit.ts` rather than split apart), but it does
 * not share the agent's ENVIRONMENT. Written as a whitelist on purpose:
 * spreading the agent env would pass down the agent's model and effort
 * (`CODEX_CONFIG`, `MAX_THINKING_TOKENS` — the referee must
 * NOT inherit them, see `humanEmulatorConfig`) and the sandbox venv `PATH`, and
 * any key added there later would reach the referee silently. A claude
 * emulator needs `HOME`: the bench-home carries the Keychain links its auth
 * resolves through, and its transcript lands in the run's store. It also runs
 * without a prompt cache, because every call is a new prompt and a written
 * cache is never read back (FR-BENCH-SWE.SPEND), and with the shell's effort
 * variable emptied, because that one would outrank the referee's pinned level. A codex
 * emulator needs `CODEX_HOME` for auth and its session store too, and fails
 * fast without one rather than falling back to the developer's.
 */
export function emulatorEnvFor(
  model: string,
  home: { HOME: string; CODEX_HOME?: string },
): Record<string, string> {
  if (judgeTransportFor(model) === "claude-acp") {
    return {
      HOME: home.HOME,
      DISABLE_PROMPT_CACHING: "1",
      CLAUDE_CODE_EFFORT_LEVEL: "",
    };
  }
  if (!home.CODEX_HOME) {
    throw new Error(
      `human emulator "${model}" runs on codex but the run has no CODEX_HOME`,
    );
  }
  return { HOME: home.HOME, CODEX_HOME: home.CODEX_HOME };
}

/**
 * implements [FR-BENCH-SWE.SYMMETRY](../../documents/requirements.md#fr-bench-swe.symmetry-one-human-emulator-for-both-arms-equal-human-availability-ancfrbench-swe-symmetry):
 * The agent's operating point, per subject IDE. `effortEnv` goes to every IDE
 * (it neutralises an inherited shell value either way). Claude adds the
 * thinking budget the acceptance runner pins for the same effort
 * (`claudeAgentEnv`) and the trimmed context with its cache lifetime
 * (`claudeSessionEnv`); its model reaches the bridge as `ANTHROPIC_MODEL`
 * through `AcpAgent`. Codex keeps exactly the env its recorded cells ran
 * under, so those cells stay reproducible.
 */
export function benchAgentEnv(
  ide: AcpIde,
  effort: string,
  model: string,
  cacheTtl?: CacheTtl,
): Record<string, string> {
  return {
    ...effortEnv(),
    ...(ide === "codex" ? codexAgentEnv(effort, model) : {}),
    ...(ide === "claude" ? claudeAgentEnv(effort) : {}),
    ...(cacheTtl ? claudeSessionEnv(cacheTtl) : {}),
  };
}

/**
 * Deterministic effort + model env for a Codex bench session — the same pin the
 * acceptance runner applies, so the two harnesses cannot drift apart.
 */
export { codexAgentEnv };

/**
 * implements [FR-BENCH-SWE.SYMMETRY](../../documents/requirements.md#fr-bench-swe.symmetry-one-human-emulator-for-both-arms-equal-human-availability-ancfrbench-swe-symmetry):
 * Operating point of the human emulator — ONE referee for both arms.
 *
 * Its effort is PINNED at `medium` (user decision 2026-08-09) and deliberately
 * does NOT track the agent's: the subject may run at medium in one campaign and
 * high in another (the ceiling does), and a referee that moves with the subject
 * would make those campaigns incomparable through the judge rather than through
 * flowai. The agent's own effort keeps flowing through `effortEnv` /
 * `codexAgentEnv` untouched.
 *
 * Model defaults to `claude-sonnet-5-5`, the model of the acceptance judge and
 * user emulator since 2026-10-17 (it was `gpt-5.6-sol` from 2026-08-09).
 * Consequence, recorded not hidden — the emulator identity is part of the cell
 * key, so cells measured under one referee are not comparable with cells
 * measured under another.
 */
export function humanEmulatorConfig(
  opts: { humanEmulatorModel?: string; effort?: string },
): { model: string; effort: string } {
  return {
    model: opts.humanEmulatorModel ?? DEFAULT_HUMAN_EMULATOR_MODEL,
    effort: "medium",
  };
}

/**
 * implements [FR-BENCH-SWE.ISOLATION]: the session stores one run writes into.
 * The agent writes into its IDE's store; the human emulator writes into the
 * store of its TRANSPORT, which follows the emulator's model rather than the
 * subject IDE — so a codex subject judged by a claude referee leaves two
 * stores of two formats. Every harvest reads all of them: the emulator's
 * tokens are part of the arm's overhead (FR-BENCH-SWE.COST) and its commands
 * are as auditable as the agent's.
 */
export function sessionStoresFor(opts: {
  ide: AcpIde;
  emulatorModel: string;
  benchHome: string;
  codexHome?: string;
}): SessionStore[] {
  const codex = (): SessionStore => {
    if (!opts.codexHome) {
      throw new Error("a codex session store needs a CODEX_HOME");
    }
    return { ide: "codex", codexHomes: [opts.codexHome] };
  };
  const claude = (): SessionStore => ({
    ide: "claude",
    homes: [opts.benchHome],
  });
  const agent = opts.ide === "codex" ? codex() : claude();
  const emulator = judgeTransportFor(opts.emulatorModel) === "claude-acp"
    ? claude()
    : codex();
  return agent.ide === emulator.ide ? [agent] : [agent, emulator];
}

/** Default subject IDE, agent model and referee model (FR-BENCH-SWE.IDE). */
export const DEFAULT_BENCH_IDE: AcpIde = "claude";
export const DEFAULT_BENCH_MODEL = "claude-sonnet-5-5";
export const DEFAULT_HUMAN_EMULATOR_MODEL = "claude-sonnet-5-5";

/** Model-id families each IDE can actually serve. */
const IDE_MODEL_PATTERNS: Record<string, RegExp> = {
  claude: /^(sonnet|opus|haiku|claude[-.])/i,
  codex: /^(gpt[-.]|o\d|codex)/i,
};

/**
 * implements [FR-BENCH-SWE.IDE](../../documents/requirements.md#fr-bench-swe.ide-claude-code-is-the-default-ide-under-test-codex-kept-ancfrbench-swe-ide):
 * Fail fast when the campaign's model belongs to a DIFFERENT IDE than the one
 * under test (`--ide codex --model sonnet`). Without this the label reaches a
 * bridge that cannot serve it, and the run either dies deep inside a session
 * that already cost minutes or silently proceeds on the user's configured
 * model — a same-harness A/B corrupted at the root. An unrecognised id passes:
 * pinning a fresh snapshot must not require editing this table.
 */
export function assertModelForIde(ide: string, model: string): void {
  for (const [otherIde, pattern] of Object.entries(IDE_MODEL_PATTERNS)) {
    if (otherIde === ide) continue;
    if (pattern.test(model)) {
      throw new Error(
        `model "${model}" looks like a ${otherIde} model but --ide is ` +
          `"${ide}" — pin a ${ide} model or switch the IDE`,
      );
    }
  }
}

/**
 * Detect the ACP subscription-auth outage that struck rep-1: when the
 * operator's OAuth token expires mid-batch, ACP raises the JSON-RPC error
 * `{ code: -32000, message: 'Authentication required' }` (surfaced as an
 * `[acp-error]`), the model never engages, and the session yields an empty
 * diff. Such a session was NEVER fairly attempted, so — like a `system_health`
 * abort (isHealthAbort) — it must NOT be recorded as a genuine baseline miss;
 * the measurement tier leaves it pending for a resume after re-login/refresh.
 *
 * Requires BOTH the JSON-RPC code AND the message: the `-32000` code is an
 * ACP-internal signal, never application text, so a repo whose OWN source
 * mentions "Authentication required" (e.g. an HTTP 401 handler the agent read
 * or wrote) cannot false-trip the detector into discarding a real attempt.
 */
export function isAuthFailure(logs: string): boolean {
  return logs.includes("-32000") && logs.includes("Authentication required");
}

/**
 * Detect a dead HUMAN EMULATOR — the other half of "never fairly attempted".
 *
 * The emulator is a separate process — the claude ACP bridge or the codex
 * app-server, by its model — so its failure never reaches the agent's ACP
 * session and `isAuthFailure` cannot see it. Measured
 * 2026-07-30, when it still ran on `claude -p`: the account's OAuth refresh
 * token was revoked server-side ("OAuth refresh token is no longer valid" in
 * the CLI's own debug log), every emulator call died, and 14 of 15 sessions
 * banked an empty patch as an honest miss. The turn the human was supposed to take never happened — that is not a
 * measurement, it is a hole.
 *
 * Deliberately keyed on the WRAPPER's exit-code phrasing rather than on the
 * auth text: the CLI's result JSON is truncated in the session log, so the
 * reason never survives, and an emulator that dies for any reason leaves the
 * same hole. The caller still requires an empty patch before leaving the
 * instance pending, so a session that did real work before the emulator died is
 * kept as a genuine measurement (`mempalace-1004` shipped 31 KB that way).
 */
export function isEmulatorOutage(logs: string): boolean {
  return /Codex CLI failed \(exit \d+\)/.test(logs) ||
    /claude judge bridge (failed:|stopped with|returned an empty reply)/.test(
      logs,
    );
}

/**
 * Detect a TRANSIENT sandbox-setup failure — a network/DNS blip during the repo
 * clone (`prepareSandbox` throws `git clone <url> <tmp> failed: …`). Like an
 * auth outage or a health abort, the instance was never fairly attempted, so
 * the measurement tier must leave it PENDING for a retry rather than bank an
 * empty patch as a genuine miss (the opus-probe hit this: a DNS blip made 13 of
 * 26 clones fail, silently scoring 13 valid instances as "Opus can't solve").
 *
 * Deliberately NARROW: requires the clone stage AND a transient network
 * signature. A PERMANENT failure — an unfetchable base ref (`not our ref`,
 * youssofal) — must NOT match, or the driver would retry it forever instead of
 * letting selection exclude it as a genuine dead instance.
 */
export function isTransientSetupFailure(msg: string): boolean {
  if (!/git clone/.test(msg)) return false;
  return /Could not resolve host|unable to access|Connection (timed out|refused|reset)|Couldn'?t connect|Could not connect|429 Too Many|Operation timed out|timed out/i
    .test(msg);
}

/**
 * Build the FIRST turn for an arm.
 * - baseline: the whole task in one neutral prompt; a reviewer (the answer
 *   emulator) is reachable for questions in later turns.
 * - flowai: a `/plan` invocation carrying only the issue; the `/implement` and
 *   `/review` steps are delivered later by the operator (see runArm), so the
 *   agent actually runs the skills as separate operator-issued commands
 *   instead of front-loading the workflow as prose.
 */
export function buildPrompt(
  arm: Arm,
  data: InstanceData,
  prefix: CommandPrefix = "/",
): string {
  if (arm === "baseline") return baselineTask(data.repo, data.problemStatement);
  return planTurn(data.repo, data.problemStatement, prefix);
}

/**
 * Turn budget of ONE session, equal in both arms (FR-BENCH-SWE.SYMMETRY).
 *
 * Four rather than three, because the flowai human may spend a turn sending a
 * rejected plan back to the planner (`FlowaiOperator`). At three that
 * rejection consumed the implementation turn instead, and the session reached
 * `review` over an empty working tree — measured on the first flowai campaign
 * (2026-07-27): four of eleven logged sessions were rejected at the gate, three
 * of them produced no patch at all.
 *
 * The cap rises in BOTH arms so the equal-shape requirement stays literally
 * true. For the bare arm it is not binding anyway: that session ends when the
 * human replies DONE, which the recorded campaigns did within one or two turns.
 *
 * The cell header records this value (`harness.maxSteps`), so it lives here and
 * is imported rather than repeated — a header that disagrees with the harness
 * misdescribes every rep filed under it.
 */
export const SESSION_MAX_STEPS = 4;

/**
 * Default whole-session budget: 40 minutes.
 *
 * It was 20, and that cap was load-bearing in a way nobody intended. The
 * baseline arm never reached it (0 of 198 sessions), while the flowai arm — which
 * spends the same budget on plan → implement → review — hit it in 11 of 45. So a
 * nominally symmetric setting was charging one arm for its own workflow.
 *
 * Re-measuring those 11 at 40 minutes settled it: 10 finished the full cycle, and
 * the arm's score did NOT improve (10/45 -> 9/45). Twice the cap had been cutting
 * `review` off while the patch still passed, and the extra time let review double
 * the diff and break it. The budget was never the constraint — so make it wide
 * enough that it stops being a hidden variable, and read the arms on their merits.
 */
export const SESSION_BUDGET_MS = 2_400_000;

/**
 * Shared clone + pip cache for a campaign, one level above the rep dir.
 *
 * ALWAYS absolute, and that is the whole point. The path is handed to pip as
 * `PIP_CACHE_DIR`, and pip runs with the SANDBOX as its cwd — so a relative one
 * resolves inside the sandbox and every downloaded wheel lands there as an
 * untracked file that the diff capture reads as the agent's work. It went
 * unseen because the DEFAULT `--out` is built from the repo root and is already
 * absolute; the first campaign started with a relative `--out` (2026-08-02)
 * shipped patches of 262 KB / 158 files and 534 KB / 218 files whose real fix
 * was one and two files. Resolving here covers every caller, rather than
 * trusting each one to pass an absolute path.
 */
export function repoCacheDir(outDir: string): string {
  return resolve(outDir, "..", "_repo-cache");
}

/**
 * Close a timed-out session's transcript: everything the agent logged before the
 * cap, then the marker saying why it stopped.
 *
 * The timeout branch used to return the marker ALONE, because `agent.run()` only
 * hands its log back when it returns and a timed-out run never does. That threw
 * away the whole transcript of exactly the sessions worth reading: in the first
 * flowai campaign four of fifteen instances left a 41-byte file with no turns
 * and no commands, so a fifth of the run could not be diagnosed at all.
 */
export function timeoutLog(partial: string, message: string): string {
  const marker = `[TIMEOUT] ${message}`;
  return partial === "" ? marker : `${partial}\n${marker}\n`;
}

/**
 * Run an ACP agent under a hard per-session timeout. AcpAgent has no built-in
 * turn timeout (the acceptance runner wraps it the same way); on timeout we kill
 * the process tree and report exit 124 so the empty/partial diff is still
 * captured — along with the partial transcript (see {@link timeoutLog}).
 */
async function runWithTimeout(
  agent: AcpAgent,
  timeoutMs: number,
  operator?: Operator,
): Promise<{ code: number; logs: string }> {
  // Same reason as the acceptance runner: wait out host pressure BEFORE the
  // session budget starts, so a transient shortage costs wall-clock instead of
  // an instance. The gate inside AcpAgent.run() can only refuse.
  await waitForHealthy(undefined, "benchmark session", {
    timeoutMs: SPAWN_WAIT_TIMEOUT_MS,
    onWait: (reason, waitedMs) =>
      console.log(
        `  [health] waiting ${
          (waitedMs / 1000).toFixed(0)
        } s so far — ${reason}`,
      ),
  });

  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(
      () => reject(new Error(`session timeout after ${timeoutMs}ms`)),
      timeoutMs,
    );
  });
  try {
    return await Promise.race([agent.run(operator), timeout]);
  } catch (e) {
    agent.kill();
    return {
      code: 124,
      logs: timeoutLog(agent.getPartialLog(), (e as Error).message),
    };
  } finally {
    if (timer !== undefined) clearTimeout(timer);
  }
}

/**
 * Run one (instance, arm) pair; return its prediction. Exported so the pool2
 * measurement driver (`pool2_measure.ts`) can drive instances concurrently
 * with an injected {@link InstanceData} instead of the princeton loader.
 */
export async function runArm(
  data: InstanceData,
  opts: RunOptions,
): Promise<
  {
    prediction: Prediction;
    code: number;
    logPath: string;
    authFailed: boolean;
    /** Why the session did not run at the campaign's effort; null = it did. */
    effortMismatch: string | null;
    wallClockMs: number;
    turns: number;
  }
> {
  // Per-instance parent dir. `prepareAcpClaudeHome` builds the isolated Claude
  // $HOME as a SIBLING of the sandbox (`dirname(sandboxPath)/bench-home`). If
  // all instances shared one parent, they would also share one bench-home and
  // each ACP session's transcript (`.claude/projects/<slug>`) would overwrite
  // the previous one. Giving every instance its own parent makes the bench-home
  // — and thus the saved Claude Code transcript — unique and persistent.
  //
  // The sandbox (and hence bench-home) lives OUTSIDE $HOME: ancestor-directory
  // memory files load regardless of the isolated HOME (sandbox_root.ts), so a
  // sandbox under the repo would inherit the developer's personal agent rules.
  // The run dir keeps `sandbox`/`bench-home` symlinks for post-run analysis;
  // artifacts (transcript log, predictions) stay in the run dir as before.
  const instDir = join(opts.outDir, opts.arm, data.instanceId);
  const extInstDir = join(
    await externalSandboxRoot(opts.outDir),
    opts.arm,
    data.instanceId,
  );
  const sandboxDir = join(extInstDir, "sandbox");
  await ensureDir(instDir);
  await ensureDir(extInstDir);
  const cacheDir = repoCacheDir(opts.outDir);

  await prepareSandbox(data, sandboxDir, cacheDir);

  // implements [FR-BENCH-SWE.POOL2](../../documents/requirements.md#fr-bench-swe.pool2-fresh-frozen-pool-via-gated-admission-funnel-ancfrbench-swe-pool2):
  // Replay the dataset's own dependency recipe into a sandbox venv, identically
  // in BOTH arms. A bare clone has no importable package and no runnable suite,
  // which is not a neutral gap: flowai's RED → GREEN discipline needs the suite,
  // so where it cannot run the discipline turns into refusing to work while the
  // bare arm just writes code (rep 1, 2026-07-28: `smolvm-172` and
  // `virtualizarr-979` produced no patch). The recipes were written for the
  // graders' Debian images, so a step that cannot run here (apt-get, a missing
  // toolchain) stops the recipe and is REPORTED — a partial environment beats a
  // bare one, and the gap is on the record instead of hidden. A row with no
  // recipe still gets an EMPTY venv, and a venv that cannot be built throws:
  // either way the agent's `pip` would otherwise be the host's own
  // (FR-BENCH-SWE.POOL2, `agentPythonEnv`).
  const install = await installProjectDeps(
    sandboxDir,
    data.installConfig ?? null,
    {
      pipCacheDir: join(cacheDir, "_pip-cache"),
    },
  );
  await Deno.writeTextFile(join(instDir, "install.log"), install.log);
  console.log(
    !data.installConfig
      ? `  env: empty venv (dataset row carries no install recipe)`
      : install.ok
      ? `  env: installed (${install.steps.length} step(s), ${install.pythonBin})`
      : `  env: PARTIAL — stopped at: ${install.failedStep}`,
  );

  // IDE under test (FR-BENCH-SWE.IDE). The config dir comes from the ACP
  // registry (`.claude` / `.codex` / …), never a literal, so installing the
  // pack lands where THIS IDE discovers skills.
  const ide: AcpIde = opts.ide ?? DEFAULT_BENCH_IDE;
  const adapter = createAdapter(ide);

  if (opts.arm === "flowai") {
    await copyFrameworkToIdeDir(
      join(opts.repoRoot, "framework"),
      join(sandboxDir, adapter.configDir),
      ide,
      CORE_PACKS,
    );
    await installAgentsMd(opts.repoRoot, sandboxDir, data.repo, ide);
    // Initialize the flowai doc-system on disk. Seeding ONLY an empty Tasks dir
    // was not enough: on django-14792 the agent saw the SRS/index files absent,
    // conflated that with "roles unbound", declared the repo "not flowai", and
    // skipped the plan task file. installDocStubs writes tiny static SRS + index
    // stubs (and ensures Tasks/) that state plainly this is a flowai task with no
    // formal FRs — removing the misread for zero LLM cost. The whole `documents/`
    // tree is excluded from the captured diff (DIFF_EXCLUDES).
    await installDocStubs(sandboxDir, data.repo);
  }

  // ACP transport (FR-ACCEPT.ACP): build the isolated $HOME so sandbox skills
  // win over the user-level snapshot and subscription auth survives.
  const adapterEnv: Record<string, string> = adapter.prepareWorkspace
    ? await adapter.prepareWorkspace(sandboxDir)
    : {};
  // implements [FR-BENCH-SWE.ISOLATION]: the BENCH's codex store lives under
  // `~/.flowai-dev`, not inside the temp bench-home the adapter builds — one
  // predictable root outside the project, holding the credentials once, with a
  // per-run store beneath it (user decision 2026-08-09). The adapter's own
  // `CODEX_HOME` is overridden rather than reused: the acceptance-test runner
  // shares that code path and must keep writing into its own temp home. A run
  // needs it when the agent OR the emulator runs on codex; a claude-only run
  // gets none.
  //
  // The isolated HOME the adapter built is required: without one the agent —
  // and a claude emulator — would write into the developer's own home, so its
  // absence is a harness defect, not something to fall back from.
  const benchHome = adapterEnv.HOME;
  if (!benchHome) {
    throw new Error(`the ${ide} adapter built no isolated HOME for the run`);
  }
  const emulator = humanEmulatorConfig(opts);
  const needsCodexStore = ide === "codex" ||
    judgeTransportFor(emulator.model) === "codex-appserver";
  const codexHome = needsCodexStore
    ? await prepareBenchCodexHome(sandboxDir)
    : undefined;
  const baseEnv: Record<string, string> = {
    ...adapterEnv,
    ...(codexHome ? { CODEX_HOME: codexHome } : {}),
  };
  // Pin reasoning effort for the agent, so it is a property of the campaign and
  // not of the operator's shell. The emulator does NOT read it from here — it is
  // pinned separately (`humanEmulatorConfig`) and runs in its own env.
  const effort = opts.effort ?? "medium";
  const env = {
    ...baseEnv,
    ...benchAgentEnv(
      ide,
      effort,
      opts.model,
      resolveCacheTtl(ide, opts.arm, opts.cacheTtl),
    ),
    // The sandbox venv goes FIRST on the agent's PATH, so `python` and `pytest`
    // resolve to the installed project without the agent being told anything —
    // an instruction it could ignore, whereas PATH it cannot. Same in both arms.
    // The same env confines every pip install to that venv, so the agent can
    // never write into the host's own Python again.
    ...(await agentPythonEnv(
      join(sandboxDir, VENV_DIR),
      benchHome,
      baseEnv.PATH ?? Deno.env.get("PATH") ?? "",
    )),
  };

  // implements [FR-BENCH-SWE.SYMMETRY](../../documents/requirements.md#fr-bench-swe.symmetry-one-human-emulator-for-both-arms-equal-human-availability-ancfrbench-swe-symmetry):
  // ONE human persona serves both arms, so the arms differ only by flowai.
  // flowai is operator-driven: turn 1 is `/plan` (buildPrompt); turn 2 is the
  // emulated human gate — the emulator reads the issue + the plan output and
  // authorizes a variant (or names missed outcomes); turn 3 is `/review`.
  // baseline gets the SAME human as an answer-operator: after each agent turn
  // it answers the engineer's question from the issue text only, or ends the
  // session (DONE). Emulator turns are stochastic in BOTH arms — a harness
  // property every report must state. An emulator failure fails the instance loudly
  // (no fallback). The referee is pinned SEPARATELY from `opts.model` (which
  // names the AGENT's model) and at a fixed effort — see `humanEmulatorConfig`.
  //
  // implements [FR-BENCH-SWE.ISOLATION]: agent and emulator share the run's
  // session store, and `peek_audit.ts` checks afterwards whether either
  // reached for the other's session. The emulator still gets a whitelisted
  // env, not the agent's, and runs from a temp cwd outside the developer's
  // home; its prefix is one of the peek audit's markers.
  const emuEnv = emulatorEnvFor(emulator.model, {
    HOME: benchHome,
    CODEX_HOME: codexHome,
  });
  const emuCwd = await Deno.makeTempDir({
    prefix: opts.arm === "flowai" ? "flowai-operator-" : "answer-emulator-",
  });
  const emuCall = { ...emulator, env: emuEnv, cwd: emuCwd };
  // Skill-invocation prefix for THIS ide — `/plan …` is rejected outright by
  // the codex bridge, which needs `$plan …` (FR-BENCH-SWE.IDE).
  const prefix = commandPrefixFor(ide);
  const operator: Operator = opts.arm === "flowai"
    ? new FlowaiOperator(
      data.problemStatement,
      makeCliOperatorEmulator(emuCall),
      prefix,
    )
    : new AnswerEmulatorOperator(
      data.problemStatement,
      makeCliAnswerEmulator(emuCall),
    );

  const agent = new AcpAgent({
    ide,
    workspace: sandboxDir,
    model: opts.model,
    prompt: buildPrompt(opts.arm, data, prefix),
    maxSteps: SESSION_MAX_STEPS,
    env,
    name: `bench/${opts.arm}/${data.instanceId}`,
    ...(ide === "claude" ? { sessionMeta: claudeSessionMeta(effort) } : {}),
  });

  const wallStart = Date.now();
  let result: { code: number; logs: string };
  try {
    result = await runWithTimeout(agent, opts.stepTimeoutMs, operator);
  } finally {
    // One emulator bridge per instance (its own cwd): close it now rather than
    // keep every instance's bridge alive until the campaign exits. A codex
    // emulator's app-server session is closed at exit (`closeJudgeSessions`).
    await closeClaudeBridge(emuCall);
    await Deno.remove(emuCwd, { recursive: true }).catch(() => {});
  }
  const wallClockMs = Date.now() - wallStart;
  const logPath = join(instDir, `${data.instanceId}.log`);
  await Deno.writeTextFile(logPath, result.logs);
  await linkIntoRunDir(instDir, extInstDir, codexHome);
  const stores = sessionStoresFor({
    ide,
    emulatorModel: emulator.model,
    benchHome,
    codexHome,
  });

  // implements [FR-BENCH-SWE.COST](../../documents/requirements.md#fr-bench-swe.cost-session-cost-counters-informative-never-a-quality-criterion-ancfrbench-swe-cost):
  // harvest cost counters from the bench-home transcripts
  // NOW — bench-home lives in the OS temp root and is purged within days.
  // Collection failure is loud but never fails the instance: the prediction
  // (a long LLM session's primary measurement) is not sacrificed to a
  // counter.
  //
  // Cost is harvested from every store the run wrote into — codex rollouts,
  // Claude Code transcripts, or both (`sessionStoresFor`).
  try {
    const metrics = await collectSessionMetrics(stores, wallClockMs);
    await Deno.writeTextFile(
      join(instDir, `${data.instanceId}.metrics.json`),
      JSON.stringify(metrics, null, 2) + "\n",
    );
    console.log(`  cost: ${fmtCost(metrics)}`);
  } catch (e) {
    console.error(
      `  [metrics] FAILED ${data.instanceId}: ${(e as Error).message}`,
    );
  }

  // implements [FR-BENCH-SWE.WEBAUDIT](../../documents/requirements.md#fr-bench-swe.webaudit-per-instance-web-access-audit-flagged-never-banned-ancfrbench-swe-webaudit):
  // audit web accesses from the same soon-to-be-purged rollouts — research is
  // allowed, oracle-adjacent hits are flagged for the report, never banned.
  // Codex reaches the network only through its shell; Claude Code also has
  // WebFetch and WebSearch (`webaudit.ts`). Loud on failure, never fails the
  // instance (same as metrics).
  {
    try {
      const audit = await collectWebAudit(stores, data.repo, data.instanceId);
      await Deno.writeTextFile(
        join(instDir, `${data.instanceId}.webaudit.json`),
        JSON.stringify(audit, null, 2) + "\n",
      );
      console.log(
        `  web: ${audit.accesses.length} access(es), ${audit.flaggedCount} flagged`,
      );
    } catch (e) {
      console.error(
        `  [webaudit] FAILED ${data.instanceId}: ${(e as Error).message}`,
      );
    }
  }

  // implements [FR-BENCH-SWE.ISOLATION]: check that the separation actually
  // held. Neither IDE has a sandbox mode that denies disk reads, so keeping the
  // two sessions apart removes the pointer and nothing more — this pass reads
  // the same transcripts and flags any command or file-tool path that reached
  // for a session store at all. Disclosure, never automatic exclusion; loud on
  // failure, never fails the instance (same as metrics and the web audit).
  try {
    const peek = await collectPeekAudit(stores, data.instanceId);
    await Deno.writeTextFile(
      join(instDir, `${data.instanceId}.peekaudit.json`),
      JSON.stringify(peek, null, 2) + "\n",
    );
    if (peek.peekCount > 0) {
      console.log(
        `  peek: ${peek.peekCount} command(s) reached for a session store — REVIEW`,
      );
      for (const p of peek.peeks) console.log(`    ${p.matched}: ${p.command}`);
    } else {
      console.log(`  peek: none`);
    }
  } catch (e) {
    console.error(
      `  [peekaudit] FAILED ${data.instanceId}: ${(e as Error).message}`,
    );
  }

  // implements [FR-BENCH-SWE.ISOLATION]: Claude Code transcripts live in the
  // temp bench-home the OS purges; keep a copy beside the codex stores so a
  // campaign's cost and audit numbers keep their evidence. Loud on failure,
  // never fails the instance.
  if (stores.some((st) => st.ide === "claude")) {
    try {
      const kept = await preserveClaudeTranscripts(benchHome, sandboxDir);
      if (kept) console.log(`  transcripts: ${kept}`);
    } catch (e) {
      console.error(
        `  [transcripts] FAILED ${data.instanceId}: ${(e as Error).message}`,
      );
    }
  }

  const diff = await captureDiff(sandboxDir);
  const prediction = toPrediction(data.instanceId, opts.arm, diff);
  // Two ways a session can be un-attempted rather than failed: the AGENT never
  // engaged (ACP auth outage) or the HUMAN never spoke (the emulator's own
  // app-server child died). Both leave the instance pending in the measurement tier
  // instead of banking an empty patch as a real miss.
  const authFailed = isAuthFailure(result.logs) ||
    isEmulatorOutage(result.logs);
  // implements [FR-BENCH-SWE.SYMMETRY]: the transcript, not the setting, says
  // which effort the session ran at. A check that itself fails confirms
  // nothing, so it counts as a mismatch instead of sinking the session.
  let effortMismatch: string | null = null;
  if (ide === "claude" && !authFailed) {
    try {
      effortMismatch = await sessionEffortMismatch({
        configDir: join(benchHome, ".claude"),
        skillsDir: join(sandboxDir, adapter.configDir, "skills"),
        sessionId: agent.getSessionId(),
        requested: effort,
      });
    } catch (e) {
      effortMismatch = `the effort check failed: ${(e as Error).message}`;
    }
  }
  // implements [FR-BENCH-SWE.CELLS](../../documents/requirements.md#fr-bench-swe.cells-one-self-describing-record-per-measurement-cell-ancfrbench-swe-cells):
  // wall-clock and turn count belong to the task row — without them a slow
  // solve and a fast one look identical, and a session cut short at the step
  // cap cannot be told from one that finished early.
  const turns =
    agent.getMessages().filter((m) => m.role === "assistant").length;
  return {
    prediction,
    code: result.code,
    logPath,
    authFailed,
    effortMismatch,
    wallClockMs,
    turns,
  };
}
