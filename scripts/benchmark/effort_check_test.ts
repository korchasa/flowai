import { assert, assertEquals } from "@std/assert";
import { join } from "@std/path";
import {
  declaredEfforts,
  effortMismatch,
  sessionEffortMismatch,
} from "./effort_check.ts";

const prompt = (text: string) =>
  JSON.stringify({ type: "user", message: { content: text } });
const command = (name: string) =>
  prompt(
    `<command-message>${name}</command-message>\n<command-name>/${name}</command-name>`,
  );
const call = (effort: string | null, tools: unknown[] = []) =>
  JSON.stringify({
    type: "assistant",
    effort,
    message: { model: "claude-sonnet-5-5", content: tools },
  });
const toolResult = JSON.stringify({
  type: "user",
  message: { content: [{ type: "tool_result", content: "ok" }] },
});
const log = (...lines: string[]) => lines.join("\n") + "\n";
const DECLARED = new Map([["plan", "high"]]);

Deno.test("effortMismatch: a skill's own level is right during its turn only", () => {
  assertEquals(
    effortMismatch(
      log(
        command("plan"),
        call("high"),
        toolResult,
        call("high"),
        command("implement"),
        call("medium"),
      ),
      "medium",
      DECLARED,
    ),
    null,
  );
  const leaked = effortMismatch(
    log(command("plan"), call("high"), command("implement"), call("high")),
    "medium",
    DECLARED,
  );
  assert(leaked?.includes("high") && leaked.includes("medium"), String(leaked));
});

Deno.test("effortMismatch: the October defect — asked for medium, ran at high", () => {
  assert(
    effortMismatch(log(prompt("fix it"), call("high")), "medium", new Map()),
  );
});

Deno.test("effortMismatch: a flattened skill level is a mismatch too", () => {
  // CLAUDE_CODE_EFFORT_LEVEL would run /plan at the campaign's level.
  assert(
    effortMismatch(log(command("plan"), call("medium")), "medium", DECLARED),
  );
});

Deno.test("effortMismatch: a skill the agent loads itself may raise the level mid-turn", () => {
  const load = { type: "tool_use", name: "Skill", input: { skill: "plan" } };
  assertEquals(
    effortMismatch(
      log(prompt("fix it"), call("medium", [load]), toolResult, call("high")),
      "medium",
      DECLARED,
    ),
    null,
  );
});

Deno.test("effortMismatch: a call without a recorded level cannot confirm the setting", () => {
  assert(
    effortMismatch(log(prompt("fix it"), call(null)), "medium", new Map()),
  );
});

Deno.test("effortMismatch: nothing to compare when the model was never called", () => {
  const synthetic = JSON.stringify({
    type: "assistant",
    message: { model: "<synthetic>", content: [] },
  });
  assertEquals(
    effortMismatch(log(prompt("fix it"), synthetic), "medium", new Map()),
    null,
  );
});

Deno.test("declaredEfforts: reads the level out of each installed skill", async () => {
  const dir = await Deno.makeTempDir();
  try {
    for (
      const [name, front] of [
        ["plan", "name: plan\neffort: high"],
        ["implement", "name: implement"],
      ]
    ) {
      await Deno.mkdir(join(dir, name));
      await Deno.writeTextFile(
        join(dir, name, "SKILL.md"),
        `---\n${front}\n---\neffort: low\n`,
      );
    }
    // A directory without SKILL.md is not a skill and hides no other one.
    await Deno.mkdir(join(dir, "assets"));
    assertEquals([...await declaredEfforts(dir)], [["plan", "high"]]);
    // The bare arm installs no skills at all.
    assertEquals((await declaredEfforts(join(dir, "absent"))).size, 0);
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("sessionEffortMismatch: reads the session's own transcript", async () => {
  const configDir = await Deno.makeTempDir();
  try {
    const store = join(configDir, "projects", "-sandbox");
    await Deno.mkdir(store, { recursive: true });
    await Deno.writeTextFile(
      join(store, "s1.jsonl"),
      log(prompt("fix it"), call("high")),
    );
    const at = (sessionId: string | null, requested: string) =>
      sessionEffortMismatch({
        configDir,
        skillsDir: join(configDir, "skills"),
        sessionId,
        requested,
      });
    assertEquals(await at("s1", "high"), null);
    assert(await at("s1", "medium"));
    assert((await at("gone", "high"))?.includes("no transcript"));
    assertEquals(await at(null, "high"), null, "the session never opened");
  } finally {
    await Deno.remove(configDir, { recursive: true });
  }
});
