---
name: acceptance-tests-all
description: Run all framework acceptance tests. Default is sequential (single `deno task acceptance-tests`). Use `--parallel` for 5-subagent parallel mode. Triggers on "run all acceptance tests", "acceptance-tests all", "/acceptance-tests-all".
---

# Run All Acceptance Tests

## Workflow

### 1. Choose mode

- **Default (sequential)**: Run all acceptance tests in a single `deno task acceptance-tests` invocation.
- **Parallel** (when user says "parallel", "fast", or passes `--parallel`): Split across 5 subagents.

### 2a. Sequential mode (default)

Run all acceptance tests in one command:

```bash
deno task acceptance-tests
```

Report results as they appear. After completion, summarize pass/fail counts.

### 2b. Parallel mode

#### Discover scenarios

```bash
deno task acceptance-tests --list
```

The command prints one scenario id per line. When it exits non-zero, stop and report the scenario modules it names as not loaded: their scenarios would be missing from every batch.

#### Split into 5 batches

Distribute the listed scenario ids round-robin across 5 batches.

#### Launch 5 parallel subagents

For each batch N (1-5), launch an `acceptance-test-runner` subagent with this prompt template:

```
Run these acceptance test scenarios sequentially using deno task acceptance-tests.
For each scenario, run: deno task acceptance-tests --ids <scenario-id> --lock batch-N.lock
Scenarios: <comma-separated list of IDs in this batch>

IMPORTANT: Always pass --lock batch-N.lock to avoid lock conflicts with other parallel agents.

Run them one by one. After each scenario completes, report its result (PASS/FAIL, errors, warnings).
At the end, provide a summary of all scenarios in this batch.
```

Launch ALL 5 subagents in a SINGLE message (parallel Agent tool calls). Use `run_in_background: true` for each.

#### Status reporting

Wait for the subagents' completion messages instead of polling on a timer. Each time one finishes, tell the user:

- How many subagents have completed vs still running
- Results from completed subagents (if any)

### 3. Final report

After all 5 subagents have returned, compare the number of results with the number of ids `--list` printed. Name every id that has no result: a scenario that did not run is neither a pass nor a failure.

Compile results into a summary:

```
## Acceptance Test Results

- Total scenarios: N
- Without a result: N
- Passed: N
- Failed: N
- Errors: N
- Warnings: N

### Failed scenarios
- scenario-id: reason

### Scenarios without a result
- scenario-id
```

## Important notes

- The `acceptance-test-runner` agent is READ-ONLY. It runs acceptance tests but does not fix anything.
- Each `deno task acceptance-tests --ids <id>` runs a single scenario: `--ids` selects by exact id and rejects an unknown one. The `-f` flag matches a substring and may select several scenarios.
- Each subagent MUST use `--lock batch-N.lock` (where N is the batch number 1-5) to avoid lock conflicts between parallel agents.
