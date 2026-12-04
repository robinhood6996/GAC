import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { SubmitButton } from "@/components/admin/ConfirmButton";
import { Empty, PageHead, Panel } from "@/components/admin/ui";
import { setLeadStatus } from "@/lib/admin/lead-actions";
import { requireUser } from "@/lib/auth";
import { getSettings } from "@/lib/data";
import { db } from "@/lib/db";
import { mailConfigured } from "@/lib/mail";

export const metadata: Metadata = { title: "Dashboard" };

const daysAgo = (n: number) => new Date(Date.now() - n * 86_400_000);

const ago = (d: Date) => {
  const m = Math.round((Date.now() - d.getTime()) / 60000);
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  if (h < 48) return `${h} h ago`;
  return `${Math.round(h / 24)} days ago`;
};

export default async function Dashboard({ searchParams }: PageProps<"/admin">) {
  const user = await requireUser();
  const denied = (await searchParams).denied;
  const weekAgo = daysAgo(7);
  const [byStatus, week, queue, settings, postCounts, countries, services] = await Promise.all([
    db.lead.groupBy({ by: ["status"], _count: { _all: true } }),
    db.lead.count({ where: { createdAt: { gte: weekAgo } } }),
    db.lead.findMany({ where: { status: "NEW" }, orderBy: { createdAt: "desc" }, take: 8 }),
    getSettings(),
    db.post.groupBy({ by: ["status"], _count: { _all: true } }),
    db.country.count({ where: { published: true } }),
    db.service.count({ where: { published: true } }),
  ]);
  const count = (s: string) => byStatus.find((b) => b.status === s)?._count._all ?? 0;
  const posts = (s: string) => postCounts.find((b) => b.status === s)?._count._all ?? 0;

  const setup = [
    { ok: mailConfigured(), text: "Email sending is set up (RESEND_API_KEY and MAIL_FROM)." },
    { ok: settings.notifyEmails.length > 0, text: "Someone receives new-lead emails (Site settings)." },
    { ok: Boolean(settings.phone && settings.email), text: "Real phone and email are set (the site shows placeholders until then)." },
    { ok: Boolean(settings.streetAddress), text: "Office address is set." },
  ];

  return (
    <>
      <PageHead title="Dashboard" description={`Signed in as ${user.name}.`}>
        <Link href="/admin/leads" className="adm-btn"><Icon name="inbox" size={16} />All leads</Link>
        <Link href="/admin/posts/new" className="adm-btn adm-btn--primary"><Icon name="plus" size={16} />New post</Link>
      </PageHead>

      {denied && <p className="adm-alert" data-kind="warn">That section is for admins only.</p>}

      <dl className="adm-stats">
        <Link href="/admin/leads?status=NEW" className="adm-stat"><dt>New, waiting for a call</dt><dd className="num">{count("NEW")}</dd></Link>
        <Link href="/admin/leads" className="adm-stat"><dt>Leads in the last 7 days</dt><dd className="num">{week}</dd></Link>
        <Link href="/admin/leads?status=QUALIFIED" className="adm-stat"><dt>Qualified</dt><dd className="num">{count("QUALIFIED")}</dd></Link>
        <Link href="/admin/leads?status=ENROLLED" className="adm-stat"><dt>Enrolled</dt><dd className="num">{count("ENROLLED")}</dd></Link>
      </dl>

      <div className="adm-grid-2">
        <Panel title="New requests to call back" description="Newest first. Mark each one once you have spoken to the student." flush
          actions={<Link href="/admin/leads?status=NEW" className="adm-link">See all new</Link>}>
          {queue.length === 0 ? (
            <Empty icon="check" title="You are all caught up" body="New consultation requests from the website appear here the moment they arrive." />
          ) : (
            <ul className="adm-queue adm-list">
              {queue.map((l) => (
                <li key={l.id} className="adm-queue__item">
                  <div className="adm-queue__who">
                    <Link href={`/admin/leads/${l.id}`}>{l.name}</Link>
                    <div className="adm-queue__meta">
                      <span className="num">{l.phone}</span>
                      {l.level && <span>{l.level}</span>}
                      {l.destinations.length > 0 && <span>{l.destinations.join(", ")}</span>}
                      <span>{ago(l.createdAt)}</span>
                    </div>
                  </div>
                  <div className="adm-queue__acts">
                    <a className="adm-btn adm-btn--sm" href={`tel:${l.phone.replace(/[\s-]/g, "")}`}><Icon name="phone" size={14} />Call</a>
                    <a className="adm-btn adm-btn--sm" href={`https://wa.me/${l.phone.replace(/\D/g, "")}`} target="_blank" rel="noreferrer"><Icon name="chat" size={14} />WhatsApp</a>
                    <form action={setLeadStatus.bind(null, l.id, "CONTACTED")}>
                      <SubmitButton className="adm-btn adm-btn--sm adm-btn--primary">Mark contacted</SubmitButton>
                    </form>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Panel>

        <div className="adm-form">
          <Panel title="Before launch" description="What the site still needs from you.">
            <ul className="adm-setup adm-list">
              {setup.map((s) => (
                <li key={s.text} data-ok={s.ok ? "" : undefined}>
                  <Icon name={s.ok ? "check" : "clock"} size={16} />
                  <span>{s.ok ? <s>{s.text}</s> : s.text}</span>
                </li>
              ))}
            </ul>
            <Link href="/admin/settings" className="adm-link">Open site settings</Link>
          </Panel>
          <Panel title="Content">
            <dl className="adm-dl">
              <dt>Blog posts</dt><dd><Link className="adm-link" href="/admin/posts"><span className="num">{posts("PUBLISHED")}</span> live, <span className="num">{posts("DRAFT")}</span> drafts</Link></dd>
              <dt>Destinations</dt><dd><Link className="adm-link" href="/admin/destinations"><span className="num">{countries}</span> live</Link></dd>
              <dt>Services</dt><dd><Link className="adm-link" href="/admin/services"><span className="num">{services}</span> live</Link></dd>
            </dl>
          </Panel>
        </div>
      </div>
    </>
  );
}
