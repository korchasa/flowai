import { assertEquals } from "@std/assert";
import { join } from "@std/path";
import {
  allowedTriggerDirs,
  requiredTriggerDirs,
  validateAllTriggerCoverage,
  validateNoPositiveTrigger,
  validateSkillTriggerCoverage,
} from "./check-trigger-coverage.ts";

/** Creates `<skillDir>/acceptance-tests/<name>/mod.ts` for each name. */
async function writeScenarios(
  skillDir: string,
  names: string[],
): Promise<void> {
  for (const name of names) {
    const dir = join(skillDir, "acceptance-tests", name);
    await Deno.mkdir(dir, { recursive: true });
    await Deno.writeTextFile(join(dir, "mod.ts"), "// stub\n");
  }
}

async function withTmp(fn: (tmp: string) => Promise<void>): Promise<void> {
  const tmp = await Deno.makeTempDir();
  try {
    await fn(tmp);
  } finally {
    await Deno.remove(tmp, { recursive: true });
  }
}

Deno.test("requiredTriggerDirs is the positive trigger only", () => {
  assertEquals(requiredTriggerDirs(), ["trigger-pos-1"]);
});

Deno.test("allowedTriggerDirs lists the positive and the two optional negatives in order", () => {
  assertEquals(allowedTriggerDirs(), [
    "trigger-pos-1",
    "trigger-adj-1",
    "trigger-false-1",
  ]);
});

Deno.test("validateSkillTriggerCoverage: positive plus both negatives returns no errors", async () => {
  await withTmp(async (tmp) => {
    await writeScenarios(tmp, allowedTriggerDirs());
    assertEquals(await validateSkillTriggerCoverage("core", "foo", tmp), []);
  });
});

Deno.test("validateSkillTriggerCoverage: positive alone is enough — negatives are optional", async () => {
  await withTmp(async (tmp) => {
    await writeScenarios(tmp, ["trigger-pos-1"]);
    assertEquals(await validateSkillTriggerCoverage("core", "foo", tmp), []);
  });
});

Deno.test("validateSkillTriggerCoverage: positive with one negative returns no errors", async () => {
  await withTmp(async (tmp) => {
    await writeScenarios(tmp, ["trigger-pos-1", "trigger-adj-1"]);
    assertEquals(await validateSkillTriggerCoverage("core", "foo", tmp), []);
  });
});

Deno.test("validateSkillTriggerCoverage: missing positive is reported even when negatives exist", async () => {
  await withTmp(async (tmp) => {
    await writeScenarios(tmp, ["trigger-adj-1", "trigger-false-1"]);
    const errors = await validateSkillTriggerCoverage("core", "foo", tmp);
    assertEquals(errors.length, 1);
    assertEquals(errors[0].missing, "trigger-pos-1");
    assertEquals(errors[0].pack, "core");
    assertEquals(errors[0].skill, "foo");
  });
});

Deno.test("validateSkillTriggerCoverage: a trigger dir without mod.ts is reported, required or optional", async () => {
  await withTmp(async (tmp) => {
    for (const dir of allowedTriggerDirs()) {
      await Deno.mkdir(join(tmp, "acceptance-tests", dir), { recursive: true });
    }
    const errors = await validateSkillTriggerCoverage("core", "foo", tmp);
    assertEquals(errors.map((e) => e.missing).sort(), [
      "trigger-adj-1",
      "trigger-false-1",
      "trigger-pos-1",
    ]);
  });
});

Deno.test("validateSkillTriggerCoverage: misnamed and second-index trigger dirs are reported", async () => {
  await withTmp(async (tmp) => {
    await writeScenarios(tmp, [
      "trigger-pos-1",
      "trigger-extra-1",
      "trigger-adj-2",
      "trigger-false-3",
    ]);
    const errors = await validateSkillTriggerCoverage("core", "foo", tmp);
    assertEquals(errors.map((e) => e.missing).sort(), [
      "trigger-adj-2",
      "trigger-extra-1",
      "trigger-false-3",
    ]);
  });
});

Deno.test("validateAllTriggerCoverage: real framework dir has zero errors", async () => {
  assertEquals(await validateAllTriggerCoverage("framework"), []);
});

Deno.test("validateAllTriggerCoverage: non-existent dir returns empty", async () => {
  const errors = await validateAllTriggerCoverage(
    "/tmp/non-existent-fw-dir-99999",
  );
  assertEquals(errors, []);
});

Deno.test("validateAllTriggerCoverage: tmp framework with one complete + one incomplete skill", async () => {
  await withTmp(async (tmp) => {
    const fw = join(tmp, "framework");
    await writeScenarios(join(fw, "core", "skills", "complete"), [
      "trigger-pos-1",
    ]);
    await Deno.mkdir(join(fw, "core", "skills", "incomplete"), {
      recursive: true,
    });

    const errors = await validateAllTriggerCoverage(fw);
    // Only the missing positive of the incomplete skill; negatives are optional.
    assertEquals(errors.length, 1);
    assertEquals(errors[0].skill, "incomplete");
    assertEquals(errors[0].missing, "trigger-pos-1");
  });
});

Deno.test("validateAllTriggerCoverage: scans unprefixed skill directories", async () => {
  await withTmp(async (tmp) => {
    const fw = join(tmp, "framework");
    await Deno.mkdir(join(fw, "core", "skills", "not-a-skill"), {
      recursive: true,
    });
    const errors = await validateAllTriggerCoverage(fw);
    assertEquals(errors.length, 1);
    assertEquals(errors[0].skill, "not-a-skill");
  });
});

const EVIDENCE =
  "Three sweeps of three runs on 2026-08-19/20, nine raw sessions, zero tool calls in every one — the agent answers unaided.";

Deno.test("validateNoPositiveTrigger accepts an evidenced declaration on a positive trigger", () => {
  assertEquals(
    validateNoPositiveTrigger(
      "framework/engineering/skills/x/acceptance-tests/trigger-pos-1/mod.ts",
      `  noPositiveTrigger = "${EVIDENCE}";`,
    ),
    [],
  );
});

Deno.test("validateNoPositiveTrigger rejects the hatch on anything but a positive trigger — a failing adjacent scenario is a defect, not a trigger to retire", () => {
  const out = validateNoPositiveTrigger(
    "framework/engineering/skills/x/acceptance-tests/trigger-adj-1/mod.ts",
    `  noPositiveTrigger = "${EVIDENCE}";`,
  );
  assertEquals(out.length, 1);
});

Deno.test("validateNoPositiveTrigger rejects a label with no evidence behind it", () => {
  const out = validateNoPositiveTrigger(
    "framework/engineering/skills/x/acceptance-tests/trigger-pos-1/mod.ts",
    '  noPositiveTrigger = "model does it unaided";',
  );
  assertEquals(out.length, 1);
});

Deno.test("validateNoPositiveTrigger stays silent on a scenario that does not use it", () => {
  assertEquals(
    validateNoPositiveTrigger(
      "framework/engineering/skills/x/acceptance-tests/trigger-pos-1/mod.ts",
      '  userQuery = "write me a prompt";',
    ),
    [],
  );
});
