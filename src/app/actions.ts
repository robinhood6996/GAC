"use server";

export type LeadState = { ok: boolean; error?: string; level?: string; destinations?: string[] };

export async function submitLead(_prev: LeadState, formData: FormData): Promise<LeadState> {
  const name = String(formData.get("name") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const level = String(formData.get("level") ?? "").trim();
  const destinations = formData.getAll("destinations").map(String);

  if (name.length < 2) return { ok: false, error: "Please enter your full name." };
  if (!/^\+?[0-9\s-]{8,16}$/.test(phone)) return { ok: false, error: "Please enter a valid phone or WhatsApp number." };

  // TODO: send to your CRM, Google Sheet or email (e.g. Resend) here.
  console.info("[GAC lead]", { name, phone, level, destinations, at: new Date().toISOString() });

  return { ok: true, level, destinations };
}
