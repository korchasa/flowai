import { createInvoice } from "./invoices.ts";

Deno.test("createInvoice sums lines in cents", () => {
  const r = createInvoice("INV-1", [
    { description: "Hosting", quantity: 2, unitPriceCents: 1250 },
    { description: "Domain", quantity: 1, unitPriceCents: 999 },
  ]);
  if (!r.ok || r.value.totalCents !== 3499) {
    throw new Error(`unexpected: ${JSON.stringify(r)}`);
  }
});

Deno.test("createInvoice rejects an empty invoice", () => {
  const r = createInvoice("INV-2", []);
  if (r.ok) throw new Error("expected failure");
});
