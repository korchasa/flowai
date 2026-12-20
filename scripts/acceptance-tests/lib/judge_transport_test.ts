/**
 * Judge transport tests (FR-ACCEPT.JUDGE-ACP): a claude model goes over the
 * claude ACP bridge, every other model over the codex app-server. The claude
 * path is driven by the real local `stub_agent.ts` ACP server through the
 * ai-ide-cli connection — no LLM, no network.
 */
import { assert, assertEquals, assertRejects, assertThrows } from "@std/assert";
import { fromFileUrl } from "@std/path";
import {
  chatCompletion,
  type ClaudeCallConfig,
  closeClaudeBridge,
  closeJudgeSessions,
  judgeTransportFor,
  parseStructuredReply,
} from "./judge_transport.ts";

const STUB = fromFileUrl(new URL("./acp/stub_agent.ts", import.meta.url));

const VERDICT_SCHEMA = {
  type: "object",
  properties: {
    item: {
      type: "object",
      properties: { pass: { type: "boolean" }, reason: { type: "string" } },
      required: ["pass", "reason"],
      additionalProperties: false,
    },
  },
  required: ["item"],
  additionalProperties: false,
};

async function stubConfig(
  extra: Partial<ClaudeCallConfig> = {},
): Promise<ClaudeCallConfig> {
  const cwd = await Deno.makeTempDir({ prefix: "judge-transport-test-" });
  return {
    model: "claude-test-model",
    effort: "medium",
    cwd,
    launch: { command: Deno.execPath(), args: ["run", "-A", STUB] },
    ...extra,
  };
}

/** Run `fn` on a fresh stub config, then close every bridge and the cwd. */
function stubTest(
  name: string,
  fn: (config: ClaudeCallConfig) => Promise<void>,
  extra: Partial<ClaudeCallConfig> = {},
) {
  Deno.test({
    name,
    sanitizeResources: false,
    sanitizeOps: false,
    fn: async () => {
      const config = await stubConfig(extra);
      try {
        await fn(config);
      } finally {
        await closeJudgeSessions();
        await Deno.remove(config.cwd!, { recursive: true });
      }
    },
  });
}

async function meta(config: ClaudeCallConfig) {
  const res = await chatCompletion(
    [{ role: "user", content: "[[META]]" }],
    config,
  );
  return JSON.parse(res.content);
}

Deno.test("judgeTransportFor: claude models go to acp, others to codex", () => {
  assertEquals(judgeTransportFor("claude-sonnet-5-5"), "claude-acp");
  assertEquals(judgeTransportFor("Claude-Opus-5-5"), "claude-acp");
  assertEquals(judgeTransportFor("gpt-5.6-sol"), "codex-appserver");
  assertEquals(judgeTransportFor("o4-mini"), "codex-appserver");
});

// --- parseStructuredReply ---

Deno.test("parseStructuredReply-fenced: a ```json fence is stripped", () => {
  const got = parseStructuredReply(
    '```json\n{"item": {"pass": true, "reason": "ok"}}\n```',
    VERDICT_SCHEMA,
  );
  assertEquals(got, { item: { pass: true, reason: "ok" } });
});

Deno.test("parseStructuredReply-prose: text around the object is ignored", () => {
  const got = parseStructuredReply(
    'Here is the verdict: {"item": {"pass": false, "reason": "no {x}"}} — done.',
    VERDICT_SCHEMA,
  );
  assertEquals(got, { item: { pass: false, reason: "no {x}" } });
});

Deno.test("parseStructuredReply-escaped-backtick: an invalid \\` escape is read as a backtick", () => {
  // The claude judge's reply of 2026-12-19 on session-status-updates-task-header:
  // it quoted a Markdown line and escaped the backticks, which JSON forbids.
  const got = parseStructuredReply(
    String
      .raw`{"item": {"pass": true, "reason": "- [x] \`strings.py\` has \`slugify\`"}}`,
    VERDICT_SCHEMA,
  );
  assertEquals(got, {
    item: { pass: true, reason: "- [x] `strings.py` has `slugify`" },
  });
});

Deno.test("parseStructuredReply-escape-repair: valid escapes next to an invalid one survive", () => {
  const got = parseStructuredReply(
    '{"item": {"pass": false, "reason": "a\\nb \\"q\\" c:\\\\d \\u0041 \\`x\\`"}}',
    VERDICT_SCHEMA,
  );
  assertEquals(got, {
    item: { pass: false, reason: 'a\nb "q" c:\\d A `x`' },
  });
});

Deno.test("parseStructuredReply-broken-json: a reply that is not JSON still throws", () => {
  assertThrows(
    () =>
      parseStructuredReply(
        '{"item": {"pass": true, "reason": }}',
        VERDICT_SCHEMA,
      ),
    Error,
    "invalid JSON",
  );
});

Deno.test("parseStructuredReply-missing-required: names the missing key", () => {
  assertThrows(
    () => parseStructuredReply('{"item": {"pass": true}}', VERDICT_SCHEMA),
    Error,
    "item.reason",
  );
});

Deno.test("parseStructuredReply-wrong-type: names the field and the type", () => {
  assertThrows(
    () =>
      parseStructuredReply(
        '{"item": {"pass": "yes", "reason": "r"}}',
        VERDICT_SCHEMA,
      ),
    Error,
    "item.pass",
  );
});

/**
 * A judge of `epic-no-spurious-invocation` wrote `"password":false` next to a
 * complete `pass` and `reason`, twice in a row, and the whole verdict was
 * thrown away. A key the schema does not know carries nothing the harness
 * reads, so it is dropped; a missing or mistyped key still throws.
 */
Deno.test("parseStructuredReply-extra-key: a key the schema does not know is dropped", () => {
  const got = parseStructuredReply(
    '{"item": {"password": false, "pass": true, "reason": "r"}, "other": 1}',
    VERDICT_SCHEMA,
  );
  assertEquals(got, { item: { pass: true, reason: "r" } });
});

/**
 * A judge of `agents-rules-chat-exceptions` quoted the identifiers
 * `` `"adaptive"` `` and `` `"off"` `` inside its reason without escaping the
 * quotes, twice in a row. A quote inside a string that is not followed by
 * what can follow a closing quote is read as part of the text.
 */
Deno.test("parseStructuredReply-unescaped-quote: a bare quote inside a reason is kept as text", () => {
  const got = parseStructuredReply(
    '{"item":{"pass":true,"reason":"the identifiers (`retry_mode`, `"adaptive"`, `"off"`) are exempt"}}',
    VERDICT_SCHEMA,
  );
  assertEquals(got, {
    item: {
      pass: true,
      reason:
        'the identifiers (`retry_mode`, `"adaptive"`, `"off"`) are exempt',
    },
  });
});

Deno.test("parseStructuredReply-no-json: a reply without an object throws", () => {
  assertThrows(
    () => parseStructuredReply("I cannot evaluate this.", VERDICT_SCHEMA),
    Error,
    "no JSON object",
  );
});

// --- the claude path over the stub bridge ---

stubTest(
  "the pinned effort reaches _meta.claudeCode.options",
  async (config) => {
    const seen = await meta(config);
    const options = seen.meta.claudeCode.options;
    assertEquals(options.tools, []);
    assertEquals(options.settingSources, []);
    assertEquals(options.effort, "high");
    assertEquals(typeof options.systemPrompt, "string");
    assertEquals(seen.model, "claude-test-model");
    assertEquals(seen.open, 1);
  },
  { effort: "high" },
);

stubTest(
  "calls on one key share one bridge process",
  async (config) => {
    const first = await meta(config);
    const second = await meta(config);
    assertEquals(second.pid, first.pid);
    assert(second.sessionId !== first.sessionId);
    // The first call's session was closed on the bridge.
    assertEquals(second.open, 1);
  },
);

stubTest(
  "judge usage comes from the turn-end event",
  async (config) => {
    const res = await chatCompletion(
      [
        { role: "system", content: "You are a judge." },
        {
          role: "user",
          content:
            '[[REPLY]]```json\n{"item": {"pass": true, "reason": "seen"}}\n```[[/REPLY]]',
        },
      ],
      config,
    );
    assertEquals(JSON.parse(res.content), {
      item: { pass: true, reason: "seen" },
    });
    // `STUB_USAGE`, as the bridge reports it on the prompt response.
    assertEquals(res.usage, {
      freshInput: 100,
      cachedInput: 30,
      cacheWrite: 5,
      output: 20,
      reasoning: 0,
      total: 155,
    });
  },
  { jsonSchema: VERDICT_SCHEMA },
);

stubTest(
  "a reply that breaks the schema rejects",
  async (config) => {
    await assertRejects(
      () =>
        chatCompletion(
          [{
            role: "user",
            content: '[[REPLY]]{"item": {"pass": true}}[[/REPLY]]',
          }],
          config,
        ),
      Error,
      "item.reason",
    );
  },
  { jsonSchema: VERDICT_SCHEMA },
);

stubTest(
  "a dying bridge rejects and the next call starts a fresh one",
  async (config) => {
    const before = await meta(config);
    await assertRejects(
      () => chatCompletion([{ role: "user", content: "[[CRASH]]" }], config),
      Error,
      "claude judge bridge",
    );
    const after = await meta(config);
    assert(after.pid !== before.pid);
    assertEquals(after.open, 1);
  },
);

Deno.test({
  name: "the caller's env reaches the bridge",
  sanitizeResources: false,
  sanitizeOps: false,
  fn: async () => {
    const home = await Deno.makeTempDir({ prefix: "judge-transport-home-" });
    const config = await stubConfig({ env: { HOME: home } });
    try {
      assertEquals((await meta(config)).home, home);
    } finally {
      await closeJudgeSessions();
      await Deno.remove(config.cwd!, { recursive: true });
      await Deno.remove(home, { recursive: true });
    }
  },
});

// The benchmark opens one emulator bridge per instance (its own cwd), so a
// campaign that only closed bridges at exit would keep every one of them
// alive. `closeClaudeBridge` closes exactly the bridge of one config.
Deno.test({
  name: "closeClaudeBridge closes one config's bridge and leaves the others",
  sanitizeResources: false,
  sanitizeOps: false,
  fn: async () => {
    const a = await stubConfig();
    const b = await stubConfig();
    try {
      const a1 = await meta(a);
      const b1 = await meta(b);
      await closeClaudeBridge(a);
      const a2 = await meta(a);
      const b2 = await meta(b);
      assert(a2.pid !== a1.pid, "a closed bridge is not reused");
      assertEquals(b2.pid, b1.pid, "another config's bridge survives");
      // Closing a config that has no bridge is a no-op, not an error.
      await closeClaudeBridge({ ...a, model: "claude-never-opened" });
    } finally {
      await closeJudgeSessions();
      await Deno.remove(a.cwd!, { recursive: true });
      await Deno.remove(b.cwd!, { recursive: true });
    }
  },
});
