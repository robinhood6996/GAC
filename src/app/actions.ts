"use server";

import { after } from "next/server";
import { db, hasDb } from "@/lib/db";
import { getSettings } from "@/lib/data";
import { emailLayout, mailConfigured, sendMail } from "@/lib/mail";
import { absoluteUrl } from "@/lib/site";

export type LeadState = { ok: boolean; error?: string; level?: string; destinations?: string[] };

const FAIL = "That did not go through. Please try again in a minute, or call or WhatsApp us.";

/**
 * Lead form handler.
 * 1. Saves the lead to the database (Admin > Leads) when DATABASE_URL is set.
 * 2. After responding, emails the team (Settings > notification emails, or LEAD_NOTIFY_TO)
 *    and, if the student gave an email, sends them a confirmation (Resend).
 * 3. Optionally POSTs the lead to LEAD_WEBHOOK_URL (Zapier, Make, a CRM).
 * It only reports success when the lead was actually stored or delivered somewhere.
 */
export async function submitLead(_prev: LeadState, formData: FormData): Promise<LeadState> {
  // Honeypot: real people never fill the hidden "company" field.
  if (String(formData.get("company") ?? "").trim()) return { ok: true };

  const name = String(formData.get("name") ?? "").trim().slice(0, 120);
  const phone = String(formData.get("phone") ?? "").trim().slice(0, 30);
  const email = String(formData.get("email") ?? "").trim().toLowerCase().slice(0, 160);
  const level = String(formData.get("level") ?? "").trim().slice(0, 60);
  const destinations = formData.getAll("destinations").map(String).slice(0, 12);
  const source = String(formData.get("source") ?? "website").slice(0, 120);

  if (name.length < 2) return { ok: false, error: "Please enter your full name." };
  if (!/^\+?[0-9\s-]{8,16}$/.test(phone)) return { ok: false, error: "Please enter a valid phone or WhatsApp number." };
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return { ok: false, error: "That email address does not look right." };

  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (!hasDb && !webhook && !mailConfigured()) {
    return { ok: false, error: "Nothing was sent: this form is not connected yet. Please call or WhatsApp us instead." };
  }

  let leadId: string | null = null;
  if (hasDb) {
    try {
      // The same phone twice within two minutes is a double submit: keep the first.
      const recent = await db.lead.findFirst({ where: { phone, createdAt: { gte: new Date(Date.now() - 120_000) } } });
      leadId = recent?.id ?? (await db.lead.create({ data: { name, phone, email: email || null, level, destinations, source } })).id;
      if (recent) return { ok: true, level, destinations };
    } catch (e) {
      console.error("[lead] save failed", e);
      if (!webhook && !mailConfigured()) return { ok: false, error: FAIL };
    }
  }

  const payload = { name, phone, email, level, destinations, source, at: new Date().toISOString() };
  let delivered = Boolean(leadId);

  // Without a database, the webhook is the record: wait for it so the visitor gets an honest answer.
  if (!leadId && webhook) {
    delivered = await postWebhook(webhook, payload);
    if (!delivered && !mailConfigured()) return { ok: false, error: FAIL };
  }

  after(async () => {
    if (leadId && webhook) await postWebhook(webhook, payload);
    await notify(leadId, payload);
  });

  if (!delivered && !mailConfigured()) return { ok: false, error: FAIL };
  return { ok: true, level, destinations };
}

async function postWebhook(url: string, payload: object) {
  try {
    const res = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload), cache: "no-store" });
    return res.ok;
  } catch {
    return false;
  }
}

type Payload = { name: string; phone: string; email: string; level: string; destinations: string[]; source: string };

/** Team notification plus the student's confirmation. Records the outcome on the lead. */
async function notify(leadId: string | null, p: Payload) {
  if (!mailConfigured()) {
    if (leadId) await db.lead.update({ where: { id: leadId }, data: { notifyError: "Email not configured" } }).catch(() => {});
    return;
  }
  const settings = await getSettings();
  const team = settings.notifyEmails.length ? settings.notifyEmails : (process.env.LEAD_NOTIFY_TO ?? "").split(",").map((s) => s.trim()).filter(Boolean);

  const rows: [string, string][] = [
    ["Name", p.name],
    ["Phone / WhatsApp", p.phone],
    ["Email", p.email || "Not given"],
    ["Study level", p.level || "Not given"],
    ["Destinations", p.destinations.join(", ") || "Not given"],
    ["Came from", p.source],
  ];
  const teamMail = emailLayout(`New consultation request: ${p.name}`, rows, leadId ? `Open in admin: ${absoluteUrl(`/admin/leads/${leadId}`)}` : "Saved to the webhook only.");
  const sent = await sendMail({ to: team, subject: `New lead: ${p.name} (${p.destinations[0] ?? "destination not set"})`, ...teamMail, replyTo: p.email || undefined });

  if (p.email) {
    const confirm = emailLayout(
      `Thanks, ${p.name.split(" ")[0]}. We have your request.`,
      [["Study level", p.level || "To discuss"], ["Destinations", p.destinations.join(", ") || "To discuss"]],
      `A GAC counsellor will call or WhatsApp you on ${p.phone} within one working day.${settings.phone ? ` You can also reach us on ${settings.phone}.` : ""}`,
    );
    await sendMail({ to: [p.email], subject: "Your free consultation request with GAC", ...confirm, replyTo: settings.email || undefined });
  }

  if (leadId) {
    await db.lead
      .update({ where: { id: leadId }, data: sent.ok ? { notifiedAt: new Date(), notifyError: null } : { notifyError: sent.error ?? "Send failed" } })
      .catch(() => {});
  }
}
