/**
 * implements [FR-BENCH-SWE.SPEND](../../documents/requirements.md#fr-bench-swe.spend-cheaper-claude-sessions-that-ask-the-same-question-ancfrbench-swe-spend):
 * What a Claude Code bench session is launched with, identically in both arms
 * except for the cache lifetime, which changes the price and not the answer.
 */
import type { AcpIde } from "@acceptance-tests/acp/registry.ts";

/** Levels Claude Code accepts for a session. */
const CLAUDE_EFFORT_LEVELS = ["low", "medium", "high", "xhigh", "max"];

/**
 * Tools no recorded bench session ever called. `Workflow` is dropped through
 * its own environment switch; `ScheduleWakeup` stays, sessions do call it.
 */
const UNUSED_TOOLS = ["ReportFindings", "ListAgents"];

export type CacheTtl = "5m" | "1h";
const CACHE_TTLS: readonly string[] = ["5m", "1h"];

/**
 * implements [FR-BENCH-SWE.SYMMETRY](../../documents/requirements.md#fr-bench-swe.symmetry-one-human-emulator-for-both-arms-equal-human-availability-ancfrbench-swe-symmetry):
 * `_meta` of `session/new`. The effort is the SESSION's level: a skill or
 * subagent that declares its own level keeps it, as it does for a user.
 */
export function claudeSessionMeta(effort: string): Record<string, unknown> {
  if (!CLAUDE_EFFORT_LEVELS.includes(effort)) {
    throw new Error(
      `Claude Code has no effort level "${effort}". Accepted: ${
        CLAUDE_EFFORT_LEVELS.join(", ")
      }.`,
    );
  }
  return {
    claudeCode: { options: { effort, disallowedTools: [...UNUSED_TOOLS] } },
  };
}

/** Environment of the main agent, on top of the isolated home. */
export function claudeSessionEnv(ttl: CacheTtl): Record<string, string> {
  return {
    // A value exported in the launching shell would outrank the session's
    // level and every skill's own. Empty reads as absent (probe 2026-12-23).
    CLAUDE_CODE_EFFORT_LEVEL: "",
    CLAUDE_CODE_DISABLE_WORKFLOWS: "1",
    CLAUDE_CODE_DISABLE_AUTO_MEMORY: "1",
    CLAUDE_CODE_PROMPT_CACHE_TTL: ttl,
  };
}

/**
 * Cache lifetime of the main agent. A pause longer than 5 minutes — in
 * practice one long shell command — expires the whole context, and only the
 * flowai arm runs into it, so only that arm keeps the 1-hour default.
 */
export function resolveCacheTtl(
  ide: AcpIde,
  arm: "baseline" | "flowai",
  requested?: string,
): CacheTtl | undefined {
  if (ide !== "claude") {
    if (requested !== undefined) {
      throw new Error(`--cache-ttl applies to claude only, not to ${ide}`);
    }
    return undefined;
  }
  if (requested === undefined) return arm === "baseline" ? "5m" : "1h";
  if (!CACHE_TTLS.includes(requested)) {
    throw new Error(
      `--cache-ttl must be one of ${CACHE_TTLS.join(", ")}, got "${requested}"`,
    );
  }
  return requested as CacheTtl;
}

/** Name of the trimmed context in the cell key; undefined = the IDE's own. */
export function contextProfileFor(ide: AcpIde): string | undefined {
  return ide === "claude" ? "lean" : undefined;
}
