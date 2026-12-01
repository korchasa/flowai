import type { Invoice } from "./invoices.ts";
import { log } from "./logger.ts";
import { fail, ok, type Result } from "./result.ts";

export interface CreditNote {
  invoiceId: string;
  amountCents: number;
  reason: string;
}

export function issueCreditNote(
  invoice: Invoice,
  amountCents: number,
  reason: string,
): Result<CreditNote> {
  if (!Number.isInteger(amountCents) || amountCents <= 0) {
    return fail("credit amount must be a positive number of cents");
  }
  if (amountCents > invoice.totalCents) {
    return fail("credit exceeds the invoice total");
  }
  log.info("credit_note.issued", { id: invoice.id, amountCents });
  return ok({ invoiceId: invoice.id, amountCents, reason });
}
