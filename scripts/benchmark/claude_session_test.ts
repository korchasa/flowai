import { assertEquals, assertThrows } from "@std/assert";
import {
  claudeSessionEnv,
  claudeSessionMeta,
  contextProfileFor,
  resolveCacheTtl,
} from "./claude_session.ts";

Deno.test("claudeSessionMeta: effort and the unused tools travel in the session options", () => {
  assertEquals(claudeSessionMeta("medium"), {
    claudeCode: {
      options: {
        effort: "medium",
        disallowedTools: ["ReportFindings", "ListAgents"],
      },
    },
  });
});

Deno.test("claudeSessionMeta: a level Claude Code does not have is refused", () => {
  assertThrows(() => claudeSessionMeta("none"), Error, "none");
});

Deno.test("claudeSessionEnv: context trimmed, cache lifetime set, stray effort neutralised", () => {
  assertEquals(claudeSessionEnv("5m"), {
    // Empty, not "unset": `unset` would drop the session's own level too.
    CLAUDE_CODE_EFFORT_LEVEL: "",
    CLAUDE_CODE_DISABLE_WORKFLOWS: "1",
    CLAUDE_CODE_DISABLE_AUTO_MEMORY: "1",
    CLAUDE_CODE_PROMPT_CACHE_TTL: "5m",
  });
  assertEquals(claudeSessionEnv("1h").CLAUDE_CODE_PROMPT_CACHE_TTL, "1h");
});

Deno.test("resolveCacheTtl: the arms have different defaults, an explicit value wins", () => {
  assertEquals(resolveCacheTtl("claude", "baseline"), "5m");
  assertEquals(resolveCacheTtl("claude", "flowai"), "1h");
  assertEquals(resolveCacheTtl("claude", "flowai", "5m"), "5m");
  assertThrows(() => resolveCacheTtl("claude", "flowai", "10m"), Error, "10m");
});

Deno.test("resolveCacheTtl: codex has no such setting, so asking for one is an error", () => {
  assertEquals(resolveCacheTtl("codex", "baseline"), undefined);
  assertThrows(
    () => resolveCacheTtl("codex", "baseline", "5m"),
    Error,
    "codex",
  );
});

Deno.test("contextProfileFor: claude sessions are lean, codex names nothing", () => {
  assertEquals(contextProfileFor("claude"), "lean");
  assertEquals(contextProfileFor("codex"), undefined);
});
