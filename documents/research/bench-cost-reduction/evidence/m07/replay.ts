// LIVE: replays recorded emulator prompts against a candidate model over the harness's own transport.
// deno run -A --config <repo>/deno.json replay.ts --model claude-haiku-5-5 --repeat 3 --out haiku.jsonl [--subset all|control|gates|smoke] [--concurrency 6] [--cache]
import { parseArgs } from "jsr:@std/cli@^1.0.28/parse-args";
import { chatCompletion, closeJudgeSessions } from "@acceptance-tests/judge_transport.ts";
import type { LLMMessage } from "@acceptance-tests/types.ts";

interface Item {
  id: string;
  arm: string;
  seq: number;
  stratum: string;
  contested: boolean;
  campaign: boolean;
  messages: LLMMessage[];
}
const a = parseArgs(Deno.args, {
  string: ["model", "effort", "repeat", "out", "subset", "concurrency"],
  boolean: ["cache"],
  default: { effort: "medium", repeat: "1", subset: "all", concurrency: "6" },
});
if (!a.model || !a.out) throw new Error("--model and --out are required");
const all: Item[] = (await Deno.readTextFile(new URL("./replay.jsonl", import.meta.url)))
  .trim().split("\n").map((l) => JSON.parse(l));
const subsets: Record<string, (i: Item) => boolean> = {
  all: () => true,
  control: (i) => i.stratum !== "routine" || (i.contested && i.campaign && i.arm === "flowai" && i.seq === 0),
  gates: (i) => i.arm === "flowai" && i.seq === 0,
  smoke: (i) => i.id.startsWith("challenge/bare"),
};
const pick = subsets[a.subset];
if (!pick) throw new Error(`unknown --subset ${a.subset}`);
const jobs = Array.from({ length: Number(a.repeat) }, (_, r) => all.filter(pick).map((item) => ({ item, r }))).flat();
const out = await Deno.open(a.out, { create: true, append: true });
let next = 0, done = 0;
async function worker() {
  while (next < jobs.length) {
    const { item, r } = jobs[next++];
    const t0 = Date.now();
    let row: Record<string, unknown>;
    try {
      const res = await chatCompletion(item.messages, {
        model: a.model!,
        effort: a.effort,
        env: a.cache ? {} : { DISABLE_PROMPT_CACHING: "1" },
      });
      row = { reply: res.content, usage: res.usage };
    } catch (e) {
      row = { error: e instanceof Error ? e.message : String(e) };
    }
    const line = JSON.stringify({ id: item.id, r, model: a.model, effort: a.effort, ms: Date.now() - t0, ...row }) + "\n";
    await out.write(new TextEncoder().encode(line));
    if (++done % 20 === 0) console.log(`${done}/${jobs.length}`);
  }
}
await Promise.all(Array.from({ length: Number(a.concurrency) }, worker));
out.close();
await closeJudgeSessions();
console.log(`done ${done} -> ${a.out}`);
