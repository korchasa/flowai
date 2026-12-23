import { assertEquals, assertThrows } from "@std/assert";
import { join } from "@std/path";
import {
  type Cell,
  type CellKey,
  CELLS_ROOT,
  readCell,
  type TaskRecord,
} from "./cells.ts";
import { signFlipP, stopRule } from "./stop_rule.ts";

const IDS = ["a", "b", "c", "d", "e", "f", "g"];

/** One string per rep, one character per instance: `1` solved, `0` not. */
function cell(arm: string, reps: string[], key: Partial<CellKey> = {}): Cell {
  const tasks: TaskRecord[] = reps.flatMap((solves, r) =>
    [...solves].map((s, i) => ({
      rep: r + 1,
      instanceId: IDS[i],
      status: "measured" as const,
      verdict: { resolved: s === "1" } as TaskRecord["verdict"],
    }))
  );
  return {
    header: {
      key: {
        ide: "claude",
        arm,
        framework: arm === "flowai" ? "abc" : null,
        model: "m",
        effort: "medium",
        ...key,
      },
      taskSet: { ids: IDS },
    } as Cell["header"],
    tasks,
  };
}
const BASE = cell("baseline", ["0000000", "0000000"]);

Deno.test("signFlipP: exact two-sided probability over the instances", () => {
  assertEquals(signFlipP([1, 1, 1, 1, 1, 1]), 2 / 64);
  assertEquals(signFlipP([1, -1]), 1);
  assertEquals(signFlipP([0, 0, 0]), 1);
});

Deno.test("stopRule: after repetition 1 a lead of one solve is not enough", () => {
  const one = stopRule(BASE, cell("flowai", ["1000000"]));
  assertEquals([one.lead, one.verdict], [1, "no-improvement"]);
  const two = stopRule(BASE, cell("flowai", ["1100000"]));
  assertEquals([two.lead, two.verdict], [2, "continue"]);
});

Deno.test("stopRule: repetition 2 always ends the campaign", () => {
  const at = (reps: string[], base = BASE) =>
    stopRule(base, cell("flowai", reps)).verdict;
  assertEquals(at(["1111111", "1111111"]), "better");
  assertEquals(at(["1100000", "1000000"]), "no-difference");
  assertEquals(
    at(["0000000", "0000000"], cell("baseline", ["1111111"])),
    "worse",
  );
});

Deno.test("stopRule: replays the decision the October campaign would have got", async () => {
  const load = async (arm: string) => {
    for await (const e of Deno.readDir(CELLS_ROOT)) {
      if (e.name.startsWith(`claude-${arm}-`) && e.name.includes("-high-")) {
        return await readCell(join(CELLS_ROOT, e.name));
      }
    }
    throw new Error(`no recorded claude ${arm} cell`);
  };
  const [base, flow] = [await load("baseline"), await load("flowai")];
  const rounded = (reps?: number) => {
    const d = stopRule(base, flow, reps);
    return [d.reps, d.lead.toFixed(2), d.p.toFixed(3), d.verdict];
  };
  assertEquals(rounded(1), [1, "1.33", "0.625", "continue"]);
  assertEquals(rounded(2), [2, "0.83", "0.563", "no-difference"]);
  assertEquals(rounded(), [3, "0.00", "1.000", "no-difference"]);
});

Deno.test("stopRule: refuses data that cannot carry a decision", () => {
  const flow = cell("flowai", ["1100000"]);
  const refuses = (f: Cell, why: string, b = BASE, reps?: number) =>
    assertThrows(() => stopRule(b, f, reps), Error, why);

  refuses({ ...flow, tasks: flow.tasks.slice(1) }, "missing or pending");
  const pending = structuredClone(flow);
  pending.tasks[0].status = "pending";
  refuses(pending, "missing or pending");
  const ungraded = structuredClone(flow);
  for (const t of ungraded.tasks) delete t.verdict;
  refuses(ungraded, "not graded");
  refuses({ ...flow, tasks: [] }, "no repetition");
  refuses(flow, "2", BASE, 2);

  const other = structuredClone(flow);
  other.header.taskSet.ids = [...IDS.slice(1), "z"];
  refuses(other, "task sets");
  refuses(cell("flowai", ["1100000"], { effort: "high" }), "effort");
  refuses(cell("flowai", ["1100000"], { model: "n" }), "model");
  refuses(
    cell("flowai", ["1100000"], { contextProfile: "lean" }),
    "contextProfile",
  );
  refuses(BASE, "flowai", flow);
});

Deno.test("stopRule: a capped session without a verdict counts as unsolved", () => {
  const flow = cell("flowai", ["1110000"]);
  delete flow.tasks[0].verdict;
  assertEquals(stopRule(BASE, flow).lead, 2);
});
