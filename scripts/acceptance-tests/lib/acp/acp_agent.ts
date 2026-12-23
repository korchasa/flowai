/**
 * ACP agent executor (FR-ACCEPT.ACP) — the sole transport-side agent runner.
 * Drives an IDE's ACP bridge through an ai-ide-cli session, preserving
 * FR-ACCEPT-GUARDS (own process group + watchdog + health gate):
 *
 *   openSession({ transport: "acp", acpFront: <pinned local bridge>,
 *                 processGroup: true, … })
 *     → initialize → session/new → session/prompt (turn 1)
 *     → [UserEmulator] session/prompt on the SAME session (multi-turn — ACP
 *        keeps the session across turns)
 *     → accumulate a readable transcript for the judge.
 *
 * Tool mocking is IDE-agnostic via PATH-shadowing (`writeMockBin`): the
 * session auto-allows every permission request, and mocked commands resolve to
 * stub executables that print the canned result. Errors map to a non-zero exit
 * code via a deterministic failure verdict (FR-ACCEPT.ACP error mapping).
 */
import { dirname, join } from "@std/path";
import {
  type AcpFrontLauncher,
  getRuntimeAdapter,
  type RuntimeSession,
} from "@korchasa/ai-ide-cli/runtime";
import { ProcessRegistry } from "@korchasa/ai-ide-cli/process-registry";
import { startWatchdog, type WatchdogHandle } from "../process_watchdog.ts";
import {
  assertHealthy,
  describeHealth,
  SystemUnhealthyError,
} from "../system_health.ts";
import type { ParsedAgentOutput } from "../adapters/types.ts";
import { resolveBridgeCommand } from "./bridge_store.ts";
import {
  type CapturedToolCall,
  type TurnEvent,
  TurnRecorder,
} from "./turn_recorder.ts";
import { writeLoginShellPathPrepend, writeMockBin } from "./mock_bin.ts";
import { collectCodexAgentTrace } from "./codex_rollout.ts";
import {
  findClaudeTranscript,
  unansweredTaskNotifications,
} from "./claude_transcript.ts";
import {
  ACP_AGENTS,
  type AcpAgentSpec,
  type AcpIde,
  nativeCommandTurn,
} from "./registry.ts";

export type { CapturedToolCall, TurnEvent } from "./turn_recorder.ts";

export interface AcpAgentOptions {
  ide: AcpIde;
  workspace: string;
  model: string;
  prompt: string;
  /** Extra env (e.g. isolated HOME from prepareAcpClaudeHome). */
  env?: Record<string, string>;
  /** Static one-response-per-tool mocks. */
  mocks?: Record<string, string>;
  /** Max conversation turns (UserEmulator). Defaults to 10. */
  maxSteps?: number;
  /**
   * `_meta` for `session/new`, passed to the bridge untouched. The claude
   * bridge reads Agent SDK options from `claudeCode.options`.
   */
  sessionMeta?: Record<string, unknown>;
  name?: string;
  /** Test-only: no own process group, no watchdog. */
  disableWatchdog?: boolean;
  /** Test-only: launch this command instead of the pinned bridge. */
  launch?: { command: string; args: string[] };
}

export interface AcpAgentResult {
  code: number;
  logs: string;
}

interface Message {
  role: string;
  content: string;
}

/**
 * Pick the tool-call list to score: the run's own snapshot when it exists,
 * otherwise whatever the recorder has captured so far.
 *
 * Split out to be testable. The snapshot wins because it is taken after the
 * session closes; the live list only ever matters for a run that was killed
 * before it could take one.
 */
export function resolveToolCalls(
  snapshot: CapturedToolCall[],
  live: CapturedToolCall[] | undefined,
): CapturedToolCall[] {
  if (snapshot.length > 0) return snapshot;
  return live ?? [];
}

/**
 * A process registry that tells its owner about every child the library
 * spawns into it — the only handle on the bridge's pid, which the watchdog
 * (FR-ACCEPT-GUARDS) and the group kill need.
 */
class ObservedRegistry extends ProcessRegistry {
  readonly #onSpawn: (p: Deno.ChildProcess) => void;

  constructor(onSpawn: (p: Deno.ChildProcess) => void) {
    super();
    this.#onSpawn = onSpawn;
  }

  override register(
    p: Deno.ChildProcess,
    opts?: Parameters<ProcessRegistry["register"]>[1],
  ): void {
    super.register(p, opts);
    this.#onSpawn(p);
  }
}

/**
 * Reads the session's events up to the turn's end. The library queues its
 * synthetic `turn-end` after every update of the turn (ai-ide-cli FR-L59), so
 * the recorder, fed from `onEvent`, already holds the whole turn here.
 * `next()` by hand: leaving a `for await` would close the session's stream.
 */
async function awaitTurnEnd(session: RuntimeSession): Promise<string> {
  while (true) {
    const { value, done } = await session.events.next();
    if (done) throw new Error("acp connection closed before turn completion");
    if (value.type === "turn-end") {
      return String(value.raw["stopReason"] ?? "end_turn");
    }
  }
}

/** How often a turn held for an owed background notice re-reads the transcript, ms. */
const OWED_NOTICE_POLL_MS = 250;
/** Stream silence that ends the late output of an answered notice, ms. */
const OWED_NOTICE_QUIET_MS = 500;

/** Executes one IDE agent over ACP for the full (multi-turn) scenario. */
export class AcpAgent {
  #pid: number | null = null;
  #session: RuntimeSession | null = null;
  #watchdog: WatchdogHandle | null = null;
  #messages: Message[] = [];
  #log: string[] = [];
  #toolCalls: CapturedToolCall[] = [];
  #recorder: TurnRecorder | null = null;
  /** Tool calls already placed inside a turn's trace, by toolCallId. */
  readonly #renderedCalls = new Set<string>();
  /** True between sending a prompt and appending that turn to the log. */
  #turnInFlight = false;
  /** When the bridge last sent a `session/update`, epoch ms. */
  #lastUpdateAt = 0;
  /** Set once the session is killed or gone; ends any wait on the agent. */
  #stopped = false;
  readonly #spec: AcpAgentSpec;

  constructor(private opts: AcpAgentOptions) {
    this.#spec = ACP_AGENTS[opts.ide];
  }

  getSessionId(): string | null {
    return this.#session?.sessionId ?? null;
  }

  /**
   * The environment the agent was launched with — the only handle on where it
   * wrote its own files. Token accounting reads `CODEX_HOME` from it
   * (FR-ACCEPT.TOKEN-USAGE).
   */
  getEnv(): Record<string, string> {
    return this.opts.env ?? {};
  }

  getMessages(): Message[] {
    return this.#messages;
  }

  /**
   * Tool calls observed this run — used for deterministic checklist items.
   *
   * Falls back to the live recorder while a run is still in flight. `run()`
   * snapshots the calls in its `finally`, which never executes when a caller
   * kills the agent on a wall-clock timeout — so every timed-out scenario used
   * to score "0 tool call(s) observed" no matter what the agent had done.
   * `deep-research-trigger-pos-1` carried that verdict across two sweeps and
   * five months of cap-raising, and it was read as "the agent never started".
   */
  getToolCalls(): CapturedToolCall[] {
    return resolveToolCalls(this.#toolCalls, this.#recorder?.getToolCalls());
  }

  /**
   * The transcript so far, readable while the run is still in flight.
   *
   * `run()` returns its log only when it finishes, so a caller that kills the
   * agent on a wall-clock timeout otherwise loses the entire transcript of the
   * session it most needs to read.
   */
  getPartialLog(): string {
    return this.#log.join("");
  }

  /** Drives the agent to completion; never throws — failures become a code. */
  async run(
    userEmulator?: {
      getResponse: (messages: Message[]) => Promise<string | null>;
    },
  ): Promise<AcpAgentResult> {
    // Pre-flight health gate (FR-ACCEPT-GUARDS), no env-var bypass. This is
    // the LAST resort: both callers run `waitForHealthy` before their clock
    // starts, so arriving here unhealthy means the host turned in the gap.
    // Refusing here is still right — waiting inside this method would be
    // eaten by the caller's timeout race and reappear as a 124.
    try {
      const h = await assertHealthy(
        undefined,
        `acp ${this.opts.name ?? ""}`.trim(),
      );
      if (h.platform === "darwin") {
        this.#log.push(`[health] ${describeHealth(h)}\n`);
      }
    } catch (e) {
      if (e instanceof SystemUnhealthyError) {
        this.#log.push(`\n[health] aborting spawn: ${e.message}\n`);
        return { code: 75, logs: this.#log.join("") };
      }
      throw e;
    }

    // implements [FR-ACCEPT.BRIDGE-LOCAL](../../../../documents/requirements.md#fr-accept.bridge-local-acp-bridges-are-installed-once-and-launched-directly-ancfraccept.bridge-local):
    // npm bridges come from the local store, never from `npx`. A missing
    // pinned version throws here, before the spawn.
    const launch = this.opts.launch ?? resolveBridgeCommand(this.#spec.launch);
    const front: AcpFrontLauncher = {
      cmd: launch.command,
      args: launch.args,
      env: this.#spec.launch.env ?? {},
      pilot: true,
    };

    const env: Record<string, string> = {
      // Many Claude tools honour ANTHROPIC_MODEL; harmless if ignored.
      ANTHROPIC_MODEL: this.opts.model,
      ...this.opts.env,
    };

    // Tool mocking (FR-ACCEPT.ACP): shadow mocked commands on PATH with stubs
    // that emit the canned output, so the model sees a real (canned) tool
    // result — ACP permission-deny cannot deliver that. Sibling of the sandbox.
    if (this.opts.mocks && Object.keys(this.opts.mocks).length > 0) {
      const mockBin = await writeMockBin(
        join(dirname(this.opts.workspace), "mockbin"),
        this.opts.mocks,
      );
      if (mockBin) {
        const parentPath = this.opts.env?.PATH ?? Deno.env.get("PATH") ?? "";
        env.PATH = `${mockBin}:${parentPath}`;
        // The launch PATH alone loses to `path_helper` inside the agent's
        // login shells; the isolated HOME's profile keeps the stub in front.
        if (env.HOME) await writeLoginShellPathPrepend(env.HOME, mockBin);
      }
    }

    const guarded = !this.opts.disableWatchdog;
    const recorder = new TurnRecorder();
    this.#recorder = recorder;
    // implements [FR-ACCEPT-GUARDS](../../../../documents/requirements.md#fr-accept-guards-resource-guards-for-spawned-agents-ancfraccept-guards):
    // the bridge leads its own process group (ai-ide-cli `processGroup`), and
    // the watchdog follows that group from the moment the library spawns it.
    const registry = new ObservedRegistry((child) => {
      this.#pid = child.pid;
      if (!guarded) return;
      this.#watchdog = startWatchdog(child.pid, {
        onTrip: (trip) => {
          const tag = trip.cause === "fork-loop"
            ? "[fork-loop guard]"
            : "[rss-bloat guard]";
          this.#log.push(`\n${tag} killed agent tree: ${trip.reason}\n`);
          console.error(`${tag} ${trip.reason}`);
        },
      });
    });

    let session: RuntimeSession;
    try {
      session = await getRuntimeAdapter(this.opts.ide).openSession!({
        transport: "acp",
        acpFront: front,
        cwd: this.opts.workspace,
        env,
        processGroup: guarded,
        processRegistry: registry,
        // The `bypassPermissions` equivalent of the direct path. Mocking is
        // done by PATH-shadowing, not by denying here, so the model always
        // sees a real tool result (canned for mocked tools).
        onToolUseObserved: () => "allow",
        // implements [FR-ACCEPT-ISOLATION](../../../../documents/requirements.md#fr-accept-isolation-sandbox-isolation-from-user-level-skills-ancfraccept-isolation):
        // client-side fs anchored to the sandbox, and no
        // write may land outside it.
        acpClientFs: { writeRoot: this.opts.workspace },
        ...(this.opts.sessionMeta
          ? { acpSessionMeta: this.opts.sessionMeta }
          : {}),
        onEvent: (event) => {
          if (event.type !== "session/update") return;
          this.#lastUpdateAt = Date.now();
          recorder.observe(event.raw);
        },
        // Drain stderr (claude-code-acp logs there) for diagnostics.
        onStderr: (text) => {
          const lines = formatStderrForLog(text);
          if (lines) this.#log.push(lines);
        },
      });
    } catch (e) {
      this.#log.push(`\n[acp-fatal] ${e}\n`);
      this.#kill();
      this.#watchdog?.stop();
      return { code: 1, logs: this.#log.join("") };
    }
    this.#session = session;
    const sessionId = session.sessionId;
    session.done.then(
      () => this.#stopped = true,
      () => this.#stopped = true,
    );

    let code = 0;
    try {
      const maxSteps = this.opts.maxSteps ?? 10;
      let nextPrompt: string | null = this.opts.prompt;
      for (let step = 0; step < maxSteps && nextPrompt; step++) {
        // implements [FR-ACCEPT.ACP](../../../../documents/requirements.md#fr-accept.acp-acp-transport-for-acceptance-test-runner-ancfraccept.acp):
        // a `/<skill> …` turn is spoken in the IDE's own invocation form — the codex bridge intercepts `/plan` and `/review`
        // as its own commands, and only `$<skill>` reaches the model.
        nextPrompt = nativeCommandTurn(nextPrompt, this.#spec.commandPrefix);
        this.#messages.push({ role: "user", content: nextPrompt });
        this.#log.push(`\n[turn ${step + 1}] > ${nextPrompt}\n`);

        this.#turnInFlight = true;
        recorder.startTurn();
        let out: ParsedAgentOutput;
        try {
          await session.send(nextPrompt);
          const stopReason = await awaitTurnEnd(session);
          if (stopReason === "end_turn") {
            await this.#awaitOwedNotices(sessionId, env);
          }
          out = recorder.turnOutput(sessionId, stopReason);
        } catch (e) {
          // A connection drop, an agent error response or a watchdog kill all
          // land here — a deterministic failure verdict, never a throw.
          out = recorder.failureOutput(sessionId, e);
        }
        const text = out.assistantText ?? out.result ?? "";
        // The persona and the judge both read the reply; reasoning goes to the
        // trace only, under its own marker.
        this.#messages.push({ role: "assistant", content: text });
        // [REF:fr:accept.acp | FR-ACCEPT.ACP] — the turn is rendered in arrival
        // order, each tool call between the sentences it ran between.
        const timeline = recorder.getTimeline();
        this.#log.push(renderTurnTrace(
          timeline,
          callsById(recorder.getToolCalls()),
          text,
          out.reasoningText ?? "",
        ));
        for (const e of timeline) {
          if (e.type === "tool") this.#renderedCalls.add(e.toolCallId);
        }
        this.#turnInFlight = false;
        if (out.subtype === "error") {
          code = 1;
          this.#log.push(`[acp-error] ${JSON.stringify(out.raw)}\n`);
          break;
        }

        nextPrompt = null;
        if (userEmulator) {
          const input = await userEmulator.getResponse(this.#messages);
          if (input && input !== "WAIT") nextPrompt = input;
        }
      }
    } catch (e) {
      this.#log.push(`\n[acp-fatal] ${e}\n`);
      code = 1;
    } finally {
      // Snapshot tool calls before teardown so the runner can score
      // skill-invocation checklist items deterministically.
      this.#toolCalls = recorder.getToolCalls();
      // Only calls no turn trace placed: a turn cut short by a fatal error.
      const unplaced = this.#toolCalls.filter((t) =>
        !this.#renderedCalls.has(t.toolCallId)
      );
      if (unplaced.length > 0) {
        this.#log.push(
          `\n[tool-calls] ${
            unplaced.map((t) => describeToolCall(t)).join("\n             ")
          }\n`,
        );
      }
      this.#kill();
      await session.done.catch(() => {});
      // The codex bridge never surfaces a subagent's reply or its agent_type as a
      // session update; both live only in the rollouts (see codex_rollout.ts).
      if (env.CODEX_HOME) {
        this.#log.push(await collectCodexAgentTrace(env.CODEX_HOME));
      }
    }

    // A watchdog trip overrides the exit code with the canonical 137 (as the
    // direct path did) so the judge sees the kill.
    const trip = this.#watchdog?.trip();
    this.#watchdog?.stop();
    return { code: trip ? 137 : code, logs: this.#log.join("") };
  }

  /**
   * Everything captured so far, readable while `run()` is still in flight.
   *
   * The global-timeout path needs this: it rejects the race and kills the
   * process, so `run()` never returns its own logs. Without a partial read the
   * runner has nothing but a synthetic marker to score, and every timed-out
   * scenario reports "0 tool calls observed" no matter how much work it did —
   * which reads as "the agent did nothing" and is how a timeout gets
   * misdiagnosed as a routing failure.
   */
  get partialLogs(): string {
    const recorder = this.#recorder;
    const flushed = this.#log.join("");
    if (!recorder || !this.#session) return flushed;
    const all = recorder.getToolCalls();
    const timeline = this.#turnInFlight ? recorder.getTimeline() : [];
    const placed = new Set(this.#renderedCalls);
    for (const e of timeline) if (e.type === "tool") placed.add(e.toolCallId);
    const unplaced = all.filter((t) => !placed.has(t.toolCallId))
      .map(describeToolCall);
    if (timeline.length === 0) {
      const pending = this.#turnInFlight ? recorder.getBufferedText() : "";
      const reasoning = this.#turnInFlight
        ? recorder.getBufferedReasoning()
        : "";
      return composePartialTrace(flushed, pending, reasoning, unplaced);
    }
    // The turn the timeout cut short keeps its order, like a finished one.
    const inFlight = renderTurnTrace(timeline, callsById(all), "", "");
    return composePartialTrace(flushed + inFlight, "", "", unplaced);
  }

  /**
   * Holds a claude turn open while the model still owes an answer to a
   * background task's notice — the bridge race `claude_transcript.ts`
   * describes. Re-reads the CLI's transcript until it shows nothing owed twice
   * in a row (the dequeue and its `user` entry land a millisecond apart), and
   * after a wait lets the bridge's out-of-turn output finish arriving, so the
   * answer joins this turn. Like the bridge's own hold on a live subagent it
   * has no deadline of its own: the session's end and the runner's global
   * timeout bound it.
   */
  async #awaitOwedNotices(
    sessionId: string,
    env: Record<string, string>,
  ): Promise<void> {
    if (this.opts.ide !== "claude") return;
    const home = env.HOME ?? Deno.env.get("HOME") ?? "";
    const configDir = env.CLAUDE_CONFIG_DIR ??
      Deno.env.get("CLAUDE_CONFIG_DIR") ?? join(home, ".claude");
    const path = await findClaudeTranscript(configDir, sessionId);
    if (!path) {
      this.#log.push(
        `[owed-notice] no transcript of session ${sessionId} under ${configDir}; not checked\n`,
      );
      return;
    }
    const started = Date.now();
    let peak = 0;
    let clearReads = 0;
    while (!this.#stopped) {
      const owed = unansweredTaskNotifications(await Deno.readTextFile(path));
      peak = Math.max(peak, owed);
      const quiet = Date.now() - this.#lastUpdateAt >= OWED_NOTICE_QUIET_MS;
      if (owed > 0) clearReads = 0;
      else if (++clearReads >= 2 && (peak === 0 || quiet)) break;
      await new Promise((r) => setTimeout(r, OWED_NOTICE_POLL_MS));
    }
    if (peak > 0) {
      const seconds = ((Date.now() - started) / 1000).toFixed(1);
      this.#log.push(
        `[owed-notice] the turn ended with ${peak} background task notice(s) unanswered; waited ${seconds} s for the agent to answer\n`,
      );
    }
  }

  /** Public termination for the runner's global-timeout path. */
  kill(): void {
    this.#kill();
    try {
      this.#watchdog?.stop();
    } catch { /* ignore */ }
  }

  /**
   * SIGTERM the bridge's whole group first — the agent's own children (shells,
   * test runners) must not outlive it — then end the session, which disposes
   * the bridge with the library's bounded SIGTERM → SIGKILL.
   */
  #kill(): void {
    this.#stopped = true;
    const pid = this.#pid;
    if (pid !== null && !this.opts.disableWatchdog) {
      try {
        Deno.kill(-pid, "SIGTERM");
      } catch { /* group gone */ }
    }
    this.#session?.abort();
  }
}

/**
 * Renders one captured tool call for the `[tool-calls]` trace block.
 *
 * ACP notifications carry a human `title` and a `kind` from a fixed enum
 * (read / edit / execute / think / …) — never the tool's NAME. The previous
 * `${title}(${kind})` form therefore read as if `kind` were the tool: a
 * subagent dispatch rendered as `Enumerate affected surface(think): {...}`,
 * and the LLM judge scoring `scout_subagent_dispatched` rejected it as "the
 * extended-thinking tool, not a Task/Agent invocation" — on a run where the
 * dispatch had in fact happened. The identical rendering was accepted in
 * another run, so the checklist item was decided by how the judge read an
 * ambiguous string.
 *
 * A dispatch is now named for what it is, taken from the one field that does
 * identify it (`rawInput.subagent_type`), and `kind` is labelled so it cannot
 * be mistaken for a tool name.
 *
 * On a dispatch the `kind` is dropped entirely. Labelling it did not stop the
 * misreading: in the 2026-08-12 sweep the judge rejected
 * `subagent dispatch -> surface-scout (via Task/Agent tool) [kind=think]` with
 * "tagged [kind=think], indicating an internal reasoning step, NOT an actual
 * tool invocation" — on a run whose raw session shows the `Task` call and the
 * subagent's own 81-line transcript. ACP reports `think` for every Task call,
 * so the field carries no information here and only invites that inference.
 */
/**
 * Trace for a turn that never returned.
 *
 * The turn loop pushes the assistant's text only after `client.prompt()`
 * resolves, and renders `[tool-calls]` only in its `finally`. A global timeout
 * abandons that promise, so neither runs and the flushed log holds just the
 * prompt header. Measured 2026-08-22 on `deep-research-plan`: the judge was
 * handed two stderr lines and a timeout marker, failed four items for "no
 * evidence", while the raw session carried the plan, the temp dir and two
 * dispatched research agents. This composes what the live client still holds
 * onto whatever the loop managed to flush.
 */
/** Trace marker for a turn's reasoning summary; never merged into the reply. */
export const REASONING_MARKER = "[agent-reasoning]";

export function composePartialTrace(
  flushed: string,
  pendingAssistantText: string,
  pendingReasoning: string,
  toolCallLines: readonly string[],
): string {
  const parts = [flushed];
  if (pendingAssistantText.trim()) {
    parts.push(`< ${pendingAssistantText}\n`);
  }
  // Its own marker, and never on the `< ` reply line: a judge grades what follows
  // `< ` as the agent's prose, and a reasoning summary is not that.
  if (pendingReasoning.trim()) {
    parts.push(`${REASONING_MARKER} ${pendingReasoning}\n`);
  }
  if (toolCallLines.length > 0 && !flushed.includes("[tool-calls]")) {
    parts.push(`\n[tool-calls] ${toolCallLines.join("\n             ")}\n`);
  }
  return parts.join("");
}

/**
 * Turns one stderr chunk of the bridge into trace lines: each line on its own
 * `[stderr]` line ending in a newline, so the next marker of the trace still
 * starts a line. Blank lines and the bridge's `Unexpected case:` lines are
 * dropped: those report SDK message types the bridge does not handle, and the
 * ones it logs carry Claude Code's own summaries of the agent's replies, which
 * a judge reads as a reply the agent never sent.
 */
export function formatStderrForLog(text: string): string {
  return text.split("\n")
    .map((line) => line.trimEnd())
    .filter((line) => line.trim() && !line.startsWith("Unexpected case:"))
    .map((line) => `[stderr] ${line}\n`)
    .join("");
}

/**
 * Renders one turn of the trace in the order the agent emitted it: `< ` for
 * reply text, the reasoning marker for reasoning, `[tool-call]` for a call.
 *
 * Until 2026-10-03 a turn was its whole reply, then its reasoning, and every
 * call of the run went into one block at the end. A judge reading
 * `review-and-commit-phase-2-diff-eliminated` took a `git diff --stat` run
 * before the review report for one run after the verdict and failed a correct
 * run. An empty timeline (a bridge that streamed nothing) falls back to the
 * turn's whole reply and reasoning.
 */
export function renderTurnTrace(
  timeline: readonly TurnEvent[],
  calls: ReadonlyMap<string, CapturedToolCall>,
  fallbackReply: string,
  fallbackReasoning: string,
): string {
  if (timeline.length === 0) {
    const reasoning = fallbackReasoning.trim()
      ? `${REASONING_MARKER} ${fallbackReasoning}\n`
      : "";
    return `< ${fallbackReply}\n${reasoning}`;
  }
  const parts: string[] = [];
  for (const e of timeline) {
    if (e.type === "tool") {
      const call = calls.get(e.toolCallId);
      if (call) parts.push(`[tool-call] ${describeToolCall(call)}\n`);
    } else if (e.text.trim()) {
      // codex opens each reasoning headline with a blank line; on a marker
      // line that is only noise.
      parts.push(
        e.type === "reasoning"
          ? `${REASONING_MARKER} ${e.text.trimStart()}\n`
          : `< ${e.text}\n`,
      );
    }
  }
  return parts.join("");
}

function callsById(
  calls: readonly CapturedToolCall[],
): Map<string, CapturedToolCall> {
  return new Map(calls.map((t) => [t.toolCallId, t]));
}

export function describeToolCall(t: CapturedToolCall): string {
  const sub = t.rawInput?.subagent_type;
  if (typeof sub === "string" && sub.length > 0) {
    return `subagent dispatch -> ${sub} (via Task/Agent tool): ${
      JSON.stringify(t.rawInput ?? {})
    }\n${indentBlock(describeDispatchResult(t.resultText))}`;
  }
  const kind = t.kind ? ` [kind=${t.kind}]` : "";
  return `${t.title}${kind}: ${JSON.stringify(t.rawInput ?? {})}`;
}

/** Cap on the dispatch result carried into the trace, in characters. */
const DISPATCH_RESULT_LIMIT = 4000;

/**
 * Renders what a dispatch RETURNED, so a judge can check a quotation against
 * its source. Only dispatches carry their result into the trace: every tool
 * call doing so would bury the trace under file contents, and the dispatch is
 * where the question "did the agent quote what came back, or write it itself?"
 * is actually asked.
 */
export function describeDispatchResult(resultText?: string): string {
  if (!resultText) {
    return "-> returned: (no result payload captured for this dispatch)";
  }
  const clipped = resultText.length > DISPATCH_RESULT_LIMIT
    ? `${resultText.slice(0, DISPATCH_RESULT_LIMIT)}\n… [truncated ${
      resultText.length - DISPATCH_RESULT_LIMIT
    } chars]`
    : resultText;
  return `-> returned:\n${clipped}`;
}

/** Indents a block so it reads as belonging to the line above it. */
function indentBlock(text: string): string {
  return text.split("\n").map((l) => `               ${l}`).join("\n");
}
