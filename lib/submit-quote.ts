export interface QuotePayload {
  source: "registration" | "manual" | "compatibility";
  fields: Record<string, string>;
}

/**
 * MOCK HANDLER: no backend was supplied, so nothing is sent or stored.
 * Replace the body with a real request (API route, CRM or email service) before launch.
 */
export async function submitQuote(payload: QuotePayload): Promise<{ ok: true; mock: true }> {
  await new Promise((resolve) => setTimeout(resolve, 450));
  if (process.env.NODE_ENV === "development") console.info("[mock quote]", payload.source);
  return { ok: true, mock: true };
}
