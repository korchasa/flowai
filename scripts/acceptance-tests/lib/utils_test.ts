import { assertEquals, assertStringIncludes } from "@std/assert";
import { join } from "@std/path";
import {
  copyFrameworkToIdeDir,
  installCodexAgents,
  registerClaudeSandboxHooks,
  writeRunFile,
} from "./utils.ts";

/**
 * A user who installs the plugin gets every pack hook registered; a sandbox
 * that only copies the hook scripts measures the agent without them. On
 * 2026-12-03 `agents-rules-file-links-outside` failed on a link the turn-end
 * check blocks, because the check never ran in the sandbox.
 */
Deno.test("registerClaudeSandboxHooks registers every copied hook the way the plugin does", async () => {
  const root = await Deno.makeTempDir({ prefix: "sandbox-hooks-" });
  try {
    const frameworkPath = await buildTestFrameworkTree(root);
    const packDir = join(frameworkPath, "testpack");
    for (
      const [name, yaml] of [
        ["turn-end-check", "event: Stop\ntimeout: 30\n"],
        ["after-edit", 'event: PostToolUse\nmatcher: "Write|Edit"\n'],
      ]
    ) {
      const hookDir = join(packDir, "hooks", name);
      await Deno.mkdir(hookDir, { recursive: true });
      await Deno.writeTextFile(join(hookDir, "hook.yaml"), yaml);
      await Deno.writeTextFile(join(hookDir, "run.ts"), "");
    }
    const ideConfigDir = join(root, ".claude");
    await copyFrameworkToIdeDir(frameworkPath, ideConfigDir, "claude", [
      "testpack",
    ]);

    await registerClaudeSandboxHooks(ideConfigDir);

    const settings = JSON.parse(
      await Deno.readTextFile(join(ideConfigDir, "settings.json")),
    );
    assertEquals(settings, {
      hooks: {
        PostToolUse: [{
          matcher: "Write|Edit",
          hooks: [{
            type: "command",
            command:
              'deno run -A --no-lock "$CLAUDE_PROJECT_DIR/.claude/scripts/after-edit/run.ts"',
          }],
        }],
        Stop: [{
          matcher: "",
          hooks: [{
            type: "command",
            command:
              'deno run -A --no-lock "$CLAUDE_PROJECT_DIR/.claude/scripts/turn-end-check/run.ts"',
            timeout: 30,
          }],
        }],
      },
    });
  } finally {
    await Deno.remove(root, { recursive: true });
  }
});

/**
 * The sandbox copies hook scripts into the project, next to the fixture's own
 * `deno.json`, and the turn-end hook runs after the agent's last action. A
 * lock file Deno writes there is left in the tree the scenario then checks for
 * cleanliness, and the agent never had a chance to remove it.
 */
Deno.test("registerClaudeSandboxHooks: a registered hook leaves no deno.lock in the project", async () => {
  const root = await Deno.makeTempDir({ prefix: "sandbox-hooks-lock-" });
  try {
    const frameworkPath = await buildTestFrameworkTree(root);
    const hookDir = join(frameworkPath, "testpack", "hooks", "turn-end-check");
    await Deno.mkdir(hookDir, { recursive: true });
    await Deno.writeTextFile(join(hookDir, "hook.yaml"), "event: Stop\n");
    await Deno.writeTextFile(
      join(hookDir, "run.ts"),
      'import { join } from "jsr:@std/path";\nconsole.log(join("a", "b"));\n',
    );
    const project = join(root, "project");
    const ideConfigDir = join(project, ".claude");
    await Deno.mkdir(project, { recursive: true });
    await Deno.writeTextFile(join(project, "deno.json"), "{}\n");
    await copyFrameworkToIdeDir(frameworkPath, ideConfigDir, "claude", [
      "testpack",
    ]);
    await registerClaudeSandboxHooks(ideConfigDir);
    const settings = JSON.parse(
      await Deno.readTextFile(join(ideConfigDir, "settings.json")),
    );
    const command: string = settings.hooks.Stop[0].hooks[0].command;

    const out = await new Deno.Command("sh", {
      args: ["-c", command],
      cwd: project,
      env: { CLAUDE_PROJECT_DIR: project },
      stdin: "null",
      stdout: "piped",
      stderr: "piped",
    }).output();

    assertEquals(
      out.code,
      0,
      `hook failed: ${new TextDecoder().decode(out.stderr)}`,
    );
    const entries: string[] = [];
    for await (const e of Deno.readDir(project)) entries.push(e.name);
    assertEquals(entries.sort(), [".claude", "deno.json"]);
  } finally {
    await Deno.remove(root, { recursive: true });
  }
});

Deno.test("registerClaudeSandboxHooks writes nothing when no hook was copied", async () => {
  const root = await Deno.makeTempDir({ prefix: "sandbox-nohooks-" });
  try {
    const frameworkPath = await buildTestFrameworkTree(root);
    const ideConfigDir = join(root, ".claude");
    await copyFrameworkToIdeDir(frameworkPath, ideConfigDir, "claude", [
      "testpack",
    ]);

    await registerClaudeSandboxHooks(ideConfigDir);

    let written = true;
    try {
      await Deno.stat(join(ideConfigDir, "settings.json"));
    } catch (e) {
      if (!(e instanceof Deno.errors.NotFound)) throw e;
      written = false;
    }
    assertEquals(written, false);
  } finally {
    await Deno.remove(root, { recursive: true });
  }
});

Deno.test("writeRunFile writes content and returns path", async () => {
  const dir = await Deno.makeTempDir();
  try {
    const path = await writeRunFile(dir, "test-output.md", "hello world");
    assertEquals(path, join(dir, "test-output.md"));
    const content = await Deno.readTextFile(path);
    assertEquals(content, "hello world");
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("writeRunFile overwrites existing file", async () => {
  const dir = await Deno.makeTempDir();
  try {
    await writeRunFile(dir, "out.md", "first");
    const path = await writeRunFile(dir, "out.md", "second");
    const content = await Deno.readTextFile(path);
    assertEquals(content, "second");
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

/**
 * Build a minimal pack tree on disk for copyFrameworkToIdeDir tests.
 * Layout:
 *   <root>/framework/<pack>/pack.yaml
 *   <root>/framework/<pack>/skills/<skill>/SKILL.md
 */
async function buildTestFrameworkTree(root: string): Promise<string> {
  const frameworkPath = join(root, "framework");
  const packDir = join(frameworkPath, "testpack");
  await Deno.mkdir(packDir, { recursive: true });
  await Deno.writeTextFile(join(packDir, "pack.yaml"), "name: testpack\n");

  // Skill primitive
  const skillDir = join(packDir, "skills", "demo-skill");
  await Deno.mkdir(skillDir, { recursive: true });
  await Deno.writeTextFile(
    join(skillDir, "SKILL.md"),
    "---\nname: demo-skill\ndescription: Demo skill.\n---\n\n# Demo Skill\n",
  );

  return frameworkPath;
}

Deno.test("copyFrameworkToIdeDir copies skills into dest/skills/", async () => {
  const root = await Deno.makeTempDir({ prefix: "copyfw-skills-" });
  try {
    const frameworkPath = await buildTestFrameworkTree(root);
    const ideConfigDir = join(root, ".claude");
    await copyFrameworkToIdeDir(frameworkPath, ideConfigDir, "claude", [
      "testpack",
    ]);

    const skillPath = join(ideConfigDir, "skills", "demo-skill", "SKILL.md");
    const content = await Deno.readTextFile(skillPath);
    assertStringIncludes(content, "name: demo-skill");
  } finally {
    await Deno.remove(root, { recursive: true });
  }
});

/**
 * A primitive's own unit tests are for this repo, not for the sandbox project.
 * Copied in, they join the sandbox's `deno test` run: on 2026-10-04 the five
 * `tasks-overview` tests (they spawn Python, which `--allow-read --allow-write`
 * forbids) turned the fixture baseline of two `review` scenarios red.
 */
Deno.test("copyFrameworkToIdeDir leaves primitive unit tests out of the sandbox", async () => {
  const root = await Deno.makeTempDir({ prefix: "copyfw-tests-" });
  try {
    const frameworkPath = await buildTestFrameworkTree(root);
    const packDir = join(frameworkPath, "testpack");
    const place = async (rel: string) => {
      await Deno.mkdir(join(packDir, rel, ".."), { recursive: true });
      await Deno.writeTextFile(join(packDir, rel), "// x\n");
    };
    await place("skills/demo-skill/scripts/run.py");
    await place("skills/demo-skill/scripts/run_test.ts");
    await place("hooks/demo-hook/run.ts");
    await place("hooks/demo-hook/run_test.ts");
    const ideConfigDir = join(root, ".codex");
    await copyFrameworkToIdeDir(frameworkPath, ideConfigDir, "codex", [
      "testpack",
    ]);

    const exists = async (rel: string) => {
      try {
        await Deno.stat(join(ideConfigDir, rel));
        return true;
      } catch {
        return false;
      }
    };
    assertEquals(
      {
        script: await exists("skills/demo-skill/scripts/run.py"),
        skillTest: await exists("skills/demo-skill/scripts/run_test.ts"),
        hook: await exists("scripts/demo-hook/run.ts"),
        hookTest: await exists("scripts/demo-hook/run_test.ts"),
      },
      {
        script: true,
        skillTest: false,
        hook: true,
        hookTest: false,
      },
    );
  } finally {
    await Deno.remove(root, { recursive: true });
  }
});

Deno.test("copyFrameworkToIdeDir resolves abstract model tier in skills", async () => {
  const root = await Deno.makeTempDir({ prefix: "copyfw-model-" });
  try {
    const frameworkPath = join(root, "framework");
    const packDir = join(frameworkPath, "testpack");
    const skillDir = join(packDir, "skills", "cheap-skill");
    await Deno.mkdir(skillDir, { recursive: true });
    await Deno.writeTextFile(join(packDir, "pack.yaml"), "name: testpack\n");
    await Deno.writeTextFile(
      join(skillDir, "SKILL.md"),
      "---\nname: cheap-skill\ndescription: d\nmodel: cheap\n---\n\n# Body\n",
    );

    const ideConfigDir = join(root, ".claude");
    await copyFrameworkToIdeDir(frameworkPath, ideConfigDir, "claude", [
      "testpack",
    ]);

    const content = await Deno.readTextFile(
      join(ideConfigDir, "skills", "cheap-skill", "SKILL.md"),
    );
    // The raw tier must NOT survive — it would crash the IDE CLI on invoke.
    assertEquals(content.includes("model: cheap"), false);
    // The tier resolves to a model + effort pair.
    assertStringIncludes(content, "model: sonnet");
    assertStringIncludes(content, "effort: low");
  } finally {
    await Deno.remove(root, { recursive: true });
  }
});

Deno.test("copyFrameworkToIdeDir installs every skill without disable-model-invocation", async () => {
  const root = await Deno.makeTempDir({ prefix: "copyfw-noflag-" });
  try {
    const frameworkPath = await buildTestFrameworkTree(root);
    const ideConfigDir = join(root, ".claude");
    await copyFrameworkToIdeDir(frameworkPath, ideConfigDir, "claude", [
      "testpack",
    ]);

    // [REF:fr:packs.agent-commit | FR-PACKS.AGENT-COMMIT]: there is no user-only kind, so the harness must
    // never hide a primitive from the model.
    const skillPath = join(ideConfigDir, "skills", "demo-skill", "SKILL.md");
    const skillContent = await Deno.readTextFile(skillPath);
    assertEquals(skillContent.includes("disable-model-invocation"), false);
  } finally {
    await Deno.remove(root, { recursive: true });
  }
});

// The IDE-dir copy writes agents as `.md`, which codex ignores; a codex run
// needs each pack agent as `$CODEX_HOME/agents/<name>.toml` to dispatch it.
Deno.test("installCodexAgents writes one TOML role per pack agent into CODEX_HOME", async () => {
  const root = await Deno.makeTempDir({ prefix: "codex-agents-" });
  try {
    const frameworkPath = await buildTestFrameworkTree(root);
    const agentsDir = join(frameworkPath, "testpack", "agents");
    await Deno.mkdir(agentsDir, { recursive: true });
    await Deno.writeTextFile(
      join(agentsDir, "demo-agent.md"),
      "---\nname: demo-agent\ndescription: Demo agent.\nmodel: smart\n---\n\nDo the demo.\n",
    );
    const codexHome = join(root, "home", ".codex");
    const written = await installCodexAgents(
      frameworkPath,
      codexHome,
      "gpt-5.6-sol",
      ["testpack"],
    );
    assertEquals(written, ["demo-agent"]);
    const toml = await Deno.readTextFile(
      join(codexHome, "agents", "demo-agent.toml"),
    );
    assertStringIncludes(toml, 'name = "demo-agent"');
    assertStringIncludes(toml, 'model = "gpt-5.6-sol"');
    assertStringIncludes(toml, "Do the demo.");
  } finally {
    await Deno.remove(root, { recursive: true });
  }
});

Deno.test("installCodexAgents skips packs outside the allowed list", async () => {
  const root = await Deno.makeTempDir({ prefix: "codex-agents-" });
  try {
    const frameworkPath = await buildTestFrameworkTree(root);
    const agentsDir = join(frameworkPath, "testpack", "agents");
    await Deno.mkdir(agentsDir, { recursive: true });
    await Deno.writeTextFile(
      join(agentsDir, "demo-agent.md"),
      "---\nname: demo-agent\ndescription: Demo agent.\n---\n\nDo the demo.\n",
    );
    const codexHome = join(root, "home", ".codex");
    const written = await installCodexAgents(
      frameworkPath,
      codexHome,
      "gpt-5.6-sol",
      ["core"],
    );
    assertEquals(written, []);
  } finally {
    await Deno.remove(root, { recursive: true });
  }
});
