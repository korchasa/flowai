# Benchmark Commands Reference

All commands run from the repo root. Requirements: FR-BENCH-SWE; design: SDS §3.22. CLI: `deno task benchmark <subcommand>` (`scripts/benchmark.ts`); `--help` on a subcommand is the authority on its options.

## Preconditions

- `deno task benchmark setup --rebench` — creates `.venv-rebench` with the pinned SWE-rebench grading fork. Needed once per machine; Docker must be running for grading.
- Live pool: `scripts/benchmark/pools/codex-terra-medium.json` (15 instances under `.pool`). It was selected for Codex `gpt-5.6-terra`, so a Claude campaign over it must say so in the report.

## Baseline to compare with

```sh
deno task benchmark cells-show
```

Lists every result cell under `scripts/benchmark/cells/` with resolved counts per rep. Reuse the `…-baseline-…` cell whose IDE, model, effort, session budget (`-t40m`), human emulator (`-e…`) and context profile (a trailing `-ctx-…`, or none) equal those of the flowai run. Per-instance verdicts are the rows of its `tasks.jsonl`; when an instance has several rows for one rep, the last one counts.

## Run one rep of the flowai arm

```sh
deno task benchmark pool2-run --arm flowai --rep 1 \
  --pool scripts/benchmark/pools/codex-terra-medium.json \
  --out scripts/benchmark/runs/<campaign> \
  > scripts/benchmark/runs/<campaign>.console.log 2>&1
```

- Defaults: Claude Code, `claude-sonnet-5-5`, effort `medium`, 4 concurrent sessions, a 40-minute session budget (`SESSION_BUDGET_MS` in `scripts/benchmark/run.ts`). Codex: `--ide codex --model <codex-model>`.
- `--instance <id>` (repeatable) restricts the run to a subset of the pool. Always keep `--pool`: without it the command runs every instance that passed the admission gate.
- Run it detached (`run_in_background`) and do NOT pipe it through `tail -N`.
- Resume: re-invoke the same command. It prints `<n> done, <m> pending` and runs only the pending ones; `HEALTH-ABORT`, `AUTH-FAIL` and `SETUP-FAIL` lines name the instances left pending.
- An `EFFORT-MISMATCH` line stops the batch: the transcript shows another effort level than the one asked for. Find out why before resuming, because every further session would be measured at the wrong level.
- A base dir belongs to one campaign. The command aborts when the IDE, model, effort, arm, context profile or framework tree differs from the recorded one, and a rep also when its `--cache-ttl` does: after an atom edit use a new `<campaign>`.

## Output layout

Under `scripts/benchmark/runs/<campaign>/rep<n>/`:

- `run-meta.json` — the rep's settings, including the dataset `split` and the grading `attempt`.
- `<arm>.jsonl` — predictions (`instance_id`, `model_name_or_path` = arm name, `model_patch`).
- `solves.json` — `{instance: resolved}`, written after grading.
- `<arm>/<instance>/<instance>.log` — the agent session transcript (root-cause source); `*.metrics.json`, `*.webaudit.json` and `*.peekaudit.json` sit next to it.
- `<arm>/<instance>/sandbox` — symlink to the post-run working tree under `$TMPDIR/flowai-bench/`; flowai plan task files land in `sandbox/documents/tasks/`.
- `<arm>/<instance>/bench-home` — symlink to the session's isolated home with the raw `.jsonl` transcript.

The run also writes its result cell to `scripts/benchmark/cells/<cell-id>/` (tracked in git); the console prints the path.

## Grade

`pool2-run` grades at the end of the rep. Grading ids have the form `pool2-<arm>-<ide>-<model>-<effort>-rep<n>`, without the `<arm>-` part for the baseline and with `-a<attempt>` appended from the second attempt on.

- Per-instance verdict: `logs/run_evaluation/<grading-id>/<arm>/<instance>/report.json` (`resolved`), test log next to it in `test_output.txt`.
- An empty patch is not graded and shows as `false` in `solves.json`; count it as `—`. Its cause is in the cell's `tasks.jsonl`.
- New behaviour works but an existing test broke: `deno task benchmark retro --run <grading-id>` separates these instances from plain misses, without an LLM.
- Cleanup: the grader drops `<arm>.<grading-id>.json` at the REPO ROOT — delete the ones this loop produced after collecting results.

## Gold patches and FAIL_TO_PASS

Needed in Phase 3 to compare `model_patch` against the reference. Dump once per campaign; take the split from `run-meta.json`:

```sh
.venv-rebench/bin/python - <<'EOF' > scripts/benchmark/runs/<campaign>/_gold.json
import json
from datasets import load_dataset
ds = load_dataset("nebius/SWE-rebench-leaderboard", split="2026_03")
ids = set(json.load(open("scripts/benchmark/pools/codex-terra-medium.json"))["pool"])
rows = {r["instance_id"]: {"patch": r["patch"], "test_patch": r["test_patch"],
        "FAIL_TO_PASS": r["FAIL_TO_PASS"]} for r in ds if r["instance_id"] in ids}
assert rows.keys() == ids, ids - rows.keys()
print(json.dumps(rows, indent=1))
EOF
```

Structural caveat for root-causing: FAIL_TO_PASS tests are injected by the gold `test_patch` and are ABSENT from the agent's sandbox — the agent can never run the real oracle. Self-authored tests passing therefore proves consistency with the agent's own reading, not correctness.
