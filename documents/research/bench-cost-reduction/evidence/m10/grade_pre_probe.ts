// NOT RUN. Grades the rebuilt pre-review patches ($0 LLM, Docker only). Run from the repo root:
//   deno run -A --config deno.json <this file>
import { gradePool2Predictions } from "/private/tmp/claude-501/s/019009806038/scratchpad/probe/scripts/benchmark/pool2_measure.ts";
const here = new URL(".", import.meta.url).pathname;
const expected: Record<number, Record<string, boolean>> = {
  1: { "nesquena__hermes-webui-1818": true, "pdm-project__pdm-3759": true, "graphistry__pygraphistry-1277": false, "celestoai__smolvm-172": false },
  2: { "nesquena__hermes-webui-1818": false, "schemathesis__schemathesis-3778": true, "zarr-developers__virtualizarr-979": true },
  3: { "agronholm__anyio-1134": false, "celestoai__smolvm-172": false, "zarr-developers__virtualizarr-979": true, "schemathesis__schemathesis-3933": false },
};
for (const rep of [1, 2, 3]) {
  const got = await gradePool2Predictions(`${here}pre_rep${rep}.jsonl`, "2026_03", `probe-pre-review-rep${rep}`, Deno.cwd(), "flowai");
  for (const [id, was] of Object.entries(expected[rep])) {
    console.log(`rep${rep} ${id} with-review=${was} without=${got.has(id)} ${was === got.has(id) ? "same" : "FLIP"}`);
  }
}
