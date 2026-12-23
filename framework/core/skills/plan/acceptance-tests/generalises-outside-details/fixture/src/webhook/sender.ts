export interface WebhookEvent {
  id: string;
  type: string;
  payload: unknown;
}

/** Delivers one event. A failed delivery is lost. */
export async function sendWebhook(url: string, event: WebhookEvent) {
  const response = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(event),
  });
  if (!response.ok) {
    throw new Error(`Webhook ${event.id} failed: ${response.status}`);
  }
}
