/**
 * SALP validator.
 *
 * Walks markdown + code surfaces, parses SALP anchors and references via
 * `scripts/lib/salp.ts`, and reports three classes of findings:
 *
 *   1. `dead-ref`         — REF points at an ANC that does not exist.
 *   2. `duplicate-anchor` — two ANCs share the same {ns,id}.
 *   3. `legacy-grammar`   — GFM-form FR link, wikilink, or bare `// FR-X`
 *                            comment survives in a target surface
 *                            (only reported with --enforce-no-legacy).
 *
 * Namespaces are NOT validated against a closed allowlist: any value matching
 * the grammar `[a-z][a-z0-9-]*` is accepted. `EXAMPLE_NAMESPACES` in
 * `scripts/lib/salp.ts` enumerates the ones currently in use as a hint only.
 *
 * Phase 1 of the SALP adoption ships this validator in permissive mode:
 * the legacy-grammar gate is OFF by default. Subsequent phases enable it
 * over migrated surfaces.
 *
 * Exit codes: 0 = no findings; 1 = one or more findings.
 *
 * See: `documents/requirements.md` `[ANC:fr:doc-anchors]`.
 */
import { join, relative } from "@std/path";
import {
  detectLegacyGrammars,
  parseAnchors,
  parseRefs,
  type SalpAnchor,
  SalpSyntaxError,
} from "./lib/salp.ts";
import {
  listUntrackedFiles,
  partitionByTracking,
  untrackedBlock,
} from "./git-tracking.ts";

export type FindingKind =
  | "dead-ref"
  | "duplicate-anchor"
  | "legacy-grammar"
  | "syntax-error";

export type Finding = {
  kind: FindingKind;
  file: string;
  line: number;
  col: number;
  message: string;
};

export type CollectOptions = {
  rootDir: string;
  /** Path globs (relative to rootDir) OR individual file paths. Plain file
   *  paths are supported directly to keep tests simple; for the CLI entry
   *  point we expand a hard-coded glob list. */
  patterns: string[];
  /** When true, surviving legacy grammar (GFM-link / wikilink / bare-FR
   *  comment) is reported as a finding. */
  enforceNoLegacy: boolean;
  /** Root-relative paths git does not track. They are read after every other
   *  file, so a duplicate anchor between a tracked and an untracked file is
   *  blamed on the untracked one whatever the walk order. */
  untracked?: ReadonlySet<string>;
};

const TEXT_EXTENSIONS = new Set([".md", ".ts", ".js", ".yaml", ".yml"]);
const SKIP_DIRS = new Set([
  ".git",
  "node_modules",
  "flowai-experiments",
  "dist",
]);
const SKIP_PATH_PATTERNS = [
  /\/acceptance-tests\/runs(?:\/|$)/,
  /\/acceptance-tests\/cache(?:\/|$)/,
  /\/fixture(?:\/|$)/,
  /\/migrate-to-salp\.fixtures(?:\/|$)/,
  // Test files contain intentional grammar fixtures (bad anchors,
  // duplicate IDs, salp-short examples). They are meta-tests of the
  // validator/parser, not source surfaces. The parser is exercised
  // against these directly by `deno test`; double-coverage in the
  // validator would only produce false positives.
  /_test\.ts$/,
];

/** Strip non-cross-reference contexts so the parser does not interpret
 *  grammar examples / template literals as real anchors:
 *   - markdown: blank fenced code blocks and inline backtick spans.
 *   - `.ts`/`.js` source: keep ONLY comment text (`//` and block comment
 *     bodies), scanned character by character so string and template-literal
 *     bytes are excluded even when they look like comments; SALP tokens in
 *     source MUST appear inside real comments.
 *  Line numbers are preserved by emitting a blank line for every stripped
 *  line. */
export function stripNonReferenceContext(
  file: string,
  content: string,
): string {
  if (file.endsWith(".md")) return stripMarkdownCodeSpans(content);
  if (file.endsWith(".ts") || file.endsWith(".js")) {
    return keepOnlyCommentLines(content);
  }
  return content;
}

function stripMarkdownCodeSpans(content: string): string {
  const lines = content.split("\n");
  let inFence = false;
  const out: string[] = [];
  for (const line of lines) {
    if (/^[ \t]*```/.test(line)) {
      inFence = !inFence;
      out.push("");
      continue;
    }
    if (inFence) {
      out.push("");
      continue;
    }
    out.push(line.replace(/`[^`]*`/g, (m) => " ".repeat(m.length)));
  }
  return out.join("\n");
}

/** Extract comment text out of `.ts` / `.js` source, blanking everything else.
 *
 *  A character-level scan is required, not a per-line shape test: a line that
 *  merely STARTS with `//` may be DATA inside a template literal. Acceptance
 *  scenarios write whole source files into their sandbox that way, and those
 *  bytes are cross-references of the SANDBOX project, not of this repo.
 *  Reading them produced a one-sided view — the `//`-shaped line inside a
 *  literal yielded a REF, while the markdown heading carrying the matching
 *  ANC, sitting in a second literal in the same file, did not — and the
 *  validator reported the pair as a dead ref.
 *
 *  Code, string and template-literal bytes (including `${…}` interpolation,
 *  which re-enters code) are replaced by spaces so line and column numbers
 *  survive. Backtick-delimited inline code INSIDE comments is blanked
 *  afterwards, as before, so grammar templates in JSDoc are not read as real
 *  anchors. */
function keepOnlyCommentLines(content: string): string {
  const lines = content.split("\n");
  const out: string[] = [];
  // Frame stack, base frame = code. A backtick pushes a template frame; a
  // `${` inside a template pushes a nested code frame whose `depth` counts
  // unmatched `{` so the matching `}` closes the right one. Only the stack
  // and the block-comment flag survive across lines — quotes do not.
  const stack: Array<{ tpl: boolean; depth: number }> = [
    { tpl: false, depth: 0 },
  ];
  let inBlockComment = false;

  for (const line of lines) {
    let kept = "";
    let inLineComment = false;
    let quote: string | null = null;
    let i = 0;
    // Consume an escape pair without disturbing column alignment.
    const skipEscape = () => {
      kept += i + 1 < line.length ? "  " : " ";
      i += 2;
    };
    while (i < line.length) {
      const c = line[i];
      const c2 = line[i + 1];

      if (inBlockComment) {
        if (c === "*" && c2 === "/") {
          inBlockComment = false;
          kept += "  ";
          i += 2;
          continue;
        }
        kept += c;
        i += 1;
        continue;
      }
      if (inLineComment) {
        kept += c;
        i += 1;
        continue;
      }
      if (quote !== null) {
        if (c === "\\") {
          skipEscape();
          continue;
        }
        if (c === quote) quote = null;
        kept += " ";
        i += 1;
        continue;
      }

      const top = stack[stack.length - 1];
      if (top.tpl) {
        if (c === "\\") {
          skipEscape();
          continue;
        }
        if (c === "$" && c2 === "{") {
          stack.push({ tpl: false, depth: 0 });
          kept += "  ";
          i += 2;
          continue;
        }
        if (c === "`") stack.pop();
        kept += " ";
        i += 1;
        continue;
      }

      if (c === "/" && c2 === "/") {
        inLineComment = true;
        kept += "//";
        i += 2;
        continue;
      }
      if (c === "/" && c2 === "*") {
        inBlockComment = true;
        kept += "/*";
        i += 2;
        continue;
      }
      if (c === "'" || c === '"') {
        quote = c;
        kept += " ";
        i += 1;
        continue;
      }
      if (c === "`") {
        stack.push({ tpl: true, depth: 0 });
        kept += " ";
        i += 1;
        continue;
      }
      if (stack.length > 1) {
        if (c === "{") {
          top.depth += 1;
        } else if (c === "}") {
          if (top.depth === 0) {
            stack.pop();
            kept += " ";
            i += 1;
            continue;
          }
          top.depth -= 1;
        }
      }
      kept += " ";
      i += 1;
    }
    out.push(kept.replace(/`[^`]*`/g, (m) => " ".repeat(m.length)));
  }
  return out.join("\n");
}

/** Default glob roots for the CLI invocation. Kept narrow so the validator
 *  does not accidentally scan generated SKILL.md trees. */
export const DEFAULT_ROOTS: ReadonlyArray<string> = [
  "documents",
  "framework",
  "scripts",
  "README.md",
  "AGENTS.md",
];

/** Walk a single root path (file or dir) and yield text files. */
async function* walkFiles(
  abs: string,
): AsyncIterable<string> {
  let stat: Deno.FileInfo;
  try {
    stat = await Deno.stat(abs);
  } catch {
    return;
  }
  if (stat.isFile) {
    yield abs;
    return;
  }
  if (!stat.isDirectory) return;
  for await (const entry of Deno.readDir(abs)) {
    const child = join(abs, entry.name);
    if (entry.isDirectory) {
      if (SKIP_DIRS.has(entry.name)) continue;
      if (SKIP_PATH_PATTERNS.some((re) => re.test(child))) continue;
      yield* walkFiles(child);
    } else if (entry.isFile) {
      const dot = entry.name.lastIndexOf(".");
      if (dot < 0) continue;
      if (!TEXT_EXTENSIONS.has(entry.name.slice(dot))) continue;
      yield child;
    }
  }
}

/** Collect findings across the configured surfaces. Pure async — no process
 *  exit, no console output (callers handle reporting). */
export async function collectFindings(
  opts: CollectOptions,
): Promise<Finding[]> {
  const findings: Finding[] = [];
  const anchorMap = new Map<string, { file: string; line: number }>();

  const files: string[] = [];
  for (const pattern of opts.patterns) {
    const abs = join(opts.rootDir, pattern);
    for await (const f of walkFiles(abs)) files.push(f);
  }
  const untracked = opts.untracked;
  if (untracked && untracked.size > 0) {
    const isUntracked = (f: string) => untracked.has(relative(opts.rootDir, f));
    files.sort((a, b) => Number(isUntracked(a)) - Number(isUntracked(b)));
  }

  // First pass: collect anchors, detect duplicates and unlisted namespaces,
  // capture syntax errors.
  const allRefs: Array<
    {
      file: string;
      ref: { ns: string; id: string; pos: { line: number; col: number } };
    }
  > = [];
  for (const file of files) {
    if (SKIP_PATH_PATTERNS.some((re) => re.test(file))) continue;
    const rawContent = await Deno.readTextFile(file);
    const content = stripNonReferenceContext(file, rawContent);
    const rel = relative(opts.rootDir, file);

    let ancs: SalpAnchor[];
    try {
      ancs = parseAnchors(content);
    } catch (err) {
      if (err instanceof SalpSyntaxError) {
        findings.push({
          kind: "syntax-error",
          file: rel,
          line: err.pos.line,
          col: err.pos.col,
          message: err.message,
        });
        ancs = [];
      } else {
        throw err;
      }
    }

    for (const anc of ancs) {
      const key = `${anc.ns}:${anc.id}`;
      const prev = anchorMap.get(key);
      if (prev) {
        findings.push({
          kind: "duplicate-anchor",
          file: rel,
          line: anc.pos.line,
          col: anc.pos.col,
          message:
            `duplicate anchor "${key}" — first defined in ${prev.file}:${prev.line}`,
        });
      } else {
        anchorMap.set(key, { file: rel, line: anc.pos.line });
      }
    }

    try {
      for (const ref of parseRefs(content)) {
        allRefs.push({ file: rel, ref });
      }
    } catch (err) {
      if (err instanceof SalpSyntaxError) {
        findings.push({
          kind: "syntax-error",
          file: rel,
          line: err.pos.line,
          col: err.pos.col,
          message: err.message,
        });
      } else {
        throw err;
      }
    }

    if (opts.enforceNoLegacy) {
      for (const hit of detectLegacyGrammars(rawContent)) {
        findings.push({
          kind: "legacy-grammar",
          file: rel,
          line: hit.pos.line,
          col: hit.pos.col,
          message: `surviving legacy grammar (${hit.kind}): ${hit.raw}`,
        });
      }
    }
  }

  // Second pass: resolve refs.
  for (const { file, ref } of allRefs) {
    const key = `${ref.ns}:${ref.id}`;
    if (!anchorMap.has(key)) {
      findings.push({
        kind: "dead-ref",
        file,
        line: ref.pos.line,
        col: ref.pos.col,
        message: `dead REF "${key}" — no matching ANC found`,
      });
    }
  }

  return findings;
}

function formatFinding(f: Finding): string {
  return `${f.file}:${f.line}:${f.col}  [${f.kind}]  ${f.message}`;
}

async function main(argv: string[]): Promise<number> {
  const enforceNoLegacy = argv.includes("--enforce-no-legacy");
  const customRoots = argv.filter((a) => !a.startsWith("--"));
  const patterns = customRoots.length > 0 ? customRoots : DEFAULT_ROOTS;
  // implements [REF:fr:maint.untracked | FR-MAINT.UNTRACKED]: a finding in a
  // file git does not track is reported apart and does not fail the check.
  const untracked = await listUntrackedFiles();
  const findings = partitionByTracking(
    await collectFindings({
      rootDir: Deno.cwd(),
      patterns: [...patterns],
      enforceNoLegacy,
      untracked,
    }),
    (f) => f.file,
    untracked,
  );
  for (const f of findings.gating) console.error(formatFinding(f));
  for (
    const line of untrackedBlock(
      "check-salp",
      findings.untracked.map(formatFinding),
    )
  ) console.error(line);
  if (findings.gating.length === 0) return 0;
  console.error(`\ncheck-salp: ${findings.gating.length} finding(s)`);
  return 1;
}

if (import.meta.main) {
  Deno.exit(await main(Deno.args));
}
