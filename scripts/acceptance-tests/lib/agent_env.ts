/**
 * Launch environment for the agent under test.
 *
 * Codex reads its reasoning effort and model from `~/.codex/config.toml`, so an
 * un-pinned run would inherit whatever the maintainer's machine happens to set
 * (this host: `model_reasoning_effort = "xhigh"`, `model = "gpt-5.6-sol"`) and
 * two runs days apart could differ by effort alone. `CODEX_CONFIG` is the ACP
 * bridge's documented override: a JSON object merged into the Codex session
 * config, which wins over the file. Shared by the acceptance runner and the
 * SWE-bench runner so both pin the same way.
 */
export function codexAgentEnv(
  effort: string,
  model: string,
  extra: Record<string, unknown> = {},
): Record<string, string> {
  return {
    CODEX_CONFIG: JSON.stringify({
      model_reasoning_effort: effort,
      model,
      ...extra,
    }),
  };
}

/**
 * Developer instruction for the codex agent under test: ask in the reply, not
 * through `request_user_input_async`.
 *
 * [REF:fr:accept.acp | FR-ACCEPT.ACP] — codex 0.159 offers that tool by
 * default. It returns `{"accepted":true}` at once and expects the answer as a
 * later `AsyncQuestionReply` input, which codex-acp 2.0.1 does not implement:
 * no `elicitation/create` reaches the client even when it declares form
 * support (probe 2026-10-07). The agent then sleeps, gives up and goes on
 * without the answer, and the simulated user never gets a turn —
 * `write-prd-basic` failed that way on 2026-10-07. A question in the reply is
 * one the `UserEmulator` answers in the next turn.
 */
export const CODEX_NO_ASYNC_QUESTIONS =
  "Do not call the `request_user_input_async` tool: in this environment its " +
  "answer never arrives. When you need information from the user, ask in " +
  "your reply and end your turn; the user answers in the next message.";

/**
 * Thinking budget for the claude models that take one (Haiku 4.5; on models
 * with adaptive reasoning the level in `claudeEffortLevelEnv` decides).
 *
 * `@agentclientprotocol/claude-agent-acp` reads `MAX_THINKING_TOKENS` and
 * translates it into the SDK's `thinking` option: `0` disables thinking, any
 * positive integer enables it with that budget, and anything else is ignored
 * with a warning.
 *
 * The budgets are Claude Code's own published tiers — 4000 for `think`, 10000
 * for `think hard`, 31999 for `ultrathink` — so a run pinned at an effort gets
 * the same budget a person would get by typing that phrase. `xhigh` shares the
 * ceiling with `high` because the bridge caps there; it is listed so the same
 * `agent_effort` value configures either arm instead of failing on one.
 */
export const CLAUDE_THINKING_BUDGET: Readonly<Record<string, number>> = {
  none: 0,
  low: 4000,
  medium: 10000,
  high: 31999,
  xhigh: 31999,
};

/**
 * Claude's thinking budget for a pinned reasoning effort. The SWE-rebench
 * runner calls it too, so the effort level lives in `claudeEffortLevelEnv`.
 *
 * Throws on an unknown effort rather than falling back to a default: a silent
 * fallback would report an effort the run never used, and the cache key records
 * the configured word, not the budget actually spent.
 */
export function claudeAgentEnv(effort: string): Record<string, string> {
  const budget = CLAUDE_THINKING_BUDGET[effort];
  if (budget === undefined) {
    throw new Error(
      `Unknown agent effort "${effort}" for the claude arm. ` +
        `Accepted: ${Object.keys(CLAUDE_THINKING_BUDGET).join(", ")}.`,
    );
  }
  return { MAX_THINKING_TOKENS: String(budget) };
}

/**
 * Claude's effort level, in the variable Claude Code reads.
 *
 * Sonnet 5 and later always use adaptive reasoning and ignore the thinking
 * budget, so without this variable the CLI runs at its own default whatever
 * `agent_effort` says. The variable outranks the `effort:` of skills and
 * subagents: every call of the session runs at the configured level.
 *
 * `none` has no level of its own; `unset` makes the CLI send no level and
 * keeps a value exported in the launching shell from leaking in.
 */
export function claudeEffortLevelEnv(effort: string): Record<string, string> {
  return { CLAUDE_CODE_EFFORT_LEVEL: effort === "none" ? "unset" : effort };
}

/**
 * Adapter env plus the IDE-specific model/effort pin.
 *
 * Codex takes both through `CODEX_CONFIG`, together with the instruction to
 * ask in the reply (`CODEX_NO_ASYNC_QUESTIONS`); claude takes the model through
 * `ANTHROPIC_MODEL` (set by `AcpAgent`) and the effort through
 * `CLAUDE_CODE_EFFORT_LEVEL` plus the thinking budget here. Cursor and opencode
 * expose no effort knob, so their env is passed through untouched.
 */
export function agentLaunchEnv(opts: {
  ide: string;
  model: string;
  effort: string;
  base: Record<string, string>;
}): Record<string, string> {
  switch (opts.ide) {
    case "codex":
      return {
        ...opts.base,
        ...codexAgentEnv(opts.effort, opts.model, {
          developer_instructions: CODEX_NO_ASYNC_QUESTIONS,
        }),
      };
    case "claude":
      return {
        ...opts.base,
        ...claudeAgentEnv(opts.effort),
        ...claudeEffortLevelEnv(opts.effort),
      };
    default:
      return { ...opts.base };
  }
}
