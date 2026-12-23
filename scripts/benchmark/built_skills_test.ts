import { assertEquals } from "@std/assert";
import { join } from "@std/path";
import { loadManifest, renderAll } from "../generate-skill-composites.ts";
import { staleBuiltSkills } from "./built_skills.ts";

Deno.test("staleBuiltSkills: names every skill that is missing or not a fresh render", async () => {
  const dir = await Deno.makeTempDir();
  try {
    // The real manifest, with its targets moved out of the working tree.
    const manifest = await loadManifest();
    for (const [id, a] of Object.entries(manifest.atoms)) {
      if (a.target) a.target = join(dir, `atom-${id}.md`);
    }
    for (const [id, c] of Object.entries(manifest.composites)) {
      c.target = join(dir, `composite-${id}.md`);
    }
    const rendered = await renderAll(manifest);
    const all = rendered.map((r) => r.target);
    assertEquals(await staleBuiltSkills(manifest), all, "a fresh worktree");

    for (const r of rendered) await Deno.writeTextFile(r.target, r.body);
    assertEquals(await staleBuiltSkills(manifest), []);

    await Deno.writeTextFile(all[0], "old render\n");
    assertEquals(await staleBuiltSkills(manifest), [all[0]]);
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});
