/**
 * Experiment arm switches for the acceptance runner (research only, see
 * `documents/research/plan-as-instruction/`). Every switch is an environment
 * variable, and with none set the runner behaves exactly as before.
 *
 * - `ACCEPT_EXP_IDS` — comma list of exact scenario ids to run (a multi-id
 *   filter; `-f` takes one substring).
 * - `ACCEPT_EXP_DROP_SKILLS` — comma list of skill directory names removed from
 *   the sandbox after the framework copy (the "skill not installed" arm).
 * - `ACCEPT_EXP_USER_INSTRUCTION` — absolute path of a file installed as the
 *   bench HOME's `~/.claude/CLAUDE.md`, the account-level base instruction.
 * - `ACCEPT_EXP_REWRITE_SLASH` — a skill name; a leading `/<name> ` in the
 *   user query is replaced by plain words, so the query names no skill.
 */
import { join } from "@std/path";

function list(name: string): string[] {
  return (Deno.env.get(name) ?? "").split(",").map((s) => s.trim()).filter(
    Boolean,
  );
}

export function experimentIds(): string[] {
  return list("ACCEPT_EXP_IDS");
}

export function droppedSkills(): string[] {
  return list("ACCEPT_EXP_DROP_SKILLS");
}

/** `/plan Plan X` → `Plan X`; `/plan Add X` → `Plan this task: Add X`. */
export function rewriteSlashQuery(query: string, skill: string): string {
  const prefix = `/${skill} `;
  if (!query.startsWith(prefix)) return query;
  const rest = query.slice(prefix.length);
  return /^plan\b/i.test(rest) ? rest : `Plan this task: ${rest}`;
}

export function rewriteSkillName(): string | undefined {
  return Deno.env.get("ACCEPT_EXP_REWRITE_SLASH") || undefined;
}

/** Remove the dropped skills from `<configDir>/skills/`. */
export async function dropSkills(ideConfigDir: string): Promise<void> {
  for (const name of droppedSkills()) {
    await Deno.remove(join(ideConfigDir, "skills", name), { recursive: true })
      .catch((e) => {
        if (!(e instanceof Deno.errors.NotFound)) throw e;
      });
    console.log(`  [experiment] skill removed from sandbox: ${name}`);
  }
}

/** Install the user-level base instruction into the bench HOME. */
export async function installUserInstruction(home: string): Promise<void> {
  const src = Deno.env.get("ACCEPT_EXP_USER_INSTRUCTION");
  if (!src) return;
  const text = await Deno.readTextFile(src);
  await Deno.mkdir(join(home, ".claude"), { recursive: true });
  await Deno.writeTextFile(join(home, ".claude", "CLAUDE.md"), text);
  console.log(`  [experiment] user CLAUDE.md installed from ${src}`);
}
