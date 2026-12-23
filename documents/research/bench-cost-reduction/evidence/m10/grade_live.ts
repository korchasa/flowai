import { gradePool2Predictions } from "../probe/scripts/benchmark/pool2_measure.ts";
const L = "/private/tmp/claude-501/s/019009806038/scratchpad/live";
for (const a of Deno.args) {
  const [c, rep = "rep1"] = a.split("/");
  const arm = c.split("-")[1];
  const p = `${L}/${c}/${rep}/${arm}.jsonl`;
  const ids = (await Deno.readTextFile(p)).trim().split("\n").map((l) => JSON.parse(l));
  const got = await gradePool2Predictions(p, "2026_03", `probe-live-${c}-${rep}`, Deno.cwd(), arm);
  for (const r of ids) console.log(`VERDICT ${c}/${rep} ${r.instance_id} resolved=${got.has(r.instance_id)} patch=${(r.model_patch ?? "").length}`);
}
