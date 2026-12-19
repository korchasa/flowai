# Verification Gate — Per-Shape Checklist

Reference for Step 3 (Verify Findings + Severity) of the maintenance skill. The Verify Findings gate
ground-truths every finding (especially subagent-supplied ones) before the
summary. Use one targeted check per finding from the shape table below.

## Why this gate exists

Subagent-style scans (`Explore`, `Task`, `Agent`) are summarization passes,
not measurements. Their findings look sharp but go wrong in recurring ways:

- **Numeric metrics estimated, not counted** — a function reported as
  "~90 lines" that is actually 42.
- **Cross-implementation conflation** — with several sibling rows in
  context (e.g. an IDE registry such as `ACP_AGENTS`), one sibling's
  attributes get applied to another: "every row spawns via an `npx`
  wrapper" when only one does.
- **Missed inline documentation** — "undocumented env override" when an
  explicit comment sits right above it, or the contract is spelled out in
  JSDoc on the interface.
- **Round-number debt and complexity estimates** never measured against
  the actual file.

One targeted read per finding is cheap next to presenting phantom findings,
which cost the user a round-trip to correct, or worse, fixes for non-bugs.

## Per-shape verification checklist

For each finding in the collected list, identify its shape and perform
the matching check before keeping it.

### Shape A — Numeric metric

Examples: "file has 612 lines", "function spans ~90 lines", "12 exports",
"this TODO is 6 months old".

Check:
- Read the actual file/range. Recount.
- Round-number metrics ("~90", "~50", "~500") are presumed estimated.
  Re-measure rather than trust.
- If the metric drops below the rule's threshold after recount → drop the
  finding.

### Shape B — Symbol behavior

Examples: "X returns null", "X swallows errors", "X is a stub", "X never
validates input".

Check:
- Read the function body in full.
- If the body delegates to a helper, follow the call and read the helper
  before keeping the finding.
- If the behavior is correct but undocumented, the finding may downgrade
  to a documentation note rather than a bug.

### Shape C — "Undocumented" / "no comment" / "no JSDoc"

Highest false-positive rate. Check:
- Re-read the 10 lines surrounding the symbol.
- Read the JSDoc immediately above the symbol.
- Check sibling files for a shared contract / interface definition that
  documents the symbol there.
- Documentation does not always live on the declaration line; an
  interface or type alias upstream may carry the contract.

### Shape D — Cross-implementation claim

Examples: "Cursor does X like Codex", "all three adapters drop capability
Y", "every parser ignores escape sequences".

Check:
- Read each implementation individually.
- Do not generalize from one sibling to the others.
- If the claim splits (one sibling differs), restate the finding to name
  the exact divergence rather than a blanket pattern.

### Shape E — Architectural / dependency claim

Examples: "module A depends on module B which depends on A (cycle)",
"layer X leaks into layer Y", "barrel re-exports internal symbols".

Check:
- Read the actual import lines, not a paraphrase.
- For cycles, trace the full path (A → C → B → A); a shallow grep can
  miss intermediates.
- For layer leakage, check the declared layering in AGENTS.md / SDS
  before flagging.

## Output format

For each falsified finding, emit a one-liner in the summary so the user
can see the gate ran:

```
[verified false] <site>: <original claim> — actually <observed reality>
```

For refined findings (claim partially true), keep the finding but correct
it:

```
[verified — refined] <site>: <corrected claim>. (Fix: <fix>)
```
