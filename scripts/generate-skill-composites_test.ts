/**
 * Tests for scripts/generate-skill-composites.ts (FR-SKILL-COMPOSE).
 *
 * Commit-1 scope: manifest loading + empty-manifest no-op. Commit-2+ extends
 * with atom render / param substitution / composite render / canon tests.
 */
import { assertEquals, assertRejects, assertStringIncludes } from "@std/assert";
import { join } from "@std/path";

import {
  checkGitignoreParity,
  diffAgainstDisk,
  listTargets,
  loadManifest,
  type Manifest,
  MANIFEST_PATH,
  parseAtomSource,
  renderAll,
  renderAtomTarget,
  substituteParams,
  validateAtomCanon,
  validateCompositeCanon,
} from "./generate-skill-composites.ts";

async function withTempManifest<T>(
  yaml: string,
  fn: (path: string) => Promise<T>,
): Promise<T> {
  const dir = await Deno.makeTempDir({ prefix: "flowai-generate-test-" });
  try {
    const path = join(dir, "composites.yaml");
    await Deno.writeTextFile(path, yaml);
    return await fn(path);
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
}

Deno.test("manifest_loads: parses schema_version + empty atoms/composites", async () => {
  const yaml = "schema_version: 1\natoms: {}\ncomposites: {}\n";
  await withTempManifest(yaml, async (path) => {
    const m = await loadManifest(path);
    assertEquals(m.schema_version, 1);
    assertEquals(Object.keys(m.atoms).length, 0);
    assertEquals(Object.keys(m.composites).length, 0);
  });
});

Deno.test("manifest_loads: real framework manifest parses", async () => {
  const m = await loadManifest(MANIFEST_PATH);
  assertEquals(m.schema_version, 1);
});

Deno.test("manifest_layout: generator inputs live outside primitive directories", async () => {
  // implements [REF:fr:skill-compose | FR-SKILL-COMPOSE]
  const m = await loadManifest(MANIFEST_PATH);
  const primitiveInputRe =
    /^framework\/[^/]+\/skills\/[^/]+\/_(?:atom|composite)\.md$/;

  for (const [id, atom] of Object.entries(m.atoms)) {
    assertEquals(
      primitiveInputRe.test(atom.source),
      false,
      `atom '${id}' source must not live in a command/skill directory: ${atom.source}`,
    );
    assertStringIncludes(atom.source, "framework/atoms/");
  }
  for (const [id, composite] of Object.entries(m.composites)) {
    assertEquals(
      primitiveInputRe.test(composite.wrapper),
      false,
      `composite '${id}' wrapper must not live in a command/skill directory: ${composite.wrapper}`,
    );
    assertStringIncludes(composite.wrapper, "framework/composites/");
  }
});

Deno.test("empty_manifest_no_op: renderAll returns []", async () => {
  const empty: Manifest = { schema_version: 1, atoms: {}, composites: {} };
  const out = await renderAll(empty);
  assertEquals(out, []);
});

Deno.test("empty_manifest_no_op: diffAgainstDisk on [] returns []", async () => {
  const drifts = await diffAgainstDisk([]);
  assertEquals(drifts, []);
});

Deno.test("malformed_manifest_fails_with_clear_message: bad YAML", async () => {
  await withTempManifest(
    "schema_version: 1\natoms: {{",
    (path) =>
      assertRejects(
        () => loadManifest(path),
        Error,
        "malformed YAML",
      ),
  );
});

Deno.test("malformed_manifest_fails_with_clear_message: missing schema_version", async () => {
  await withTempManifest("atoms: {}\ncomposites: {}\n", (path) =>
    assertRejects(
      () => loadManifest(path),
      Error,
      "schema_version",
    ));
});

Deno.test("malformed_manifest_fails_with_clear_message: unsupported schema_version", async () => {
  await withTempManifest(
    "schema_version: 99\natoms: {}\ncomposites: {}\n",
    (path) =>
      assertRejects(
        () => loadManifest(path),
        Error,
        "unsupported schema_version",
      ),
  );
});

Deno.test("manifest_loads: composite phase must specify atom XOR inline", async () => {
  const yaml = `schema_version: 1
atoms: {}
composites:
  foo:
    target: framework/core/skills/foo/SKILL.md
    wrapper: framework/composites/foo.md
    phases:
      - title: P
`;
  await withTempManifest(yaml, (path) =>
    assertRejects(
      () => loadManifest(path),
      Error,
      "exactly one of 'atom:' or 'inline: true'",
    ));
});

// --- Atom render pipeline (Commit 2) ---

const SAMPLE_ATOM = `---
name: sample
description: Sample atom for tests.
kind: command
_params:
  TERMINATION:
    choices: [TOTAL_STOP, HAND_OFF_TO_NEXT]
    default: TOTAL_STOP
    description: How the final step terminates.
---

# Sample

<step_by_step>
1. Step one.
2. {{TERMINATION}}
</step_by_step>

<param-branch name="TERMINATION" value="TOTAL_STOP">
**TOTAL STOP** — stop here.
</param-branch>

<param-branch name="TERMINATION" value="HAND_OFF_TO_NEXT">
**Hand off to next phase** — continue.
</param-branch>
`;

Deno.test("parseAtomSource: strips _params from frontmatter + extracts branches", () => {
  const parsed = parseAtomSource(SAMPLE_ATOM, "framework/atoms/sample.md");
  assertEquals(parsed.frontmatter.name, "sample");
  assertEquals(parsed.frontmatter._params, undefined);
  assertEquals(parsed.params.size, 1);
  const term = parsed.params.get("TERMINATION")!;
  assertEquals(term.choices, ["TOTAL_STOP", "HAND_OFF_TO_NEXT"]);
  assertEquals(term.default, "TOTAL_STOP");
  assertEquals(term.branches.get("TOTAL_STOP"), "**TOTAL STOP** — stop here.");
  assertEquals(
    term.branches.get("HAND_OFF_TO_NEXT"),
    "**Hand off to next phase** — continue.",
  );
  // Body must NOT contain <param-branch> tags after parse.
  assertEquals(parsed.body.includes("<param-branch"), false);
});

Deno.test("substituteParams: missing_param_falls_back_to_default", () => {
  const parsed = parseAtomSource(SAMPLE_ATOM, "framework/atoms/sample.md");
  const rendered = substituteParams(
    parsed.body,
    parsed.params,
    {},
    "framework/atoms/sample.md",
  );
  assertStringIncludes(rendered, "**TOTAL STOP**");
  assertEquals(rendered.includes("**Hand off"), false);
});

Deno.test("substituteParams: explicit override uses HAND_OFF_TO_NEXT branch", () => {
  const parsed = parseAtomSource(SAMPLE_ATOM, "framework/atoms/sample.md");
  const rendered = substituteParams(
    parsed.body,
    parsed.params,
    { TERMINATION: "HAND_OFF_TO_NEXT" },
    "framework/atoms/sample.md",
  );
  assertStringIncludes(rendered, "**Hand off to next phase**");
  assertEquals(rendered.includes("**TOTAL STOP**"), false);
});

Deno.test("substituteParams: unknown_param_value_fails_with_suggestion", () => {
  const parsed = parseAtomSource(SAMPLE_ATOM, "framework/atoms/sample.md");
  try {
    substituteParams(
      parsed.body,
      parsed.params,
      { TERMINATION: "TOTAL_STOPP" }, // typo
      "framework/atoms/sample.md",
    );
    throw new Error("expected throw");
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    assertStringIncludes(msg, "TOTAL_STOPP");
    assertStringIncludes(msg, "did you mean 'TOTAL_STOP'");
  }
});

Deno.test("parseAtomSource: throws when <param-branch> references unknown param", () => {
  const bad = `---
name: x
description: x
_params:
  KNOWN:
    choices: [A]
    default: A
---

<step_by_step>
1. {{KNOWN}}
</step_by_step>

<param-branch name="UNKNOWN" value="A">x</param-branch>
<param-branch name="KNOWN" value="A">y</param-branch>
`;
  try {
    parseAtomSource(bad, "framework/atoms/bad.md");
    throw new Error("expected throw");
  } catch (e) {
    assertStringIncludes(
      e instanceof Error ? e.message : String(e),
      "unknown param 'UNKNOWN'",
    );
  }
});

Deno.test("parseAtomSource: throws when a choice has no <param-branch>", () => {
  const bad = `---
name: x
description: x
_params:
  TERMINATION:
    choices: [TOTAL_STOP, HAND_OFF_TO_NEXT]
    default: TOTAL_STOP
---

<step_by_step>
1. {{TERMINATION}}
</step_by_step>

<param-branch name="TERMINATION" value="TOTAL_STOP">a</param-branch>
`;
  try {
    parseAtomSource(bad, "framework/atoms/bad.md");
    throw new Error("expected throw");
  } catch (e) {
    assertStringIncludes(
      e instanceof Error ? e.message : String(e),
      "missing <param-branch> for choice 'HAND_OFF_TO_NEXT'",
    );
  }
});

Deno.test("renderAtomTarget: writes deterministic output across runs", async () => {
  const tmp = await Deno.makeTempDir({ prefix: "flowai-atom-test-" });
  try {
    const src = join(tmp, "sample.md");
    await Deno.writeTextFile(src, SAMPLE_ATOM);
    const entry = {
      source: src,
      target: join(tmp, "SKILL.md"),
      default_params: { TERMINATION: "TOTAL_STOP" },
    };
    const r1 = await renderAtomTarget("sample", entry);
    const r2 = await renderAtomTarget("sample", entry);
    assertEquals(r1.body, r2.body);
    assertStringIncludes(r1.body, "GENERATED FROM");
    assertStringIncludes(r1.body, "**TOTAL STOP**");
  } finally {
    await Deno.remove(tmp, { recursive: true });
  }
});

Deno.test("validateAtomCanon: rejects multiple <step_by_step> blocks", () => {
  const body =
    `<step_by_step>1.</step_by_step>\n\n<step_by_step>2.</step_by_step>`;
  try {
    validateAtomCanon("x", body, "x/SKILL.md");
    throw new Error("expected throw");
  } catch (e) {
    assertStringIncludes(
      e instanceof Error ? e.message : String(e),
      "expected exactly 1 <step_by_step>",
    );
  }
});

Deno.test("renderAtomTarget: drift detection on edited target", async () => {
  // Renders the real plan atom. Output should match on-disk SKILL.md
  // byte-for-byte after regeneration.
  const m = await loadManifest();
  const entry = m.atoms["plan"];
  const r = await renderAtomTarget("plan", entry);
  const onDisk = await Deno.readTextFile(entry.target!);
  assertEquals(r.body, onDisk);
});

Deno.test("manifest_loads: composite must reference an existing atom", async () => {
  const yaml = `schema_version: 1
atoms: {}
composites:
  foo:
    target: framework/core/skills/foo/SKILL.md
    wrapper: framework/composites/foo.md
    phases:
      - title: P
        atom: nonexistent
`;
  await withTempManifest(yaml, (path) =>
    assertRejects(
      () => loadManifest(path),
      Error,
      "unknown atom 'nonexistent'",
    ));
});

Deno.test("checkGitignoreParity: real .gitignore lists every manifest target", async () => {
  const targets = await listTargets();
  const diff = await checkGitignoreParity(targets);
  assertEquals(
    diff,
    null,
    diff
      ? `gitignore parity drift — missing: ${diff.missing.join(", ")}; ` +
        `extra: ${diff.extra.join(", ")}`
      : "",
  );
});

Deno.test("validateCompositeCanon: rejects body missing 'No skill re-entry' rule", () => {
  const fm = {
    description:
      "Self-contained — execute the inlined steps directly. Foo bar.",
  };
  const body = "<rules>1. Some other rule.</rules>";
  const manifest: Manifest = {
    schema_version: 1,
    atoms: {},
    composites: {},
  };
  try {
    validateCompositeCanon("foo", fm, body, "framework/x/SKILL.md", manifest);
    throw new Error("expected throw");
  } catch (e) {
    assertStringIncludes(
      e instanceof Error ? e.message : String(e),
      "**No skill re-entry**",
    );
  }
});

Deno.test("validateCompositeCanon: rejects description missing 'Self-contained' phrase", () => {
  const fm = { description: "Some composite that does X without the marker." };
  const body = "<rules>**No skill re-entry** rule.</rules>";
  const manifest: Manifest = {
    schema_version: 1,
    atoms: {},
    composites: {},
  };
  try {
    validateCompositeCanon("foo", fm, body, "framework/x/SKILL.md", manifest);
    throw new Error("expected throw");
  } catch (e) {
    assertStringIncludes(
      e instanceof Error ? e.message : String(e),
      "Self-contained — execute the inlined steps directly",
    );
  }
});

Deno.test("checkGitignoreParity: reports a missing target", async () => {
  const fakeTargets = [
    ...await listTargets(),
    "framework/core/skills/nonexistent/SKILL.md",
  ];
  const diff = await checkGitignoreParity(fakeTargets);
  assertEquals(diff?.missing, [
    "framework/core/skills/nonexistent/SKILL.md",
  ]);
  assertEquals(diff?.extra, []);
});

Deno.test("renderAll: an atom without a target yields no standalone skill", async () => {
  // implements [REF:fr:skill-compose | FR-SKILL-COMPOSE]
  // An atom that only composites consume declares no `target:`. Its canon is
  // still validated, and nothing is written for it.
  const manifest: Manifest = {
    schema_version: 1,
    atoms: {
      "reflect-gate": {
        source: "framework/atoms/reflect-gate.md",
        default_params: { TERMINATION: "TOTAL_STOP" },
      },
    },
    composites: {},
  };
  assertEquals(await renderAll(manifest), []);
});

// --- Placeholder placement + doubled step numbers ---

const BLOCK_BRANCH_ATOM = `---
name: sample
description: Sample atom for tests.
kind: command
_params:
  TERMINATION:
    choices: [TOTAL_STOP, HAND_OFF_TO_NEXT]
    default: TOTAL_STOP
---

# Sample

<step_by_step>
1. Step one.
__PLACEHOLDER_LINE__
</step_by_step>

<param-branch name="TERMINATION" value="TOTAL_STOP">
2. **TOTAL STOP**
   - Report and stop.
</param-branch>

<param-branch name="TERMINATION" value="HAND_OFF_TO_NEXT">
2. **Hand off to the next phase**
   - Continue.
</param-branch>
`;

Deno.test("parseAtomSource: rejects a multi-line branch substituted inside a line", () => {
  // implements [REF:fr:skill-compose | FR-SKILL-COMPOSE]
  // The branch already carries its own list marker and emphasis; wrapping the
  // placeholder in another marker renders `2. **2. **TOTAL STOP**`.
  for (
    const line of [
      "2. **{{TERMINATION}}**",
      "   - Skip ahead to step 2 (`{{TERMINATION}}`).",
    ]
  ) {
    const source = BLOCK_BRANCH_ATOM.replace("__PLACEHOLDER_LINE__", line);
    try {
      parseAtomSource(source, "framework/atoms/sample.md");
      throw new Error("expected throw");
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      assertStringIncludes(msg, "{{TERMINATION}}");
      assertStringIncludes(msg, "on a line of its own");
    }
  }
});

Deno.test("parseAtomSource: accepts a multi-line branch on a line of its own", () => {
  const source = BLOCK_BRANCH_ATOM.replace(
    "__PLACEHOLDER_LINE__",
    "{{TERMINATION}}",
  );
  const parsed = parseAtomSource(source, "framework/atoms/sample.md");
  const rendered = substituteParams(
    parsed.body,
    parsed.params,
    {},
    "framework/atoms/sample.md",
  );
  assertStringIncludes(rendered, "\n2. **TOTAL STOP**\n   - Report and stop.");
});

Deno.test("validateAtomCanon: rejects a step numbered twice", () => {
  // implements [REF:fr:skill-compose | FR-SKILL-COMPOSE]
  for (
    const line of ["6. **6. **TOTAL STOP**", "7. 7. **Hand off**"]
  ) {
    const body = `<step_by_step>\n1. One.\n${line}\n</step_by_step>`;
    try {
      validateAtomCanon("x", body, "x/SKILL.md");
      throw new Error("expected throw");
    } catch (e) {
      assertStringIncludes(
        e instanceof Error ? e.message : String(e),
        "step numbered twice",
      );
    }
  }
  // A decimal inside a bold step title is not a second number.
  validateAtomCanon(
    "x",
    "<step_by_step>\n1. **2.5 hours** is the cap.\n</step_by_step>",
    "x/SKILL.md",
  );
});

Deno.test("renderAll: no real target carries a step numbered twice", async () => {
  // implements [REF:fr:skill-compose | FR-SKILL-COMPOSE]
  const rendered = await renderAll(await loadManifest());
  const doubled: string[] = [];
  for (const r of rendered) {
    for (const [i, line] of r.body.split("\n").entries()) {
      if (/^[ \t]*\d+\.[ \t]+(?:\*\*)?[ \t]*\d+\.[ \t]/.test(line)) {
        doubled.push(`${r.target}:${i + 1}: ${line.slice(0, 60)}`);
      }
    }
  }
  assertEquals(doubled, []);
});
