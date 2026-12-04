import "server-only";

/**
 * Email through Resend's HTTP API (no SDK needed).
 * Set RESEND_API_KEY and MAIL_FROM (an address on a domain verified in Resend).
 * Without them, sendMail returns { ok: false } and the caller records why.
 */
export type Mail = { to: string[]; subject: string; html: string; text: string; replyTo?: string };

export const mailConfigured = () => Boolean(process.env.RESEND_API_KEY && process.env.MAIL_FROM);

export async function sendMail(m: Mail): Promise<{ ok: boolean; error?: string }> {
  if (!mailConfigured()) return { ok: false, error: "Email is not configured (RESEND_API_KEY, MAIL_FROM)." };
  if (m.to.length === 0) return { ok: false, error: "No recipients." };
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: process.env.MAIL_FROM, to: m.to, subject: m.subject, html: m.html, text: m.text, reply_to: m.replyTo }),
      cache: "no-store",
    });
    if (!res.ok) return { ok: false, error: `Resend ${res.status}: ${(await res.text()).slice(0, 200)}` };
    return { ok: true };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Network error" };
  }
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** A plain, inline-styled email that renders the same in every client. */
export function emailLayout(title: string, rows: [string, string][], footer: string) {
  const html = `<!doctype html><html><body style="margin:0;background:#f3f6fc;font-family:Arial,Helvetica,sans-serif;color:#13234a">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:24px">
<table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:12px;overflow:hidden">
<tr><td style="background:#0a2a6b;color:#ffffff;padding:20px 24px;font-size:18px;font-weight:bold">GAC, Global Admissions Consultancy</td></tr>
<tr><td style="padding:24px"><h1 style="margin:0 0 16px;font-size:20px">${esc(title)}</h1>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">
${rows.map(([k, v]) => `<tr><td style="padding:8px 0;border-bottom:1px solid #e3e9f5;color:#5a6a8c;width:40%;vertical-align:top">${esc(k)}</td><td style="padding:8px 0;border-bottom:1px solid #e3e9f5;vertical-align:top">${esc(v)}</td></tr>`).join("")}
</table><p style="margin:20px 0 0;color:#5a6a8c;font-size:13px">${esc(footer)}</p></td></tr></table></td></tr></table></body></html>`;
  const text = `${title}\n\n${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${footer}`;
  return { html, text };
}
