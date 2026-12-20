# Acceptance Tests

Evidence-based agent evaluation infrastructure (run artifacts and config).

## Responsibility

- `runs/` — generated output (trace HTML, sandbox snapshots). Gitignored.
- `cache/` — per-scenario verdicts (`cache/<pack>/<scenario-id>/<ide>.json`). Local and gitignored, because the key hashes the whole runner and a clone inherits nothing. Cache hit → skip agent + judge. Managed by `scripts/acceptance-tests/lib/cache.ts`; CLI flags: `--no-cache`, `--refresh-cache`, `--cache-check`, `--cache-with-runs`.
- `config.json` — multi-IDE acceptance test configuration.
- `acceptance-tests.lock` — prevents concurrent acceptance test runs.

Scenario definitions live co-located with primitives:
`framework/<pack>/skills/<skill>/acceptance-tests/<scenario>/mod.ts`,
`framework/<pack>/agents/<agent>/acceptance-tests/<scenario>/mod.ts`,
`framework/<pack>/acceptance-tests/<scenario>/mod.ts` (pack-level).

## Key Decisions

- Scenarios are discovered dynamically via `walk()` over `framework/<pack>/{skills,agents,acceptance-tests}/` in `scripts/task-acceptance-tests.ts`.
- Evaluation uses an LLM judge (`scripts/acceptance-tests/lib/judge.ts`) with semantic checklist items.
- Each run is isolated in a temporary sandbox directory.
- Multi-run support for statistical pass-rate analysis.
- Claude Code CLI blocks the Write tool on the `.claude/` directory even in `bypassPermissions` mode, so scenarios that need file creation target `.cursor/` or another non-protected path.
- **Cold start**: the first sweep on a fresh clone is a full sweep (real $), and a warm cache cannot be handed to anyone else — a committed cache never hits, since the key hashes the whole runner (FR-ACCEPT-CACHE). Failed scenarios never write cache, so the RED phase of Acceptance Test TDD always re-executes.
- **Cache key covers**: scenario `mod.ts` + fixture, primitive directory (excluding `acceptance-tests/`), `pack.yaml`, `AGENTS.template.md`, `scripts/acceptance-tests/lib/**` (tests excluded), `scripts/task-acceptance-tests.ts`, `scripts/utils.ts`, `scripts/benchmark/sandbox_root.ts`, plus the settings the run uses — ide, agent model, agent effort, judge model, judge effort, judge temperature, runs — and best-effort IDE CLI `--version`. `config.json` is not hashed as a file: each arm's slots move only when that arm's own settings move.
