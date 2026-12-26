#!/usr/bin/env -S deno run --allow-read --allow-run=git --allow-env=HOME,CLAUDE_PROJECT_DIR

/**
 * chat-links-validate hook — turn-end (`Stop`) check of the file references in
 * the agent's final chat answer.
 * [REF:fr:chat-links.hook | FR-CHAT-LINKS.HOOK]
 *
 * The user reads the answer in a client that opens a Markdown link with one
 * click. The hook blocks the turn only for a link that will not open: it
 * reads `last_assistant_message`, takes every Markdown link whose target is a
 * local path, and checks the target against the disk, relative to the session
 * root. That root is `CLAUDE_PROJECT_DIR`, the folder the app resolves a
 * clicked link from, and not the payload `cwd`, which follows the shell after
 * a `cd`. A link target is a URL, so its percent-escapes (`%20`, UTF-8 bytes)
 * are decoded first. Two kinds of finding:
 *
 *   - unopenable   — a link the desktop app does not open: a target (absolute,
 *                    or relative and climbing out with `..`) outside the
 *                    session root (`CLAUDE_PROJECT_DIR`) and the folders the
 *                    app grants every session, a `~` target, or a `file://`
 *                    url. Reported whether the file exists or not.
 *   - broken-link  — a link whose target does not exist. Matches found deeper
 *                    in the tree are listed as a hint.
 *
 * A path in backticks is never checked. Nothing in a reply tells a path of
 * this project from a quoted one, from a file of another repository with the
 * same name, or from a file still to be created, so a check of backticks
 * guesses the author's intent; that guess made most of the hook's blocks, and
 * a block for it gave the user no link they had been missing. Linking project
 * files stays a written rule (FR-CHAT-LINKS.RULE).
 *
 * Also out of scope: bare prose, everything shown as code or as a quote (code
 * fences, blockquotes, code spans — a link written inside one is an example,
 * not a link), URLs, templates, arguments, image tags, and targets without an
 * extension or a trailing slash.
 *
 * Findings go back to the agent as `decision: block`. The follow-up it sends
 * becomes the last message of the turn, so the reason quotes the opening
 * paragraph of the blocked answer and asks to begin with it, then to give one
 * line per fixed link; the rest of the answer is already on screen and is not
 * repeated.
 * Anti-loop: `stop_hook_active: true` exits silently. Fail-open: any internal
 * error exits 0 without blocking.
 *
 * Ported from the `chat-links` guardrail check (Go) of a private project, minus
 * its rule for repository clones under `sources/`.
 */

import { isAbsolute, join, relative } from "jsr:@std/path";

/** A Markdown link whose target is a local path. */
export type Candidate = {
  /** The whole link as written. */
  raw: string;
  /** Normalised path: no line suffix, no `#anchor`. */
  path: string;
  /** `file` for a `file://` link target, which the app does not open. */
  scheme?: string;
};

export type FindingKind = "unopenable" | "broken-link";

export type Finding = Candidate & {
  kind: FindingKind;
  /** Tree entries whose path ends with `path` (sorted). */
  matches: string[];
};

export type StopHookInput = {
  stop_hook_active?: boolean;
  cwd?: string;
  last_assistant_message?: string;
};

export type Decision = { block: boolean; reason?: string };

// ---------------------------------------------------------------------------
// Extraction
// ---------------------------------------------------------------------------

const FENCE_OPEN_RE = /^(`{3,}|~{3,})/;
const FENCE_CLOSE_RE = /^(`{3,}|~{3,})\s*$/;
const INLINE_RUN_RE = /(`{3,})[^\n]*?(`{3,})/g;
// A link target is either bare (no spaces) or, as CommonMark allows, wrapped in <...> (spaces allowed).
const MD_LINK_RE = /\[([^\]\n]*)\]\((?:<([^<>\n]*)>|([^)\s]+))\)/g;
// A code span: a run of one or two backticks closed by the next run of the same length on the line (longer runs are blanked before).
const CODE_SPAN_RE = /(?<!`)(`{1,2})(?!`)[^\n]*?(?<!`)\1(?!`)/g;
const LINE_SUFFIX_RE = /:\d+(?:-\d+)?(?::\d+)?$/;
const TEMPLATE_RE = /[<>{}$*]|\.\.\./;
const EXTENSION_RE = /\.[A-Za-z0-9]{1,8}$/;
const NON_PATH_PREFIXES = [
  "http://",
  "https://",
  "mailto:",
  "git@",
  "ssh://",
  "#",
];
const MAX_LISTED_MATCHES = 3;
const FILE_URL_PREFIX = "file://";

/** Blank paired inline runs of 3+ backticks whose closer is at least as long as the opener. */
function blankInlineRuns(line: string): string {
  return line.replace(
    INLINE_RUN_RE,
    (m, open: string, close: string) =>
      close.length >= open.length ? " ".repeat(m.length) : m,
  );
}

/**
 * Blank every region that quotes rather than claims: fenced blocks (a fence
 * closes only on a run of the same character at least as long as the opener),
 * blockquote lines and paired inline runs of 3+ backticks.
 */
export function stripQuotedRegions(text: string): string {
  const out: string[] = [];
  let fence: string | null = null;
  for (const line of text.split("\n")) {
    const trimmed = line.trimStart();
    if (fence !== null) {
      const close = FENCE_CLOSE_RE.exec(trimmed);
      if (
        close && close[1][0] === fence[0] && close[1].length >= fence.length
      ) {
        fence = null;
      }
      out.push("");
      continue;
    }
    if (trimmed.startsWith(">")) {
      out.push("");
      continue;
    }
    const open = FENCE_OPEN_RE.exec(trimmed);
    if (open) {
      const run = open[1];
      const rest = trimmed.slice(run.length);
      // "```x``` text" is an inline run, not a fence opener.
      if (!(run[0] === "`" && rest.includes("`"))) {
        fence = run;
        out.push("");
        continue;
      }
    }
    out.push(blankInlineRuns(line));
  }
  return out.join("\n");
}

/**
 * Reduce a link target to a path, or null when the target is not a local path. A target needs no slash: one without
 * it names a file in the session root.
 * `spaced` is set for a link target written in <...>, the one form whose path may hold spaces.
 */
export function normalise(token: string, spaced = false): string | null {
  let t = token.trim();
  if (NON_PATH_PREFIXES.some((p) => t.startsWith(p))) return null;
  if (t.includes("=") || (!spaced && /\s/.test(t))) return null;
  if (TEMPLATE_RE.test(t)) return null;
  const hash = t.indexOf("#");
  if (hash >= 0) t = t.slice(0, hash);
  t = t.replace(LINE_SUFFIX_RE, "");
  if (t === "" || t.includes(":")) return null;
  // The extension is what tells a file from a word: `README.md` in the root is a file, `notes` or a commit hash is not.
  if (!t.endsWith("/") && !EXTENSION_RE.test(t)) return null;
  return t;
}

/** Decode the percent-escapes of a link target; a malformed escape leaves the target as written. */
function decodePercent(path: string): string {
  if (!path.includes("%")) return path;
  try {
    return decodeURIComponent(path);
  } catch {
    return path;
  }
}

/** Every Markdown link of the answer whose target is a local path; links shown as code or quoted are not links. */
export function extractCandidates(text: string): Candidate[] {
  const stripped = stripQuotedRegions(text);
  // Blanking keeps every offset, so a link whose text holds a code span is still found and quoted as written.
  const withoutCode = stripped.replace(
    CODE_SPAN_RE,
    (m) => " ".repeat(m.length),
  );
  const out: Candidate[] = [];
  for (const m of withoutCode.matchAll(MD_LINK_RE)) {
    const spaced = m[2] !== undefined;
    let target = (spaced ? m[2] : m[3]).trim();
    const isFileUrl = target.startsWith(FILE_URL_PREFIX);
    if (isFileUrl) target = target.slice(FILE_URL_PREFIX.length);
    const written = normalise(target, spaced);
    if (!written) continue;
    const path = decodePercent(written);
    const raw = stripped.slice(m.index, m.index + m[0].length);
    out.push(isFileUrl ? { raw, path, scheme: "file" } : { raw, path });
  }
  return out;
}

// ---------------------------------------------------------------------------
// Tree index
// ---------------------------------------------------------------------------

async function gitFiles(root: string): Promise<string[] | null> {
  try {
    const out = await new Deno.Command("git", {
      args: [
        "-C",
        root,
        "ls-files",
        "-z",
        "--cached",
        "--others",
        "--exclude-standard",
      ],
      stdout: "piped",
      stderr: "null",
    }).output();
    if (!out.success) return null;
    return new TextDecoder().decode(out.stdout).split("\0").filter((f) =>
      f.length > 0
    );
  } catch {
    return null;
  }
}

async function walkFiles(root: string): Promise<string[]> {
  const out: string[] = [];
  const stack = [""];
  while (stack.length > 0) {
    const rel = stack.pop()!;
    for await (const entry of Deno.readDir(join(root, rel))) {
      if (entry.name === ".git" || entry.name === "node_modules") continue;
      const child = rel === "" ? entry.name : `${rel}/${entry.name}`;
      if (entry.isDirectory) stack.push(child);
      else if (entry.isFile) out.push(child);
    }
  }
  return out.sort();
}

/**
 * Project files relative to `root`: `git ls-files` inside a work tree (honours
 * `.gitignore`), otherwise a walk that skips `.git` and `node_modules`.
 */
export async function listTreeFiles(root: string): Promise<string[]> {
  return (await gitFiles(root)) ?? (await walkFiles(root));
}

/** Files plus their ancestor directories (directories end with `/`). */
function treeEntries(files: string[]): string[] {
  const entries = new Set<string>();
  for (const file of files) {
    entries.add(file);
    const parts = file.split("/");
    for (let i = 1; i < parts.length; i++) {
      entries.add(parts.slice(0, i).join("/") + "/");
    }
  }
  return [...entries];
}

// ---------------------------------------------------------------------------
// Analysis
// ---------------------------------------------------------------------------

function exists(path: string): boolean {
  try {
    Deno.statSync(path);
    return true;
  } catch {
    return false;
  }
}

/** Expand `~` and turn an absolute path inside `root` into a root-relative one. */
function resolveCandidate(
  path: string,
  root: string,
): { rel: string } | { outside: string } {
  let abs: string | null = null;
  if (path.startsWith("~/")) {
    abs = join(Deno.env.get("HOME") ?? "~", path.slice(2));
  } else if (isAbsolute(path)) abs = path;
  if (abs === null) return { rel: path };
  const rel = relative(root, abs);
  if (rel === "" || rel.startsWith("..") || isAbsolute(rel)) {
    return { outside: abs };
  }
  return { rel: path.endsWith("/") ? `${rel}/` : rel };
}

// Folders the desktop app opens in every session besides the session root: the scratchpad and the shared notes of side sessions.
const GRANTED_FOLDER_RES = [
  /^(\/private)?\/tmp\/claude-\d+\/[^/]+\/[^/]+\/scratchpad(\/|$)/,
  /^\/.+\/Library\/Application Support\/Claude[^/]*\/side-session-notes\/[^/]+(\/|$)/,
];

/** True when the desktop app opens files under `path` in every session. */
export function grantedByApp(path: string): boolean {
  return GRANTED_FOLDER_RES.some((re) => re.test(path));
}

function within(path: string, root: string): boolean {
  const rel = relative(root, path);
  return rel === "" || (!rel.startsWith("..") && !isAbsolute(rel));
}

/** True when the desktop app will not open the link `c` in a session rooted at `root`. */
function unopenable(c: Candidate, root: string): boolean {
  if (c.scheme !== undefined || c.path.startsWith("~")) return true;
  const abs = isAbsolute(c.path) ? c.path : join(root, c.path);
  return !within(abs, root) && !grantedByApp(abs);
}

/**
 * Check every link of `text` against the tree rooted at `root`, the session
 * root: the app resolves a relative link from there, so the hook does too.
 * `shellDir` is where the shell stands; it only adds a hint for a path that
 * was written from it.
 */
export async function analyzeAnswer(
  text: string,
  root: string,
  shellDir: string = root,
): Promise<Finding[]> {
  let entries: string[] | null = null;
  const lookup = async (path: string): Promise<string[]> => {
    entries ??= treeEntries(await listTreeFiles(root));
    const found = entries.filter((e) => e === path || e.endsWith(`/${path}`))
      .sort();
    // A path written from the shell directory after a `cd` names its file exactly, and the index misses it when git ignores that directory.
    const fromShell = join(shellDir, path);
    if (shellDir !== root && within(fromShell, root) && exists(fromShell)) {
      const rel = relative(root, fromShell) + (path.endsWith("/") ? "/" : "");
      return [rel, ...found.filter((e) => e !== rel)];
    }
    return found;
  };

  const findings: Finding[] = [];
  const reported = new Set<string>();
  const report = (
    c: Candidate,
    kind: FindingKind,
    path: string,
    matches: string[],
  ) => {
    if (reported.has(path)) return;
    reported.add(path);
    findings.push({ ...c, kind, path, matches });
  };

  for (const c of extractCandidates(text)) {
    if (unopenable(c, root)) {
      report(c, "unopenable", c.path, []);
      continue;
    }
    const resolved = resolveCandidate(c.path, root);
    if ("outside" in resolved) {
      // Outside the session root and still openable: a folder the app grants every session.
      if (!exists(resolved.outside)) report(c, "broken-link", c.path, []);
      continue;
    }
    const path = resolved.rel;
    if (exists(join(root, path))) continue;
    report(c, "broken-link", path, await lookup(path));
  }
  return findings;
}

// ---------------------------------------------------------------------------
// Decision
// ---------------------------------------------------------------------------

function listMatches(matches: string[]): string {
  const shown = matches.slice(0, MAX_LISTED_MATCHES).map((m) => `\`${m}\``)
    .join(", ");
  const extra = matches.length - MAX_LISTED_MATCHES;
  return extra > 0 ? `${shown} (and ${extra} more)` : shown;
}

function describe(f: Finding): string {
  switch (f.kind) {
    case "unopenable":
      return [
        `Link the app does not open: ${f.raw}`,
        "   The app opens only files inside the session folders.",
        `   Ask the user to add its folder to the session, or write the path in backticks instead of a link: \`${f.path}\`.`,
      ].join("\n");
    case "broken-link": {
      const lines = [
        `Broken link: ${f.raw}`,
        `   No file at ${f.path}.`,
        `   Link an existing file, or - if no file is there - write the address in backticks instead of a link: \`${f.path}\`.`,
      ];
      if (f.matches.length > 0) {
        lines.push(
          `   Found elsewhere in the tree: ${listMatches(f.matches)}.`,
        );
      }
      return lines.join("\n");
    }
  }
}

/** The first block of non-blank lines of the answer: what a reader of only its beginning sees. */
export function openingParagraph(text: string): string {
  const lines = text.split("\n");
  const start = lines.findIndex((l) => l.trim() !== "");
  if (start < 0) return "";
  const rest = lines.slice(start);
  const end = rest.findIndex((l) => l.trim() === "");
  return (end < 0 ? rest : rest.slice(0, end)).join("\n");
}

const LINK_RULES = [
  "Link rules:",
  "- A file in this project: markdown link, target relative to the project root.",
  "- A file outside the session folders does not open in the app, whatever the target form (absolute, `~`, `file://`): ask the user to add its folder to the session, or write the path in backticks.",
  "- Line number goes in the link TEXT, not the target: [run.ts:12](src/run.ts).",
  "- An address with no file behind it (a file you plan to create, a path on a server, a template): backticks, never a link.",
];

/**
 * Block the stop, unless already in a forced follow-up. The follow-up becomes
 * the last message of the turn, and a manager session or a notification shows
 * only its beginning, so the reason asks for the opening paragraph of the
 * blocked answer first and for the corrections after it.
 */
export function decide(input: StopHookInput, findings: Finding[]): Decision {
  if (input.stop_hook_active === true || findings.length === 0) {
    return { block: false };
  }
  const n = findings.length;
  const reason = [
    `BLOCKED by the chat-links-validate hook: your answer has ${n} link${
      n === 1 ? "" : "s"
    } that will not open.`,
    "Your next message becomes the last message of the turn, and some readers see only its beginning. " +
    "Begin it with the opening paragraph of the blocked answer, copied word for word from between the two marker lines below; leave the marker lines out and change only a link that is fixed below.",
    "--- opening paragraph ---",
    openingParagraph(input.last_assistant_message ?? ""),
    "--- end of opening paragraph ---",
    "After that paragraph give one line per problem with the fixed reference. Do NOT repeat the rest of the answer - the user already sees it.",
    "",
    ...findings.map((f, i) => `${i + 1}. ${describe(f)}`),
    "",
    ...LINK_RULES,
  ].join("\n");
  return { block: true, reason };
}

if (import.meta.main) {
  try {
    const input = JSON.parse(
      await new Response(Deno.stdin.readable).text(),
    ) as StopHookInput;
    const message = input.last_assistant_message ?? "";
    if (input.stop_hook_active !== true && message.length > 0) {
      const shellDir = input.cwd && input.cwd.length > 0
        ? input.cwd
        : Deno.cwd();
      // A host that sets no CLAUDE_PROJECT_DIR keeps the shell directory as the session root.
      const root = Deno.env.get("CLAUDE_PROJECT_DIR") || shellDir;
      const decision = decide(
        input,
        await analyzeAnswer(message, root, shellDir),
      );
      if (decision.block) {
        console.log(
          JSON.stringify({ decision: "block", reason: decision.reason }),
        );
      }
    }
  } catch {
    // Fail-open: never disrupt the session on a hook error.
  }
  Deno.exit(0);
}
