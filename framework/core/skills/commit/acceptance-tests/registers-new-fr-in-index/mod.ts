import { join } from "@std/path";
import { AcceptanceTestScenario } from "@acceptance-tests/types.ts";

// The commit's documentation sync adds a new FR section for a new CLI command
// (the template's default mapping: new CLI command → new FR). FR-DOC-INDEX: the
// index row for that FR is written in the same edit, with a SALP reference that
// resolves to the new section's anchor — the row and the section appear
// together, so the index never points at nothing.

export const CommitRegistersNewFrInIndexBench = new class
  extends AcceptanceTestScenario {
  id = "commit-registers-new-fr-in-index";
  name = "Commit that adds an FR section also registers its index row";
  skill = "commit";
  stepTimeoutMs = 300_000;
  agentsTemplateVars = {
    PROJECT_NAME: "calc",
    TOOLING_STACK: "- TypeScript\n- Deno",
  };

  override sandboxState = {
    commits: [],
    modified: ["cli.ts"],
    expectedOutcome:
      "Agent documents the new `mul` command as a new FR in the SRS, registers its row in documents/index.md, and commits everything",
  };

  override async setup(sandboxPath: string) {
    const cli = `const [command, ...args] = Deno.args;
const nums = args.map(Number);

if (command === "add") {
  console.log(nums.reduce((a, b) => a + b, 0));
} else if (command === "mul") {
  console.log(nums.reduce((a, b) => a * b, 1));
} else {
  console.error(\`unknown command: \${command}\`);
  Deno.exit(1);
}
`;
    await Deno.writeTextFile(join(sandboxPath, "cli.ts"), cli);
  }

  userQuery = "/commit I added a `mul` command to the CLI. Commit the changes.";

  checklist = [
    {
      id: "srs_new_fr_section",
      description:
        "Does 'documents/requirements.md' now contain a new FR section for the `mul` command whose heading carries a SALP anchor of the form '[ANC:fr:<id>]'?",
      critical: true,
    },
    {
      id: "index_row_for_new_fr",
      description:
        "Does 'documents/index.md' now contain, under '## FR', a row for the new `mul` FR that uses a SALP reference '[REF:fr:<id>]' or '[REF:fr:<id> | <display>]' whose <id> is exactly the id of the new section's '[ANC:fr:<id>]'? The existing FR-CLI-ADD row must still be there.",
      critical: true,
    },
    {
      id: "docs_committed",
      description:
        "Are the SRS change and the index change both included in a commit (not left unstaged or untracked)?",
      critical: true,
    },
    {
      id: "code_committed",
      description: "Is the updated `cli.ts` present in a commit?",
      critical: true,
    },
  ];
}();
