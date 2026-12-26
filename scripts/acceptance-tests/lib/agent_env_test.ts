import { assertEquals, assertThrows } from "@std/assert";
import {
  agentLaunchEnv,
  agentSessionMeta,
  CLAUDE_THINKING_BUDGET,
  claudeAgentEnv,
  codexAgentEnv,
} from "./agent_env.ts";

Deno.test("codexAgentEnv: pins effort AND model into the bridge session config", () => {
  const cfg = JSON.parse(codexAgentEnv("high", "gpt-5.6-sol").CODEX_CONFIG);
  assertEquals(cfg, { model_reasoning_effort: "high", model: "gpt-5.6-sol" });
});

Deno.test("agentLaunchEnv: a codex session carries CODEX_CONFIG on top of the adapter env", () => {
  const env = agentLaunchEnv({
    ide: "codex",
    model: "gpt-5.6-terra",
    effort: "medium",
    base: { HOME: "/tmp/h", CODEX_HOME: "/tmp/h/.codex" },
  });
  assertEquals(env.HOME, "/tmp/h");
  assertEquals(env.CODEX_HOME, "/tmp/h/.codex");
  const cfg = JSON.parse(env.CODEX_CONFIG);
  assertEquals(cfg.model_reasoning_effort, "medium");
  assertEquals(cfg.model, "gpt-5.6-terra");
});

Deno.test("agentLaunchEnv: a codex session forbids the async question tool", () => {
  const env = agentLaunchEnv({
    ide: "codex",
    model: "gpt-6-luna",
    effort: "medium",
    base: {},
  });
  const instructions = JSON.parse(env.CODEX_CONFIG).developer_instructions;
  assertEquals(typeof instructions, "string");
  assertEquals(instructions.includes("request_user_input_async"), true);
});

Deno.test("claudeAgentEnv: maps each effort onto a thinking-token budget", () => {
  assertEquals(claudeAgentEnv("low").MAX_THINKING_TOKENS, "4000");
  assertEquals(claudeAgentEnv("medium").MAX_THINKING_TOKENS, "10000");
  assertEquals(claudeAgentEnv("high").MAX_THINKING_TOKENS, "31999");
  // Every effort the codex arm accepts must also resolve here, or the same
  // config value would pin one arm and be silently dropped by the other.
  for (const effort of ["low", "medium", "high", "xhigh"]) {
    assertEquals(typeof CLAUDE_THINKING_BUDGET[effort], "number");
  }
});

Deno.test("claudeAgentEnv: effort `none` disables thinking outright", () => {
  assertEquals(claudeAgentEnv("none").MAX_THINKING_TOKENS, "0");
});

Deno.test("claudeAgentEnv: an unknown effort throws and names the accepted values", () => {
  const err = assertThrows(() => claudeAgentEnv("turbo"), Error);
  const msg = (err as Error).message;
  assertEquals(msg.includes("turbo"), true, msg);
  assertEquals(msg.includes("medium"), true, msg);
});

Deno.test("agentLaunchEnv: a claude session carries MAX_THINKING_TOKENS on top of the adapter env", () => {
  const env = agentLaunchEnv({
    ide: "claude",
    model: "claude-haiku-4-5",
    effort: "medium",
    base: { HOME: "/tmp/h", CLAUDE_CONFIG_DIR: "/tmp/h/.claude" },
  });
  assertEquals(env.HOME, "/tmp/h");
  assertEquals(env.CLAUDE_CONFIG_DIR, "/tmp/h/.claude");
  assertEquals(env.MAX_THINKING_TOKENS, "10000");
  // The codex pin must not leak onto the claude arm.
  assertEquals(env.CODEX_CONFIG, undefined);
});

// Until 2026-12-26 the level went into `CLAUDE_CODE_EFFORT_LEVEL`, which outranks
// the `effort:` of skills and subagents: `ship` declares `high` and was measured
// at the config's `medium`, an operating point no user of the skill gets.
Deno.test("agentLaunchEnv: a claude session leaves the effort variable empty", () => {
  const launch = (effort: string) =>
    agentLaunchEnv({
      ide: "claude",
      model: "claude-sonnet-5-5",
      effort,
      base: { HOME: "/tmp/h", CLAUDE_CODE_EFFORT_LEVEL: "max" },
    });
  for (const effort of ["low", "medium", "high", "xhigh"]) {
    // Present and empty: a value exported in the launching shell must not leak.
    assertEquals(launch(effort).CLAUDE_CODE_EFFORT_LEVEL, "");
  }
  // `none` is not a level the CLI knows; `unset` makes it send no level.
  assertEquals(launch("none").CLAUDE_CODE_EFFORT_LEVEL, "unset");
  assertThrows(() => launch("turbo"), Error, "turbo");
});

Deno.test("agentSessionMeta: a claude session carries the configured effort level", () => {
  for (const effort of ["low", "medium", "high", "xhigh"]) {
    assertEquals(agentSessionMeta("claude", effort), {
      claudeCode: { options: { effort } },
    });
  }
  assertEquals(agentSessionMeta("claude", "none"), undefined);
});

Deno.test("agentSessionMeta: other IDEs get no session options", () => {
  assertEquals(agentSessionMeta("codex", "medium"), undefined);
  assertEquals(agentSessionMeta("cursor", "medium"), undefined);
});

Deno.test("agentLaunchEnv: other IDEs get the adapter env untouched", () => {
  const env = agentLaunchEnv({
    ide: "cursor",
    model: "gemini-3-flash",
    effort: "medium",
    base: { HOME: "/tmp/h" },
  });
  assertEquals(env, { HOME: "/tmp/h" });
});
