/**
 * Live probe (NOT run by the author): does a recorded flowai session, cut at the end of /plan, resume through the
 * claude ACP bridge, and what does the first call cost cold and warm?
 * argv: <recorded main transcript .jsonl> [--dry]
 */
import { dirname, join } from "@std/path";
import { getRuntimeAdapter } from "@korchasa/ai-ide-cli/runtime";
import { ProcessRegistry } from "@korchasa/ai-ide-cli/process-registry";
import { resolveBridgeCommand } from "@acceptance-tests/acp/bridge_store.ts";
import { ACP_AGENTS } from "@acceptance-tests/acp/registry.ts";
import { prepareAcpClaudeHome } from "@acceptance-tests/acp/auth.ts";

const [src, flag] = Deno.args;
const id = src.split("/").pop()!.replace(".jsonl", "");
const lines = (await Deno.readTextFile(src)).trimEnd().split("\n");
const cut = lines.findIndex((l) => /<command-name>\/?implement</.test(l));
if (cut < 0) throw new Error("no /implement turn in the transcript");
const head = lines.slice(0, cut);
const cwd = head.map((l) => JSON.parse(l).cwd).find(Boolean) as string;
const exists = await Deno.stat(cwd).then(() => true, () => false);
if (exists) throw new Error(`refusing to reuse an existing sandbox: ${cwd}`);
// deno-lint-ignore no-explicit-any
const usageOf = (ls: string[]): any[] =>
  // deno-lint-ignore no-explicit-any
  ls.map((l) => JSON.parse(l)).filter((o: any) => o.type === "assistant" && o.message?.usage && o.message.model !== "<synthetic>")
    // deno-lint-ignore no-explicit-any
    .map((o: any) => ({ id: o.message.id, ...o.message.usage }));
const last = usageOf(head).at(-1)!;
const ctx = last.cache_read_input_tokens + last.cache_creation_input_tokens + last.input_tokens;
console.log({ id, cwd, cut, of: lines.length, contextAtCut: ctx });
if (flag === "--dry") Deno.exit(0);

await Deno.mkdir(cwd, { recursive: true });
const env = { ...(await prepareAcpClaudeHome(cwd)), ANTHROPIC_MODEL: "claude-sonnet-5-5", CLAUDE_EFFORT: "medium" };
const store = join(env.HOME, ".claude", "projects", src.split("/").at(-2)!, `${id}.jsonl`);
await Deno.mkdir(dirname(store), { recursive: true });
const launch = resolveBridgeCommand(ACP_AGENTS.claude.launch);
for (const label of ["cold", "warm"]) {
  await Deno.writeTextFile(store, head.join("\n") + "\n"); // same cut both times, so the prefix is identical
  const s = await getRuntimeAdapter("claude").openSession!({
    transport: "acp",
    acpFront: { cmd: launch.command, args: launch.args, env: ACP_AGENTS.claude.launch.env ?? {}, pilot: true },
    cwd,
    env,
    processRegistry: new ProcessRegistry(),
    resumeSessionId: id,
    onToolUseObserved: () => "allow",
    acpClientFs: { writeRoot: cwd },
  });
  await s.send("Name the variant you recommended, in one line. Use no tools.");
  while (true) {
    const { value, done } = await s.events.next();
    if (done || value.type === "turn-end") break;
  }
  s.abort();
  await s.done.catch(() => {});
  const now = (await Deno.readTextFile(store)).trimEnd().split("\n").slice(head.length);
  const u = usageOf(now)[0];
  console.log(label, u ? { read: u.cache_read_input_tokens, write: u.cache_creation_input_tokens, share: u.cache_read_input_tokens / ctx } : "NO CALL RECORDED");
}
