import { join } from "@std/path";
import { parse as parseYaml } from "@std/yaml";
import {
  agentToCodexToml,
  resolveSkillModel,
  transformAgent,
} from "./cli-internals.ts";
import { isSkillExcluded } from "./experiment_arm.ts";

const TMP_DIR = join(Deno.cwd(), "tmp");

/**
 * Writes content to a file in the specified directory. Returns the absolute path.
 * Used to persist prompt/evidence data in run directories for debugging.
 */
export async function writeRunFile(
  dir: string,
  name: string,
  content: string,
): Promise<string> {
  const filePath = join(dir, name);
  await Deno.writeTextFile(filePath, content);
  return filePath;
}

/**
 * Creates a temporary directory in ./tmp with a unique name.
 * Cleans up old directories if needed.
 */
export async function createTempDir(prefix = "bench"): Promise<string> {
  await Deno.mkdir(TMP_DIR, { recursive: true });
  const uniqueId = crypto.randomUUID().slice(0, 8);
  const tempDir = join(TMP_DIR, `${prefix}-${uniqueId}`);
  await Deno.mkdir(tempDir, { recursive: true });
  return tempDir;
}

/**
 * Runs a git command in the specified directory.
 */
export async function runGit(cwd: string, args: string[]) {
  const cmd = new Deno.Command("git", {
    args,
    cwd,
    stdout: "piped",
    stderr: "piped",
  });
  const output = await cmd.output();
  if (!output.success) {
    const stderr = new TextDecoder().decode(output.stderr);
    throw new Error(`Git command failed: git ${args.join(" ")}\n${stderr}`);
  }
  return output;
}

/**
 * Initializes a git repository in the specified directory with a default user.
 */
export async function setupGitRepo(path: string) {
  await runGit(path, ["init"]);
  await runGit(path, ["config", "user.name", "Benchmark Bot"]);
  await runGit(path, ["config", "user.email", "bot@example.com"]);
}

/**
 * Recursively copies a directory or file, skipping specified directory names
 * and every file for which `skipFile` returns true.
 */
export async function copyRecursive(
  src: string,
  dest: string,
  skipDirs: string[] = [],
  skipFile: (name: string) => boolean = () => false,
) {
  const stat = await Deno.stat(src);
  const name = src.split(/[\\/]/).pop();
  if (stat.isDirectory) {
    if (name && skipDirs.includes(name)) {
      return;
    }
    await Deno.mkdir(dest, { recursive: true });
    for await (const entry of Deno.readDir(src)) {
      await copyRecursive(
        join(src, entry.name),
        join(dest, entry.name),
        skipDirs,
        skipFile,
      );
    }
  } else if (!(name && skipFile(name))) {
    await Deno.copyFile(src, dest);
  }
}

/**
 * A primitive's own unit test (`*_test.ts`, `*.test.ts`). It belongs to this
 * repo's gate, not to the sandbox project: copied in, it joins the sandbox's
 * `deno test` run and can turn a fixture baseline red (2026-10-04, the
 * `tasks-overview` tests that spawn Python).
 */
function isPrimitiveUnitTest(name: string): boolean {
  return name.endsWith("_test.ts") || name.endsWith(".test.ts");
}

/**
 * Copies pack-structured framework/ into flat IDE config dir,
 * matching flowai CLI sync behavior:
 * - Skills: framework/<pack>/skills/<name>/ → dest/skills/<name>/ (as-is, skip acceptance-tests/runs/tmp)
 * - Agents: framework/<pack>/agents/<name>.md → dest/agents/<name>.md (frontmatter transformed per IDE)
 * - Hooks: framework/<pack>/hooks/<name>/ → dest/scripts/<name>/ (when present)
 */
/**
 * Read a copied SKILL.md, resolve its abstract model tier in place, and write
 * it back. No-op if the file is absent (the source-level validator flags a
 * primitive without SKILL.md separately).
 */
async function resolveSkillModelInPlace(
  skillMdPath: string,
  ideName: string,
): Promise<void> {
  let raw: string;
  try {
    raw = await Deno.readTextFile(skillMdPath);
  } catch (e) {
    if (e instanceof Deno.errors.NotFound) return;
    throw e;
  }
  const resolved = resolveSkillModel(raw, ideName);
  if (resolved !== raw) await Deno.writeTextFile(skillMdPath, resolved);
}

export async function copyFrameworkToIdeDir(
  frameworkPath: string,
  ideConfigDir: string,
  ideName: string = "claude",
  allowedPacks?: string[],
) {
  const skipDirs = ["acceptance-tests", "runs", "tmp"];

  console.log(
    `  Copying packs: ${allowedPacks ? allowedPacks.join(", ") : "all"}`,
  );

  for await (const pack of Deno.readDir(frameworkPath)) {
    if (!pack.isDirectory) continue;

    // Filter packs if allowedPacks is specified
    if (allowedPacks && !allowedPacks.includes(pack.name)) continue;

    const packDir = join(frameworkPath, pack.name);

    // Check if this is a pack (has pack.yaml) or a legacy dir
    try {
      await Deno.stat(join(packDir, "pack.yaml"));
    } catch {
      continue; // Not a pack, skip
    }

    // Copy skills: framework/<pack>/skills/<name>/ → dest/skills/<name>/
    const skillsDir = join(packDir, "skills");
    try {
      for await (const skill of Deno.readDir(skillsDir)) {
        if (!skill.isDirectory) continue;
        if (isSkillExcluded(skill.name)) continue; // experiment arm only
        const dstDir = join(ideConfigDir, "skills", skill.name);
        await copyRecursive(
          join(skillsDir, skill.name),
          dstDir,
          skipDirs,
          isPrimitiveUnitTest,
        );
        // Resolve abstract model tiers (e.g. `model: cheap`) the same way the
        // agent path does — otherwise the tier reaches the IDE CLI raw and the
        // agent crashes with `model 'cheap' not found` when the skill loads.
        await resolveSkillModelInPlace(join(dstDir, "SKILL.md"), ideName);
      }
    } catch { /* no skills/ in pack */ }

    // Copy agents with IDE-specific frontmatter transformation
    const agentsDir = join(packDir, "agents");
    try {
      for await (const agent of Deno.readDir(agentsDir)) {
        if (!agent.isFile || !agent.name.endsWith(".md")) continue;
        const destAgentsDir = join(ideConfigDir, "agents");
        await Deno.mkdir(destAgentsDir, { recursive: true });
        const raw = await Deno.readTextFile(join(agentsDir, agent.name));
        const transformed = transformAgent(raw, ideName);
        await Deno.writeTextFile(join(destAgentsDir, agent.name), transformed);
      }
    } catch { /* no agents/ in pack */ }

    // Copy assets: framework/<pack>/assets/ → dest/assets/
    const assetsDir = join(packDir, "assets");
    try {
      await copyRecursive(assetsDir, join(ideConfigDir, "assets"), skipDirs);
    } catch { /* no assets/ in pack */ }

    // Copy hooks: framework/<pack>/hooks/<name>/ → dest/scripts/<name>/
    const hooksDir = join(packDir, "hooks");
    try {
      for await (const hook of Deno.readDir(hooksDir)) {
        if (!hook.isDirectory) continue;
        await copyRecursive(
          join(hooksDir, hook.name),
          join(ideConfigDir, "scripts", hook.name),
          [],
          isPrimitiveUnitTest,
        );
      }
    } catch { /* no hooks/ in pack */ }
  }
}

/**
 * Registers every hook that `copyFrameworkToIdeDir` copied into
 * `<ideConfigDir>/scripts/<name>/` in `<ideConfigDir>/settings.json`, in the
 * shape the plugin build writes into `hooks/hooks.json`. A user who installs
 * the plugin runs with these hooks, so a Claude sandbox without them measures
 * an agent no user meets. The command reaches the script through
 * `$CLAUDE_PROJECT_DIR`, which Claude Code sets for every hook. Writes nothing
 * when no hook was copied; refuses to overwrite a settings file a fixture
 * brought, since merging two hook sets silently would hide one of them.
 */
// implements [REF:fr:accept-isolation | FR-ACCEPT-ISOLATION]
export async function registerClaudeSandboxHooks(
  ideConfigDir: string,
): Promise<void> {
  const scriptsDir = join(ideConfigDir, "scripts");
  const names: string[] = [];
  try {
    for await (const e of Deno.readDir(scriptsDir)) {
      if (e.isDirectory) names.push(e.name);
    }
  } catch (e) {
    if (e instanceof Deno.errors.NotFound) return;
    throw e;
  }
  names.sort();

  type HookSpec = { type: "command"; command: string; timeout?: number };
  const events: Record<string, { matcher: string; hooks: HookSpec[] }[]> = {};
  for (const name of names) {
    const meta = parseYaml(
      await Deno.readTextFile(join(scriptsDir, name, "hook.yaml")),
    ) as Record<string, unknown>;
    const event = typeof meta.event === "string" ? meta.event : "";
    if (event === "") {
      throw new Error(`hook ${name}: hook.yaml has no 'event'`);
    }
    // `--no-lock`: the script sits inside the sandbox project, so Deno would
    // write the project's `deno.lock` after the agent's last action, and a
    // scenario that checks for a clean tree would fail on a file the agent
    // never made. The plugin's hooks run from the plugin root and write none.
    const spec: HookSpec = {
      type: "command",
      command:
        `deno run -A --no-lock "$CLAUDE_PROJECT_DIR/.claude/scripts/${name}/run.ts"`,
    };
    if (typeof meta.timeout === "number") spec.timeout = meta.timeout;
    const matcher = typeof meta.matcher === "string" ? meta.matcher : "";
    (events[event] ??= []).push({ matcher, hooks: [spec] });
  }
  if (Object.keys(events).length === 0) return;

  const sorted: typeof events = {};
  for (const ev of Object.keys(events).sort()) sorted[ev] = events[ev];
  const settingsPath = join(ideConfigDir, "settings.json");
  try {
    await Deno.stat(settingsPath);
    throw new Error(
      `${settingsPath} already exists; the sandbox hooks would overwrite it`,
    );
  } catch (e) {
    if (!(e instanceof Deno.errors.NotFound)) throw e;
  }
  await Deno.writeTextFile(
    settingsPath,
    JSON.stringify({ hooks: sorted }, null, 2) + "\n",
  );
}

/**
 * Installs every pack agent as a dispatchable Codex role,
 * `<codexHome>/agents/<name>.toml` (see `agentToCodexToml`). The IDE-dir copy
 * above still writes the `.md` form under `<sandbox>/.codex/agents/` for the
 * evidence collector and for prose that lists that directory, but Codex only
 * dispatches what sits in `CODEX_HOME`. Returns the installed agent names.
 */
export async function installCodexAgents(
  frameworkPath: string,
  codexHome: string,
  model: string,
  allowedPacks?: string[],
): Promise<string[]> {
  const written: string[] = [];
  for await (const pack of Deno.readDir(frameworkPath)) {
    if (!pack.isDirectory) continue;
    if (allowedPacks && !allowedPacks.includes(pack.name)) continue;
    const agentsDir = join(frameworkPath, pack.name, "agents");
    let entries: Deno.DirEntry[];
    try {
      entries = await Array.fromAsync(Deno.readDir(agentsDir));
    } catch (e) {
      if (e instanceof Deno.errors.NotFound) continue;
      throw e;
    }
    for (const agent of entries) {
      if (!agent.isFile || !agent.name.endsWith(".md")) continue;
      const raw = await Deno.readTextFile(join(agentsDir, agent.name));
      const name = agent.name.slice(0, -".md".length);
      const destDir = join(codexHome, "agents");
      await Deno.mkdir(destDir, { recursive: true });
      await Deno.writeTextFile(
        join(destDir, `${name}.toml`),
        agentToCodexToml(raw, model),
      );
      written.push(name);
    }
  }
  return written.sort();
}
