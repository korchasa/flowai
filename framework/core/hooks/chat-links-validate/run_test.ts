// Unit tests for the chat-links-validate Stop hook.
// [REF:fr:chat-links.hook | FR-CHAT-LINKS.HOOK]
import { assert, assertEquals, assertStringIncludes } from "@std/assert";
import { dirname, fromFileUrl, join, relative } from "@std/path";
import {
  analyzeAnswer,
  decide,
  extractCandidates,
  type Finding,
  grantedByApp,
  listTreeFiles,
} from "./run.ts";

const RUN_TS = join(dirname(fromFileUrl(import.meta.url)), "run.ts");

function pathsOf(text: string): string[] {
  return extractCandidates(text).map((c) => `${c.form}:${c.path}`);
}

/** A project tree with a few nested files, outside any git work tree. */
async function makeTree(): Promise<string> {
  const root = await Deno.makeTempDir({ prefix: "chat-links-" });
  for (
    const rel of [
      "docs/a.md",
      "src/area/b.ts",
      "packages/web/src/config/app.ts",
      "packages/api/src/config/app.ts",
      "node_modules/pkg/index.js",
    ]
  ) {
    await Deno.mkdir(join(root, dirname(rel)), { recursive: true });
    await Deno.writeTextFile(join(root, rel), "x\n");
  }
  return root;
}

async function git(cwd: string, ...args: string[]): Promise<void> {
  const out = await new Deno.Command("git", {
    args,
    cwd,
    stdout: "null",
    stderr: "null",
  }).output();
  assert(out.success, `git ${args.join(" ")} failed`);
}

async function withTree(fn: (root: string) => Promise<void>): Promise<void> {
  const root = await makeTree();
  try {
    await fn(root);
  } finally {
    await Deno.remove(root, { recursive: true });
  }
}

function kinds(findings: Finding[]): string[] {
  return findings.map((f) => `${f.kind}:${f.path}`);
}

// ---------------------------------------------------------------------------
// Extraction — which tokens count as a claim about a file.
// ---------------------------------------------------------------------------

Deno.test("extract-counts-only-marked-paths", () => {
  const cases: Array<[string, string, string[]]> = [
    ["markdown link", "see [x](docs/a.md)", ["link:docs/a.md"]],
    ["inline code", "see `docs/a.md`", ["code:docs/a.md"]],
    ["bare prose is not a claim", "see docs/a.md", []],
    ["a slash in prose", "Slack/Jira/GitLab and reads/writes", []],
    ["a directory needs a trailing slash", "`src/area/`", ["code:src/area/"]],
    ["a token with no extension is not a file", "`src/area`", []],
    ["a url is not a local path", "[x](https://example.com/a.md)", []],
    ["a git remote is not a local path", "`git@host:group/repo.git`", []],
    ["an argument is not a path", "`--config=conf/a.yml`", []],
    ["a template is not a path", "`docs/<name>.md`", []],
    ["an ellipsis is a template", "`docs/.../a.md`", []],
    ["an image reference", "`registry/app:1.2.3`", []],
    ["a line suffix is stripped", "[a](docs/a.md:12)", ["link:docs/a.md"]],
    ["a line range is stripped", "`docs/a.md:12-30`", ["code:docs/a.md"]],
    ["an anchor is stripped", "[a](docs/a.md#head)", ["link:docs/a.md"]],
    ["a pure anchor is not a path", "[a](#head)", []],
  ];
  for (const [name, text, want] of cases) {
    assertEquals(pathsOf(text), want, name);
  }
});

Deno.test("extract-quoted-regions-count-for-nothing", () => {
  const cases: Array<[string, string]> = [
    ["three-backtick fence", "```\n`docs/a.md`\n```"],
    ["four-backtick fence", "````\n[a](docs/a.md)\n````"],
    ["tilde fence", "~~~\n`docs/a.md`\n~~~"],
    ["fence with an info string", "```bash\n`docs/a.md`\n```"],
    ["unclosed fence", "```\n`docs/a.md`"],
    ["blockquote", "> `docs/a.md`"],
    ["nested blockquote", ">> `docs/a.md`"],
    ["fence inside a quote", "> ```\n> `docs/a.md`\n> ```"],
    ["inner run inside a longer fence", "````\n```\n`docs/a.md`\n```\n````"],
    ["paired inline run", "text ```docs/a.md``` more"],
    [
      "a shorter run does not close a longer fence",
      "````\n```\n[a](docs/a.md)\n````",
    ],
    [
      "the other fence character does not close it",
      "```\n~~~\n[a](docs/a.md)\n```",
    ],
  ];
  for (const [name, text] of cases) {
    assertEquals(pathsOf(text), [], name);
  }
});

Deno.test("extract-text-after-a-closed-fence-is-still-read", () => {
  assertEquals(pathsOf("```\nquoted/x.md\n```\n\nsee [a](docs/a.md)"), [
    "link:docs/a.md",
  ]);
  assertEquals(pathsOf("````\n[a](docs/a.md)\n````\n[b](docs/b.md)"), [
    "link:docs/b.md",
  ]);
});

Deno.test("extract-inline-span-at-line-start-is-not-a-fence", () => {
  assertEquals(pathsOf("```x``` and then [a](docs/a.md)"), ["link:docs/a.md"]);
});

Deno.test("extract-link-text-is-not-counted-twice", () => {
  assertEquals(pathsOf("see [`docs/a.md`](docs/a.md)"), ["link:docs/a.md"]);
});

// ---------------------------------------------------------------------------
// Analysis — the three finding kinds against a real tree.
// ---------------------------------------------------------------------------

Deno.test("broken-link-to-missing-file-is-reported", async () => {
  await withTree(async (root) => {
    const findings = await analyzeAnswer("see [x](docs/missing.md)", root);
    assertEquals(kinds(findings), ["broken-link:docs/missing.md"]);
  });
});

Deno.test("broken-link-lists-matches-found-deeper-in-the-tree", async () => {
  await withTree(async (root) => {
    const findings = await analyzeAnswer("see [b](area/b.ts:3)", root);
    assertEquals(kinds(findings), ["broken-link:area/b.ts"]);
    assertEquals(findings[0].matches, ["src/area/b.ts"]);
  });
});

Deno.test("unopenable-absolute-link-outside-the-session-missing-or-not", async () => {
  await withTree(async (root) => {
    const findings = await analyzeAnswer(
      "see [x](/definitely/not/here/file.md)",
      root,
    );
    assertEquals(kinds(findings), ["unopenable:/definitely/not/here/file.md"]);
  });
});

// User's click check 2026-12-03: every outside form below fails to open in the desktop app, file present.
Deno.test("only-links-the-app-opens-pass", async () => {
  await withTree(async (root) => {
    const outside = await Deno.makeTempDir({ prefix: "chat-links-out-" });
    try {
      await Deno.mkdir(join(outside, "notes"));
      await Deno.writeTextFile(join(outside, "notes", "c.md"), "x\n");
      await Deno.mkdir(join(root, "sub dir"));
      await Deno.writeTextFile(join(root, "sub dir", "b.md"), "x\n");
      const cases: [string, string, string[]][] = [
        ["root-relative link inside", "[a](docs/a.md)", []],
        ["absolute link inside", `[a](${root}/docs/a.md)`, []],
        [
          "angle-bracket link with a space inside",
          `[b](<${root}/sub dir/b.md>)`,
          [],
        ],
        ["absolute link outside", `[c](${outside}/notes/c.md)`, [
          `unopenable:${outside}/notes/c.md`,
        ]],
        ["directory outside", `[n](${outside}/notes/)`, [
          `unopenable:${outside}/notes/`,
        ]],
        ["angle-bracket link outside", `[c](<${outside}/notes/c.md>)`, [
          `unopenable:${outside}/notes/c.md`,
        ]],
        ["file url, even into the session", `[a](file://${root}/docs/a.md)`, [
          `unopenable:${root}/docs/a.md`,
        ]],
        ["tilde target", "[x](~/somewhere/x.md)", [
          "unopenable:~/somewhere/x.md",
        ]],
        [
          "relative link climbing out of the session",
          `[c](${relative(root, outside)}/notes/c.md)`,
          [
            `unopenable:${relative(root, outside)}/notes/c.md`,
          ],
        ],
        // Host and container addresses in backticks are not claims about local files.
        ["absolute path outside in backticks", `\`${outside}/notes/c.md\``, []],
        // The backticks are what the reason text asks for; demanding a link here would demand an unopenable one.
        [
          "existing relative path climbing out, in backticks",
          `\`${relative(root, outside)}/notes/c.md\``,
          [],
        ],
      ];
      for (const [name, text, want] of cases) {
        assertEquals(kinds(await analyzeAnswer(text, root)), want, name);
      }
    } finally {
      await Deno.remove(outside, { recursive: true });
    }
  });
});

Deno.test("the-session-root-not-the-shell-directory-decides-what-opens", async () => {
  await withTree(async (root) => {
    const shell = join(root, "src", "area");
    const findings = await analyzeAnswer(`[a](${root}/docs/a.md)`, root, shell);
    assertEquals(kinds(findings), []);
  });
});

// The app resolves a relative link from the session root wherever the shell has moved with `cd`.
Deno.test("relative-paths-resolve-from-the-session-root-after-a-cd", async () => {
  await withTree(async (root) => {
    const shell = join(root, "src");
    assertEquals(
      kinds(await analyzeAnswer("see [a](docs/a.md)", root, shell)),
      [],
      "a link written from the session root",
    );
    const findings = await analyzeAnswer("see [b](area/b.ts)", root, shell);
    assertEquals(
      kinds(findings),
      ["broken-link:area/b.ts"],
      "a link that resolves only from the shell directory",
    );
    assertEquals(findings[0].matches, ["src/area/b.ts"]);
  });
});

Deno.test("a-link-written-from-the-shell-directory-gets-its-root-path-as-the-hint", async () => {
  await withTree(async (root) => {
    // A clone git ignores is absent from the tree index, so only the shell directory can name the file.
    await git(root, "init", "-q");
    await Deno.writeTextFile(join(root, ".gitignore"), "clones/\n");
    await Deno.mkdir(join(root, "clones", "other", "lib"), { recursive: true });
    await Deno.writeTextFile(
      join(root, "clones", "other", "lib", "c.ts"),
      "x\n",
    );
    const shell = join(root, "clones", "other");
    const findings = await analyzeAnswer("see [c](lib/c.ts)", root, shell);
    assertEquals(kinds(findings), ["broken-link:lib/c.ts"]);
    assertEquals(findings[0].matches, ["clones/other/lib/c.ts"]);
  });
});

// A Markdown link target is a URL: `%20` is a space and `%D0%BA` a Cyrillic letter, and the app opens the decoded path.
Deno.test("percent-encoded-link-target-is-decoded-before-the-check", async () => {
  await withTree(async (root) => {
    await Deno.mkdir(join(root, "sub dir"));
    await Deno.writeTextFile(join(root, "sub dir", "b.md"), "x\n");
    await Deno.writeTextFile(join(root, "docs", "качество воздуха.md"), "x\n");
    const cyrillic = encodeURIComponent("качество воздуха.md");
    const notes =
      "/Users/x/Library/Application%20Support/Claude/side-session-notes/local_1/n.md";
    const cases: [string, string, string[]][] = [
      ["a space in a relative link", "[b](sub%20dir/b.md:3)", []],
      ["a space in an absolute link", `[b](${root}/sub%20dir/b.md)`, []],
      ["a Cyrillic name", `[к](docs/${cyrillic})`, []],
      [
        "a missing file is reported under its decoded name",
        "[n](docs/no%20file.md)",
        [
          "broken-link:docs/no file.md",
        ],
      ],
      // Decoded, the path lies in a folder the app grants, so it is checked for existence, not refused as outside.
      ["a granted folder with an encoded space", `[n](${notes})`, [
        "broken-link:/Users/x/Library/Application Support/Claude/side-session-notes/local_1/n.md",
      ]],
      ["a malformed escape is kept as written", "[m](docs/100%zz.md)", [
        "broken-link:docs/100%zz.md",
      ]],
      // A code span is literal text, not a URL.
      ["a code span is not decoded", "`sub%20dir/b.md`", []],
    ];
    for (const [name, text, want] of cases) {
      assertEquals(kinds(await analyzeAnswer(text, root)), want, name);
    }
  });
});

Deno.test("folders-the-app-grants-every-session", () => {
  const cases: [string, boolean][] = [
    ["/private/tmp/claude-501/-Users-x-proj/0a1b/scratchpad/out.md", true],
    ["/tmp/claude-501/-Users-x-proj/0a1b/scratchpad/out.md", true],
    [
      "/Users/x/Library/Application Support/Claude-work/side-session-notes/local_1/n.md",
      true,
    ],
    [
      "/Users/x/Library/Application Support/Claude/side-session-notes/local_1/n.md",
      true,
    ],
    ["/private/tmp/claude-501/-Users-x-proj/0a1b/tasks/out.md", false],
    ["/Users/x/www/draft/README.md", false],
  ];
  for (const [path, want] of cases) {
    assertEquals(grantedByApp(path), want, path);
  }
});

Deno.test("extract-angle-bracket-link-target-is-a-claim", () => {
  // CommonMark lets a link target sit in <...>, which also admits spaces.
  assertEquals(pathsOf("see [a](<docs/a.md>) and [b](</abs/my dir/b.ts:4>)"), [
    "link:docs/a.md",
    "link:/abs/my dir/b.ts",
  ]);
  // Spaces stay a non-path outside the brackets, and a template stays a template inside them.
  assertEquals(pathsOf("[c](docs/my file.md) [t](<docs/{name}.md>)"), []);
});

Deno.test("broken-link-in-angle-brackets-is-reported", async () => {
  await withTree(async (root) => {
    const findings = await analyzeAnswer(
      `see [a](<${root}/docs/a.md>) [b](<docs/nope.md>) [c](</definitely/not here/dir/>)`,
      root,
    );
    assertEquals(kinds(findings), [
      "broken-link:docs/nope.md",
      "unopenable:/definitely/not here/dir/",
    ]);
  });
});

Deno.test("broken-link-absolute-inside-project-resolves", async () => {
  await withTree(async (root) => {
    const ok = await analyzeAnswer(`see [a](${root}/docs/a.md)`, root);
    assertEquals(ok, []);
    const bad = await analyzeAnswer(`see [a](${root}/docs/nope.md)`, root);
    assertEquals(kinds(bad), ["broken-link:docs/nope.md"]);
  });
});

Deno.test("missing-link-existing-path-in-backticks-is-reported", async () => {
  await withTree(async (root) => {
    const findings = await analyzeAnswer("edit `docs/a.md:4` now", root);
    assertEquals(kinds(findings), ["missing-link:docs/a.md"]);
  });
});

Deno.test("missing-link-existing-directory-in-backticks-is-reported", async () => {
  await withTree(async (root) => {
    const findings = await analyzeAnswer("look in `src/area/`", root);
    assertEquals(kinds(findings), ["missing-link:src/area/"]);
  });
});

Deno.test("baseless-path-lists-full-paths", async () => {
  await withTree(async (root) => {
    const findings = await analyzeAnswer("the file `src/config/app.ts`", root);
    assertEquals(kinds(findings), ["baseless:src/config/app.ts"]);
    assertEquals(findings[0].matches, [
      "packages/api/src/config/app.ts",
      "packages/web/src/config/app.ts",
    ]);
  });
});

Deno.test("backtick-path-with-no-file-anywhere-is-left-alone", async () => {
  await withTree(async (root) => {
    // A file still to be created, or a path on a server: backticks are right.
    assertEquals(await analyzeAnswer("I will create `docs/new.md`", root), []);
    assertEquals(
      await analyzeAnswer("on the host `/etc/nginx/nginx.conf`", root),
      [],
    );
  });
});

Deno.test("correct-links-produce-no-finding", async () => {
  await withTree(async (root) => {
    const text =
      "See [a.md:3](docs/a.md) and [b](src/area/b.ts:10) and [dir](src/area/).";
    assertEquals(await analyzeAnswer(text, root), []);
  });
});

Deno.test("same-path-is-reported-once", async () => {
  await withTree(async (root) => {
    const findings = await analyzeAnswer(
      "[x](docs/nope.md) and again `docs/nope.md` and [y](docs/nope.md)",
      root,
    );
    assertEquals(findings.length, 1);
  });
});

Deno.test("tree-index-skips-node-modules-outside-git", async () => {
  await withTree(async (root) => {
    const files = await listTreeFiles(root);
    assert(files.includes("docs/a.md"));
    assert(!files.some((f) => f.startsWith("node_modules/")));
  });
});

Deno.test("tree-index-honours-gitignore-inside-git", async () => {
  await withTree(async (root) => {
    await git(root, "init", "-q");
    await Deno.writeTextFile(join(root, ".gitignore"), "packages/api/\n");
    const files = await listTreeFiles(root);
    assert(files.includes("packages/web/src/config/app.ts"));
    assert(!files.includes("packages/api/src/config/app.ts"));
  });
});

// ---------------------------------------------------------------------------
// Decision and the hook entry point.
// ---------------------------------------------------------------------------

const ONE_FINDING: Finding[] = [{
  kind: "broken-link",
  form: "link",
  raw: "[x](docs/missing.md)",
  path: "docs/missing.md",
  matches: [],
}];

Deno.test("decide-blocks-with-a-short-correction-request", () => {
  const decision = decide({}, ONE_FINDING);
  assert(decision.block);
  assertStringIncludes(decision.reason!, "docs/missing.md");
  assertStringIncludes(decision.reason!, "Do NOT repeat the answer");
  assertStringIncludes(decision.reason!, "Link rules:");
});

Deno.test("decide-describes-every-finding-kind", () => {
  const reason = decide({}, [
    ...ONE_FINDING,
    {
      kind: "missing-link",
      form: "code",
      raw: "docs/a.md",
      path: "docs/a.md",
      matches: [],
    },
    {
      kind: "baseless",
      form: "code",
      raw: "config/app.ts",
      path: "config/app.ts",
      matches: ["src/config/app.ts"],
    },
  ]).reason!;
  assertStringIncludes(reason, "3 file-path problems");
  assertStringIncludes(reason, "Broken link");
  assertStringIncludes(reason, "[docs/a.md](docs/a.md)");
  assertStringIncludes(reason, "src/config/app.ts");
});

Deno.test("decide-stop-hook-active-lets-the-turn-end", () => {
  assertEquals(decide({ stop_hook_active: true }, ONE_FINDING), {
    block: false,
  });
});

Deno.test("decide-no-findings-lets-the-turn-end", () => {
  assertEquals(decide({}, []), { block: false });
});

/** Run the hook as Claude Code does; an empty `projectDir` stands for a host that sets no CLAUDE_PROJECT_DIR. */
async function runHook(payload: unknown, projectDir = ""): Promise<string> {
  const child = new Deno.Command(Deno.execPath(), {
    args: ["run", "-A", RUN_TS],
    env: { CLAUDE_PROJECT_DIR: projectDir },
    stdin: "piped",
    stdout: "piped",
    stderr: "piped",
  }).spawn();
  const writer = child.stdin.getWriter();
  await writer.write(new TextEncoder().encode(JSON.stringify(payload)));
  await writer.close();
  const out = await child.output();
  assertEquals(out.code, 0);
  return new TextDecoder().decode(out.stdout).trim();
}

Deno.test("main-takes-the-session-root-from-the-host", async () => {
  await withTree(async (root) => {
    const stdout = await runHook({
      cwd: join(root, "src", "area"),
      last_assistant_message:
        `See [a](${root}/docs/a.md) and [c](/definitely/not/here/c.md).`,
    }, root);
    const parsed = JSON.parse(stdout);
    assertEquals(parsed.decision, "block");
    assertStringIncludes(parsed.reason, "add its folder to the session");
    assert(
      !parsed.reason.includes("docs/a.md"),
      `the link into the session root was reported:\n${parsed.reason}`,
    );
  });
});

Deno.test("main-resolves-relative-paths-from-the-session-root-after-a-cd", async () => {
  await withTree(async (root) => {
    const shell = join(root, "src");
    assertEquals(
      await runHook({
        cwd: shell,
        last_assistant_message: "See [a](docs/a.md).",
      }, root),
      "",
      "a link written from the session root was blocked",
    );
    const stdout = await runHook({
      cwd: shell,
      last_assistant_message: "See [b](area/b.ts).",
    }, root);
    assert(
      stdout !== "",
      "a link that resolves only from the shell directory passed",
    );
    assertStringIncludes(JSON.parse(stdout).reason, "`src/area/b.ts`");
  });
});

Deno.test("main-blocks-on-a-broken-link", async () => {
  await withTree(async (root) => {
    const stdout = await runHook({
      cwd: root,
      last_assistant_message: "Done, see [x](docs/missing.md).",
    });
    const parsed = JSON.parse(stdout);
    assertEquals(parsed.decision, "block");
    assertStringIncludes(parsed.reason, "docs/missing.md");
  });
});

Deno.test("main-is-silent-on-a-clean-answer-and-on-stop-hook-active", async () => {
  await withTree(async (root) => {
    assertEquals(
      await runHook({
        cwd: root,
        last_assistant_message: "See [a](docs/a.md).",
      }),
      "",
    );
    assertEquals(
      await runHook({
        cwd: root,
        stop_hook_active: true,
        last_assistant_message: "See [x](docs/missing.md).",
      }),
      "",
    );
  });
});

Deno.test("main-fails-open-on-bad-input", async () => {
  const child = new Deno.Command(Deno.execPath(), {
    args: ["run", "-A", RUN_TS],
    stdin: "piped",
    stdout: "piped",
    stderr: "piped",
  }).spawn();
  const writer = child.stdin.getWriter();
  await writer.write(new TextEncoder().encode("not json"));
  await writer.close();
  const out = await child.output();
  assertEquals(out.code, 0);
  assertEquals(new TextDecoder().decode(out.stdout).trim(), "");
});
