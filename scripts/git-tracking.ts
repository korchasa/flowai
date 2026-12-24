/**
 * Which files of the working tree git does not track, and how a check reports
 * findings in them ([REF:fr:maint.untracked | FR-MAINT.UNTRACKED]).
 *
 * A check that walks the working tree also reads files that are in no commit
 * and in no index: a task file another session is still writing in the same
 * checkout, or a new file of this session that is not staged yet. Git cannot
 * tell the two apart, and neither is part of what a commit or CI would carry.
 * Findings in such files are therefore printed in a block of their own and do
 * not fail the check; the moment a file is staged or committed its findings
 * fail the check like any other.
 */

/**
 * Repo-relative paths (forward slashes) of files that are neither tracked nor
 * ignored. Empty when `root` is not inside a git work tree or git cannot be
 * run: with nothing known to be untracked, every finding keeps failing.
 */
export async function listUntrackedFiles(
  root: string = Deno.cwd(),
  env: Record<string, string> = {},
): Promise<Set<string>> {
  let output: Deno.CommandOutput;
  try {
    output = await new Deno.Command("git", {
      // --full-name is not needed: with cwd = root and no pathspec the paths
      // are relative to cwd. -z keeps non-ASCII and spaced names verbatim.
      args: ["ls-files", "--others", "--exclude-standard", "-z"],
      cwd: root,
      env,
      stdout: "piped",
      stderr: "null",
    }).output();
  } catch {
    return new Set();
  }
  if (output.code !== 0) return new Set();
  const text = new TextDecoder().decode(output.stdout);
  return new Set(text.split("\0").filter((p) => p.length > 0));
}

/** Split findings into those that fail the check and those in untracked files. */
export function partitionByTracking<T>(
  findings: readonly T[],
  fileOf: (finding: T) => string,
  untracked: ReadonlySet<string>,
): { gating: T[]; untracked: T[] } {
  const out = { gating: [] as T[], untracked: [] as T[] };
  for (const f of findings) {
    (untracked.has(fileOf(f)) ? out.untracked : out.gating).push(f);
  }
  return out;
}

/**
 * The block a check prints for findings in untracked files: a header that
 * says they are a warning, the findings, and what turns them into failures.
 * Empty when there are none.
 */
export function untrackedBlock(
  tag: string,
  lines: readonly string[],
): string[] {
  if (lines.length === 0) return [];
  return [
    `--- [${tag}] ${lines.length} finding(s) in untracked files (warning — the check does not fail on them) ---`,
    ...lines.map((l) => `  ${l}`),
    `  These files are in no commit and not staged. A file of yours fails this check once you \`git add\` it; a file of another session is theirs to fix.`,
  ];
}
