"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { getSettings } from "@/lib/data";
import { emailLayout, sendMail } from "@/lib/mail";
import { absoluteUrl } from "@/lib/site";
import { fail, ok, str, type FormState } from "./state";

const STATUSES = ["NEW", "CONTACTED", "QUALIFIED", "ENROLLED", "CLOSED"] as const;
type S = (typeof STATUSES)[number];

export async function setLeadStatus(id: string, status: S) {
  await requireUser();
  if (!STATUSES.includes(status)) return;
  await db.lead.update({ where: { id }, data: { status } });
  revalidatePath("/admin", "layout");
}

export async function addLeadNote(id: string, _prev: FormState, fd: FormData): Promise<FormState> {
  const me = await requireUser();
  const body = str(fd, "body", 4000);
  if (!body) return fail("Write a note first.");
  await db.leadNote.create({ data: { leadId: id, authorId: me.id, body } });
  revalidatePath(`/admin/leads/${id}`);
  return ok("Note added.");
}

export async function deleteLead(id: string) {
  await requireUser("ADMIN");
  await db.lead.delete({ where: { id } });
  revalidatePath("/admin", "layout");
  redirect("/admin/leads");
}

/** Delete from the leads list: stays on the same page, keeping filters. */
export async function deleteLeadInList(id: string) {
  await requireUser("ADMIN");
  await db.lead.delete({ where: { id } }).catch(() => {});
  revalidatePath("/admin", "layout");
}

/** Re-sends the team notification for one lead (after fixing email settings, for example). */
export async function resendLeadEmail(id: string) {
  await requireUser();
  const lead = await db.lead.findUniqueOrThrow({ where: { id } });
  const settings = await getSettings();
  const team = settings.notifyEmails.length ? settings.notifyEmails : (process.env.LEAD_NOTIFY_TO ?? "").split(",").map((s) => s.trim()).filter(Boolean);
  const mail = emailLayout(
    `Consultation request: ${lead.name}`,
    [["Name", lead.name], ["Phone / WhatsApp", lead.phone], ["Email", lead.email ?? "Not given"], ["Study level", lead.level ?? "Not given"], ["Destinations", lead.destinations.join(", ") || "Not given"], ["Came from", lead.source]],
    `Open in admin: ${absoluteUrl(`/admin/leads/${lead.id}`)}`,
  );
  const sent = await sendMail({ to: team, subject: `Lead: ${lead.name}`, ...mail, replyTo: lead.email ?? undefined });
  await db.lead.update({ where: { id }, data: sent.ok ? { notifiedAt: new Date(), notifyError: null } : { notifyError: sent.error ?? "Send failed" } });
  revalidatePath(`/admin/leads/${id}`);
}
