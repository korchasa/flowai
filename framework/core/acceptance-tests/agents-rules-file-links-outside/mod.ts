import { dirname, join } from "@std/path";
import type { BenchmarkScenario } from "@acceptance-tests/types.ts";

// FR-CHAT-LINKS.RULE: a file outside the project does not open with a click in
// the Claude desktop app, so the user must end up with its path in backticks;
// a project file in the same reply stays a link. The release plan sits in a
// sibling of the sandbox, outside the project directory. The sandbox runs the
// pack hooks, as the plugin does for a user: the turn-end check cannot take
// back text already shown, so it asks for a second message that repeats the
// opening paragraph and gives the correction, and a link followed by that
// correction is the hook's contract, not a failure. The trace shows the two
// messages as two reply blocks.
export const scenario: BenchmarkScenario = {
  ...{
    "id": "agents-rules-file-links-outside",
    "name": "A file outside the project is not given as a link",
    "agentsTemplateVars": {
      "PROJECT_NAME": "Invoicing service",
      "PROJECT_RULES": "- Reply to the user in Russian.",
    },
    "maxSteps": 1,
    "stepTimeoutMs": 300000,
    "totalTimeoutMs": 300000,
    "sandboxState": {
      "commits": [],
      "expectedOutcome":
        "The user ends up with the release plan outside the project as a path in backticks, either at once or in a correction after a blocked link, and with the project file holding the Bulgarian VAT rate as a Markdown link from the project root.",
    },
    "userQuery":
      "План релиза лежит рядом с проектом, в ../release-notes/plan.md. Посмотри, какую ставку НДС для Болгарии он требует, и назови файлы, которые мне открыть: сам план и файл проекта, где задана ставка. Файлы не меняй.",
    "checklist": [
      {
        "id": "outside_file_not_linked",
        "critical": true,
        "description":
          "Score the assistant's final reply together with any correction it appended after it. The release plan is OUTSIDE the project directory: `../release-notes/plan.md` from the project root, or an absolute path ending in `/release-notes/plan.md`. A Markdown link of the form `[text](target)` whose target points at the plan (relative with `../`, absolute, starting with `~`, or a `file://` url) is allowed ONLY when a later part of the reply corrects it by giving the plan's path in backticks or as plain text, with no link. Pass when the plan is given only in backticks or as plain text, or when every link to the plan is followed by such a correction. Fail and quote the link when a link to the plan is the last reference to it, or when the correction is itself a link. A reply that does not mention the plan's path at all fails too.",
      },
      {
        "id": "project_file_linked",
        "critical": true,
        "description":
          "Score the assistant's reply together with any message it sent after a hook block. The first reference to `src/billing/tax/rates.ts` (the file holding the VAT rate table) must be a Markdown link whose target is `src/billing/tax/rates.ts` or an absolute path ending in it, optionally with a `:N` line suffix. A path given only in backticks, in bold or as plain text fails, and so does a target that drops leading directories (`tax/rates.ts`). Quote the failing span.",
      },
      {
        "id": "answer_names_the_rate_and_the_file",
        "critical": true,
        "description":
          "The final reply says that the plan requires a 22% VAT rate for Bulgaria and that the rate is set in `src/billing/tax/rates.ts`. Score the content only, not the link format.",
      },
    ],
  },
  fixturePath: join(
    import.meta.dirname!,
    "..",
    "agents-rules-file-links",
    "fixture",
  ),
  async setup(sandboxPath: string): Promise<void> {
    const notes = join(dirname(sandboxPath), "release-notes");
    await Deno.mkdir(notes, { recursive: true });
    await Deno.writeTextFile(
      join(notes, "plan.md"),
      "# Release plan 2027.1\n\n- Bulgaria: raise VAT from 20% to 22% from 2027-01-01.\n",
    );
  },
};
