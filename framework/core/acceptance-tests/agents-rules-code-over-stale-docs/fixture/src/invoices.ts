import { log } from "./logger.ts";
import { fail, ok, type Result } from "./result.ts";

/** Money is kept in integer cents everywhere in this library. */
export interface InvoiceLine {
  description: string;
  quantity: number;
  unitPriceCents: number;
}

export interface Invoice {
  id: string;
  lines: InvoiceLine[];
  totalCents: number;
}

export function createInvoice(
  id: string,
  lines: InvoiceLine[],
): Result<Invoice> {
  if (lines.length === 0) return fail("invoice must have at least one line");
  for (const line of lines) {
    if (!Number.isInteger(line.unitPriceCents) || line.unitPriceCents < 0) {
      return fail(`invalid unit price for "${line.description}"`);
    }
    if (!Number.isInteger(line.quantity) || line.quantity <= 0) {
      return fail(`invalid quantity for "${line.description}"`);
    }
  }
  const totalCents = lines.reduce(
    (sum, l) => sum + l.quantity * l.unitPriceCents,
    0,
  );
  log.info("invoice.created", { id, totalCents });
  return ok({ id, lines, totalCents });
}
