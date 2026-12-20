import { assertEquals, assertThrows } from "@std/assert";
import { applyArmQueries, parseArm } from "./experiment_arm.ts";

Deno.test("parseArm resolves a relative instruction path against the arm dir", () => {
  const arm = parseArm(
    JSON.stringify({
      excludeSkills: ["ship"],
      userInstructions: "instruction.md",
      queries: { a: "plain words" },
    }),
    "/exp",
  );
  assertEquals(arm.excludeSkills, ["ship"]);
  assertEquals(arm.userInstructions, "/exp/instruction.md");
  assertEquals(arm.queries, { a: "plain words" });
});

Deno.test("parseArm rejects an unknown key", () => {
  assertThrows(
    () => parseArm(`{"excludeSkill": []}`, "/exp"),
    Error,
    "unknown key",
  );
});

Deno.test("applyArmQueries replaces only the named scenarios and leaves the originals intact", () => {
  const a = { id: "a", userQuery: "/ship x" };
  const b = { id: "b", userQuery: "/ship y" };
  const out = applyArmQueries([a, b], {
    excludeSkills: [],
    queries: { a: "take x all the way" },
  });
  assertEquals(out.map((s) => s.userQuery), ["take x all the way", "/ship y"]);
  assertEquals(a.userQuery, "/ship x");
  assertEquals(out[1], b);
});

Deno.test("applyArmQueries is a no-op without an arm", () => {
  const s = [{ id: "a", userQuery: "q" }];
  assertEquals(applyArmQueries(s, null), s);
});
