/**
 * implements [FR-BENCH-SWE.SYMMETRY](../../documents/requirements.md#fr-bench-swe.symmetry-one-human-emulator-for-both-arms-equal-human-availability-ancfrbench-swe-symmetry):
 * Did the session run at the effort its campaign claims?
 *
 * Claude Code records the level of every model call in its transcript. The
 * campaign of 2026-10-21 asked for `medium`, ran at `high`, and nobody read
 * that field for two months; this module reads it after every session.
 */
import { join } from "@std/path";
import { findClaudeTranscript } from "@acceptance-tests/acp/claude_transcript.ts";
import { parseFrontmatter } from "../resource-types.ts";

/** Levels the installed skills declare for themselves, by skill name. */
export async function declaredEfforts(
  skillsDir: string,
): Promise<Map<string, string>> {
  const out = new Map<string, string>();
  let dirs: Deno.DirEntry[];
  try {
    dirs = await Array.fromAsync(Deno.readDir(skillsDir));
  } catch (e) {
    if (e instanceof Deno.errors.NotFound) return out; // the bare arm
    throw e;
  }
  for (const dir of dirs) {
    if (!dir.isDirectory) continue;
    let text: string;
    try {
      text = await Deno.readTextFile(join(skillsDir, dir.name, "SKILL.md"));
    } catch (e) {
      if (e instanceof Deno.errors.NotFound) continue; // not a skill
      throw e;
    }
    const effort = parseFrontmatter(text)?.data.effort;
    if (typeof effort === "string") out.set(dir.name, effort);
  }
  return out;
}

/**
 * `effortMismatch` for a finished session, read from disk. Null when the
 * session never opened: nothing ran, so there is no level to confirm.
 */
export async function sessionEffortMismatch(opts: {
  /** The run's Claude config dir (`<bench-home>/.claude`). */
  configDir: string;
  /** Where the sandbox keeps its skills (`<sandbox>/.claude/skills`). */
  skillsDir: string;
  sessionId: string | null;
  requested: string;
}): Promise<string | null> {
  if (opts.sessionId === null) return null;
  const path = await findClaudeTranscript(opts.configDir, opts.sessionId);
  if (path === null) {
    return `session ${opts.sessionId} left no transcript under ` +
      `${opts.configDir}, so its effort cannot be confirmed`;
  }
  return effortMismatch(
    await Deno.readTextFile(path),
    opts.requested,
    await declaredEfforts(opts.skillsDir),
  );
}

interface Block {
  type?: string;
  text?: string;
  name?: string;
  input?: { skill?: string };
}

/** The text a user turn opens with; null for a tool result. */
function promptText(content: unknown): string | null {
  if (typeof content === "string") return content;
  if (!Array.isArray(content)) return null;
  const blocks = content as Block[];
  if (blocks.some((b) => b.type === "tool_result")) return null;
  return blocks.map((b) => b.text ?? "").join("");
}

/**
 * Null when every model call of a main-agent transcript ran at the campaign's
 * level, or at the level declared by the skill active in that turn; otherwise
 * a sentence naming the first call that did not.
 */
export function effortMismatch(
  transcript: string,
  requested: string,
  declared: ReadonlyMap<string, string>,
): string | null {
  let allowed = [requested];
  let turn = "the first turn";
  for (const line of transcript.split("\n")) {
    if (!line.trim()) continue;
    let entry: Record<string, unknown>;
    try {
      entry = JSON.parse(line);
    } catch {
      continue; // the tail of a write a killed session never finished
    }
    const message = entry["message"] as
      | { model?: string; content?: unknown }
      | undefined;
    if (entry["type"] === "user" && !entry["isMeta"]) {
      const text = promptText(message?.content);
      if (text === null) continue;
      const skill = text.match(/<command-name>\/?([\w:-]+)/)?.[1];
      allowed = [(skill && declared.get(skill)) || requested];
      turn = skill ? `the /${skill} turn` : "a plain turn";
    } else if (entry["type"] === "assistant") {
      if (message?.model === "<synthetic>") continue;
      const effort = entry["effort"];
      if (typeof effort !== "string" || !allowed.includes(effort)) {
        return `${turn} ran at effort "${effort ?? "not recorded"}", ` +
          `expected "${allowed.join('" or "')}"`;
      }
      if (!Array.isArray(message?.content)) continue;
      for (const b of message.content as Block[]) {
        const own = b.type === "tool_use" && b.name === "Skill"
          ? declared.get(b.input?.skill ?? "")
          : undefined;
        if (own && !allowed.includes(own)) allowed = [...allowed, own];
      }
    }
  }
  return null;
}
