import { createInvoice } from "./invoices.ts";
import { outstandingCents } from "./payments.ts";
import { issueCreditNote } from "./credit-notes.ts";

const inv = createInvoice("INV-9", [{
  description: "Plan",
  quantity: 1,
  unitPriceCents: 10000,
}]);
if (!inv.ok) throw new Error("fixture invoice failed");

Deno.test("outstandingCents subtracts payments", () => {
  const r = outstandingCents(inv.value, [{
    invoiceId: "INV-9",
    amountCents: 2500,
  }]);
  if (!r.ok || r.value !== 7500) {
    throw new Error(`unexpected: ${JSON.stringify(r)}`);
  }
});

Deno.test("issueCreditNote refuses more than the total", () => {
  const r = issueCreditNote(inv.value, 20000, "refund");
  if (r.ok) throw new Error("expected failure");
});
