"use server";

export type LeadState = { ok: boolean; error?: string; level?: string; destinations?: string[] };

/**
 * Lead form handler.
 * Leads are POSTed as JSON to LEAD_WEBHOOK_URL (a Zapier/Make hook, Google Apps Script,
 * your CRM's inbound webhook, or your own API). Until that variable is set, the form says
 * plainly that nothing was sent; it never shows a success it cannot back up.
 */
export async function submitLead(_prev: LeadState, formData: FormData): Promise<LeadState> {
  const name = String(formData.get("name") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const level = String(formData.get("level") ?? "").trim();
  const destinations = formData.getAll("destinations").map(String);
  const source = String(formData.get("source") ?? "website").slice(0, 120);

  if (name.length < 2) return { ok: false, error: "Please enter your full name." };
  if (!/^\+?[0-9\s-]{8,16}$/.test(phone)) return { ok: false, error: "Please enter a valid phone or WhatsApp number." };

  const endpoint = process.env.LEAD_WEBHOOK_URL;
  if (!endpoint) {
    return {
      ok: false,
      error: "Nothing was sent: this form is not connected yet. Please call or WhatsApp us instead.",
    };
  }

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name, phone, level, destinations, source, at: new Date().toISOString() }),
      cache: "no-store",
    });
    if (!res.ok) return { ok: false, error: "That did not go through. Please try again in a minute." };
  } catch {
    return { ok: false, error: "That did not go through. Please try again in a minute." };
  }

  return { ok: true, level, destinations };
}
