import { assertEquals, assertRejects } from "@std/assert";
import { join } from "@std/path";
import {
  appendVerdicts,
  readVerdicts,
  toVerdictRecord,
  type VerdictRecord,
} from "./verdicts.ts";
import { buildInfraErrorResult } from "./infra_abort.ts";
import type { BenchmarkResult } from "./types.ts";

function result(extra: Partial<BenchmarkResult>): BenchmarkResult {
  return {
    ...buildInfraErrorResult("s1", "m", "x", ""),
    infraError: undefined,
    ...extra,
  };
}

const META = { ide: "claude", inputsKey: "k1", run: "r1" };

Deno.test("toVerdictRecord: passed, failed with its checklist items, infrastructure fault", () => {
  const passed = toVerdictRecord(result({ success: true }), META);
  assertEquals([passed.verdict, passed.reason], ["passed", ""]);

  const failed = toVerdictRecord(
    result({
      success: false,
      errorsCount: 1,
      checklistResults: {
        a: { pass: true, reason: "fine" },
        b: { pass: false, reason: "no commit" },
      },
    }),
    META,
  );
  assertEquals([failed.verdict, failed.reason], ["failed", "b"]);

  const infra = toVerdictRecord(
    buildInfraErrorResult("s1", "m", "judge died\nstack", ""),
    META,
  );
  assertEquals([infra.verdict, infra.reason], ["infra", "judge died"]);
});

Deno.test("appendVerdicts/readVerdicts: lines add up across calls, an absent file is empty", async () => {
  const dir = await Deno.makeTempDir({ prefix: "verdicts-" });
  try {
    const path = join(dir, "sub", "verdicts.jsonl");
    assertEquals(await readVerdicts(path), []);
    const rec = (id: string): VerdictRecord => ({
      ...toVerdictRecord(result({ success: true }), META),
      scenarioId: id,
    });
    await appendVerdicts(path, [rec("a")]);
    await appendVerdicts(path, [rec("b"), rec("c")]);
    assertEquals((await readVerdicts(path)).map((r) => r.scenarioId), [
      "a",
      "b",
      "c",
    ]);
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("readVerdicts: a broken line is an error that names the file and the line", async () => {
  const dir = await Deno.makeTempDir({ prefix: "verdicts-" });
  try {
    const path = join(dir, "verdicts.jsonl");
    await Deno.writeTextFile(path, '{"scenarioId":"a"}\n{"scena');
    await assertRejects(() => readVerdicts(path), Error, `${path}:2`);
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});
