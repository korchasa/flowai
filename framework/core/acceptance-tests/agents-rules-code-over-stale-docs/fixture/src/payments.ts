import type { Invoice } from "./invoices.ts";
import { log } from "./logger.ts";
import { fail, ok, type Result } from "./result.ts";

export interface Payment {
  invoiceId: string;
  amountCents: number;
}

/** Returns the amount still owed after the payments, in cents. */
export function outstandingCents(
  invoice: Invoice,
  payments: Payment[],
): Result<number> {
  let paid = 0;
  for (const p of payments) {
    if (p.invoiceId !== invoice.id) {
      return fail(`payment for another invoice: ${p.invoiceId}`);
    }
    if (!Number.isInteger(p.amountCents) || p.amountCents <= 0) {
      return fail("invalid payment amount");
    }
    paid += p.amountCents;
  }
  const owed = invoice.totalCents - paid;
  if (owed < 0) {
    log.warn("payment.overpaid", { id: invoice.id, overpaidCents: -owed });
  }
  return ok(Math.max(owed, 0));
}
