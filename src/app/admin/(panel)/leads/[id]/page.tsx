import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { AdminForm } from "@/components/admin/AdminForm";
import { ConfirmButton, SubmitButton } from "@/components/admin/ConfirmButton";
import { EmailAction, PhoneActions } from "@/components/admin/PhoneActions";
import { PageHead, Panel, Status, fmtDate } from "@/components/admin/ui";
import { addLeadNote, deleteLead, resendLeadEmail, setLeadStatus } from "@/lib/admin/lead-actions";
import { LEAD_STATUSES } from "@/lib/admin/lead-query";
import { requireUser } from "@/lib/auth";
import { telHref, whatsappHref } from "@/lib/phone";
import { db } from "@/lib/db";

export const metadata: Metadata = { title: "Lead" };

export default async function LeadPage({ params }: PageProps<"/admin/leads/[id]">) {
  const user = await requireUser();
  const { id } = await params;
  const lead = await db.lead.findUnique({ where: { id }, include: { notes: { include: { author: { select: { name: true } } }, orderBy: { createdAt: "desc" } } } });
  if (!lead) notFound();

  return (
    <>
      <PageHead title={lead.name} description={`Received ${fmtDate(lead.createdAt)}`} crumbs={[["Leads", "/admin/leads"]]}>
        <a className="adm-btn" href={telHref(lead.phone)}><Icon name="phone" size={16} />Call</a>
        <a className="adm-btn" href={whatsappHref(lead.phone)} target="_blank" rel="noreferrer"><Icon name="chat" size={16} />WhatsApp</a>
        {lead.email && <a className="adm-btn" href={`mailto:${lead.email}`}><Icon name="mail" size={16} />Email</a>}
      </PageHead>

      <div className="adm-grid-2">
        <div className="adm-form">
          <Panel title="Status" description="Move the lead along as the conversation progresses.">
            <div className="adm-statusbar" role="group" aria-label="Set status">
              {LEAD_STATUSES.map((s) => (
                <form key={s} action={setLeadStatus.bind(null, lead.id, s)}>
                  <button type="submit" className="adm-btn adm-btn--sm" aria-pressed={lead.status === s}>{s.charAt(0) + s.slice(1).toLowerCase()}</button>
                </form>
              ))}
            </div>
          </Panel>

          <Panel title="Notes" description="Visible to the team only.">
            <AdminForm action={addLeadNote.bind(null, lead.id)} submitLabel="Add note">
              <label className="adm-field">
                <span>New note</span>
                <textarea className="adm-textarea" name="body" rows={3} placeholder="What did you discuss? What happens next?" />
              </label>
            </AdminForm>
            {lead.notes.length === 0 ? (
              <p className="adm-alert">No notes yet.</p>
            ) : (
              <div className="adm-notes">
                {lead.notes.map((n) => (
                  <div key={n.id} className="adm-note">
                    {n.body}
                    <small>{n.author?.name ?? "Former team member"}, {fmtDate(n.createdAt)}</small>
                  </div>
                ))}
              </div>
            )}
          </Panel>
        </div>

        <div className="adm-form">
          <Panel title="Details">
            <dl className="adm-dl">
              <dt>Status</dt><dd><Status s={lead.status} /></dd>
              <dt>Phone</dt><dd><PhoneActions phone={lead.phone} /></dd>
              <dt>Email</dt><dd>{lead.email ? <EmailAction email={lead.email} /> : "Not given"}</dd>
              <dt>Study level</dt><dd>{lead.level || "Not given"}</dd>
              <dt>Destinations</dt><dd>{lead.destinations.join(", ") || "Not given"}</dd>
              <dt>Came from</dt><dd>{lead.source}</dd>
            </dl>
          </Panel>
          <Panel title="Team email">
            {lead.notifiedAt ? (
              <p className="adm-alert" data-kind="ok">Sent {fmtDate(lead.notifiedAt)}.</p>
            ) : (
              <p className="adm-alert" data-kind="warn">Not sent{lead.notifyError ? `: ${lead.notifyError}` : " yet"}.</p>
            )}
            <form action={resendLeadEmail.bind(null, lead.id)}>
              <SubmitButton>Send the team email again</SubmitButton>
            </form>
          </Panel>
          {user.role === "ADMIN" && (
            <Panel title="Delete">
              <p className="adm-muted">Removes the lead and its notes for good.</p>
              <form action={deleteLead.bind(null, lead.id)}>
                <ConfirmButton message={`Delete ${lead.name}? This cannot be undone.`}>Delete lead</ConfirmButton>
              </form>
            </Panel>
          )}
        </div>
      </div>
    </>
  );
}
