/**
 * implements [FR-BENCH-SWE.SPEND](../../documents/requirements.md#fr-bench-swe.spend-cheaper-claude-sessions-that-ask-the-same-question-ancfrbench-swe-spend):
 * Is the flowai a run is about to install actually built?
 *
 * Composite skills are gitignored build output, so a fresh worktree has none,
 * and an edited atom leaves the old ones behind. The runner copies whatever is
 * on disk: on 2026-12-23 four paid sessions ran without `/plan`, `/implement`
 * and `/review` and were recorded as ordinary flowai sessions.
 */
import {
  diffAgainstDisk,
  loadManifest,
  type Manifest,
  renderAll,
} from "../generate-skill-composites.ts";

export const BUILD_SKILLS_COMMAND =
  "deno run -A scripts/generate-skill-composites.ts --write";

/** Generated skills that are missing or differ from a fresh render. */
export async function staleBuiltSkills(
  manifest?: Manifest,
): Promise<string[]> {
  const rendered = await renderAll(manifest ?? await loadManifest());
  return (await diffAgainstDisk(rendered)).map((d) => d.target);
}
