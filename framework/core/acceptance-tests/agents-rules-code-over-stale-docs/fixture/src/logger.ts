/** Structured logger. Every module logs through `log`, never through `console`. */
export type LogFields = Record<string, string | number | boolean>;

function emit(level: "info" | "warn", event: string, fields: LogFields) {
  const line = JSON.stringify({ level, event, ...fields });
  Deno.stderr.writeSync(new TextEncoder().encode(line + "\n"));
}

export const log = {
  info: (event: string, fields: LogFields = {}) => emit("info", event, fields),
  warn: (event: string, fields: LogFields = {}) => emit("warn", event, fields),
};
