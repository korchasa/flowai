// For every distinct framework/ tree since 2026-08-01: what the benchmark would install, hashed per file.
// git access is read-only (rev-list, rev-parse, archive). Writes only under this scratch directory.
const REPO = "/Users/korchasa/www/flowai/flowai";
const OUT = import.meta.dirname!;
const gen = await import(REPO + "/scripts/generate-skill-composites.ts");
const git = async (...a: string[]) => {
  const o = await new Deno.Command("git", { args: ["-C", REPO, ...a], stdout: "piped", stderr: "inherit" }).output();
  if (!o.success) throw new Error("git " + a.join(" "));
  return new TextDecoder().decode(o.stdout).trim();
};
const sha = async (s: Uint8Array) => {
  const b = new ArrayBuffer(s.byteLength); new Uint8Array(b).set(s);
  return [...new Uint8Array(await crypto.subtle.digest("SHA-256", b))].map((x) => x.toString(16).padStart(2, "0")).join("").slice(0, 16);
};
const enc = new TextEncoder(), dec = new TextDecoder();
const rows = (await git("log", "--since=2026-08-01", "--format=%H|%cI|%P|%s", "HEAD")).split("\n").map((l) => {
  const [h, d, p, ...s] = l.split("|"); return { h, d, p: p.split(" "), s: s.join("|") };
});
const treeOf = new Map<string, string>();
const tree = async (c: string) => { if (!treeOf.has(c)) treeOf.set(c, (await git("rev-parse", c + ":framework")).slice(0, 12)); return treeOf.get(c)!; };
const commitForTree = new Map<string, string>();
for (const r of rows) for (const c of [r.h, ...r.p]) { const t = await tree(c); if (!commitForTree.has(t)) commitForTree.set(t, c); }
const SKIP = new Set(["acceptance-tests", "runs", "tmp"]);
const trees: Record<string, unknown> = {};
let i = 0;
for (const [t, c] of commitForTree) {
  const dir = `${OUT}/trees/${t}`;
  await Deno.mkdir(dir, { recursive: true });
  const tar = await new Deno.Command("sh", { args: ["-c", `git -C ${REPO} archive ${c} framework | tar -x -C ${dir}`], stderr: "inherit" }).output();
  if (!tar.success) throw new Error("archive " + c);
  Deno.chdir(dir);
  const files: Record<string, string> = {}, fm: Record<string, string> = {}, err: string[] = [];
  const put = async (rel: string, bytes: Uint8Array, hidden = false) => {
    files[rel] = await sha(bytes);
    if (/^(skills\/[^/]+\/SKILL|agents\/[^/]+)\.md$/.test(rel) && !hidden) {
      const m = dec.decode(bytes).match(/^---\n([\s\S]*?)\n---/); fm[rel] = m ? m[1] : "";
    }
  };
  const walk = async (src: string, rel: string, hidden: boolean) => {
    for await (const e of Deno.readDir(src)) {
      if (e.isDirectory) { if (!SKIP.has(e.name)) await walk(`${src}/${e.name}`, `${rel}/${e.name}`, hidden); }
      else if (!/(_test|\.test)\.ts$/.test(e.name)) await put(`${rel}/${e.name}`, await Deno.readFile(`${src}/${e.name}`), hidden);
    }
  };
  // composites are gitignored: render them as the generator does
  try {
    const m = await gen.loadManifest();
    const one = async (kind: string, id: string) => {
      const sub = { schema_version: 1, atoms: kind === "atom" ? { [id]: m.atoms[id] } : m.atoms, composites: kind === "atom" ? {} : { [id]: m.composites[id] } };
      try {
        for (const r of await gen.renderAll(sub)) {
          if (kind !== "atom" && Object.values(m.atoms).some((a) => (a as { target?: string }).target === r.target)) continue;
          await Deno.mkdir(r.target.replace(/\/[^/]+$/, ""), { recursive: true }); await Deno.writeTextFile(r.target, r.body);
        }
      } catch (e) { err.push(`${id}: ${(e as Error).message.slice(0, 160)}`); }
    };
    for (const id of Object.keys(m.atoms)) await one("atom", id);
    for (const id of Object.keys(m.composites)) await one("comp", id);
  } catch (e) { err.push((e as Error).message.slice(0, 160)); }
  const core = `${dir}/framework/core`;
  for (const [sub, dst, hidden] of [["skills", "skills", false], ["commands", "skills", true], ["agents", "agents", false], ["assets", "assets", false], ["hooks", "scripts", false]] as const) {
    try { await walk(`${core}/${sub}`, dst, hidden); } catch (e) { if (!(e instanceof Deno.errors.NotFound)) throw e; }
  }
  trees[t] = { commit: c, files, fm, err };
  if (++i % 40 === 0) console.log(i, commitForTree.size);
}
Deno.chdir(OUT);
const commits = [];
const fp = new Set((await git("rev-list", "--first-parent", "--since=2026-08-01", "HEAD")).split("\n"));
for (const r of rows) commits.push({ h: r.h.slice(0, 8), d: r.d, s: r.s, merge: r.p.length > 1, fp: fp.has(r.h), tree: await tree(r.h), parent: await tree(r.p[0]) });
await Deno.writeTextFile(`${OUT}/replay.json`, JSON.stringify({ trees, commits }));
console.log("trees", commitForTree.size, "commits", commits.length, "with render errors", Object.values(trees).filter((x) => (x as { err: string[] }).err.length).length);
