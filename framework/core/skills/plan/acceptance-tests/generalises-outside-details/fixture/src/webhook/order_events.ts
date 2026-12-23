import { sendWebhook } from "./sender.ts";

export async function onOrderPaid(url: string, orderId: string) {
  await sendWebhook(url, {
    id: `order-paid-${orderId}`,
    type: "order.paid",
    payload: { orderId },
  });
}
