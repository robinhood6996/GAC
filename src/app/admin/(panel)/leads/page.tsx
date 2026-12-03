import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { ConfirmButton } from "@/components/admin/ConfirmButton";
import { EmailAction, PhoneActions } from "@/components/admin/PhoneActions";
import { Empty, PageHead, Panel, Status, fmtDate } from "@/components/admin/ui";
import { deleteLeadInList } from "@/lib/admin/lead-actions";
import { LEAD_STATUSES, leadWhere } from "@/lib/admin/lead-query";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";

export const metadata: Metadata = { title: "Leads" };
const PER_PAGE = 25;

export default async function LeadsPage({ searchParams }: PageProps<"/admin/leads">) {
  const user = await requireUser();
  const sp = await searchParams;
  const status = typeof sp.status === "string" ? sp.status : "";
  const q = typeof sp.q === "string" ? sp.q : "";
  const page = Math.max(1, Number(sp.page) || 1);
  const where = leadWhere(status, q);

  const [rows, total, counts] = await Promise.all([
    db.lead.findMany({ where, orderBy: { createdAt: "desc" }, skip: (page - 1) * PER_PAGE, take: PER_PAGE }),
    db.lead.count({ where }),
    db.lead.groupBy({ by: ["status"], _count: { _all: true }, where: leadWhere("", q) }),
  ]);
  const all = counts.reduce((n, c) => n + c._count._all, 0);
  const pages = Math.max(1, Math.ceil(total / PER_PAGE));
  const href = (p: Record<string, string | number>) => {
    const u = new URLSearchParams();
    const merged = { status, q, page: 1, ...p };
    for (const [k, v] of Object.entries(merged)) if (v && !(k === "page" && v === 1)) u.set(k, String(v));
    const s = u.toString();
    return `/admin/leads${s ? `?${s}` : ""}`;
  };
  const exportHref = `/admin/leads/export?${new URLSearchParams({ ...(status && { status }), ...(q && { q }) })}`;

  return (
    <>
      <PageHead title="Leads" description="Every consultation request from the website, newest first.">
        <a href={exportHref} className="adm-btn"><Icon name="download" size={16} />Export CSV</a>
      </PageHead>

      <Panel flush>
        <div className="adm-filters">
          <nav className="adm-tabs" aria-label="Filter by status">
            <Link href={href({ status: "" })} aria-current={!status ? "page" : undefined}>All <span className="num">{all}</span></Link>
            {LEAD_STATUSES.map((s) => (
              <Link key={s} href={href({ status: s })} aria-current={status === s ? "page" : undefined}>
                {s.charAt(0) + s.slice(1).toLowerCase()} <span className="num">{counts.find((c) => c.status === s)?._count._all ?? 0}</span>
              </Link>
            ))}
          </nav>
          <form className="adm-filters" style={{ padding: 0, border: 0, marginLeft: "auto" }} role="search">
            {status && <input type="hidden" name="status" value={status} />}
            <label className="sr-only" htmlFor="lead-q">Search leads</label>
            <input id="lead-q" className="adm-input" name="q" defaultValue={q} placeholder="Search name, phone, email or country" />
            <button className="adm-btn" type="submit"><Icon name="search" size={16} />Search</button>
          </form>
        </div>

        {rows.length === 0 ? (
          q || status ? (
            <Empty icon="search" title="No leads match" body="Try another search, or clear the filters." action={<Link className="adm-btn" href="/admin/leads">Clear filters</Link>} />
          ) : (
            <Empty title="No leads yet" body="When someone sends the consultation form on the website, they appear here and the team gets an email." action={<a className="adm-btn" href="/" target="_blank" rel="noreferrer">Open the website</a>} />
          )
        ) : (
          <div className="adm-tablewrap">
            <table className="adm-table">
              <thead>
                <tr>
                  <th scope="col">Student</th>
                  <th scope="col">Study</th>
                  <th scope="col">Destinations</th>
                  <th scope="col">Status</th>
                  <th scope="col">Received</th>
                  <th scope="col">Came from</th>
                  <th scope="col" className="adm-right"><span className="sr-only">Actions</span></th>
                </tr>
              </thead>
              <tbody>
                {rows.map((l) => (
                  <tr key={l.id}>
                    <td>
                      <Link className="adm-table__main" href={`/admin/leads/${l.id}`}>{l.name}</Link>
                      <span className="adm-table__sub"><PhoneActions phone={l.phone} /></span>
                      {l.email && <span className="adm-table__sub"><EmailAction email={l.email} /></span>}
                    </td>
                    <td>{l.level || "Not given"}</td>
                    <td><span className="adm-chips">{l.destinations.map((d) => <span key={d} className="adm-chip">{d}</span>)}</span></td>
                    <td><Status s={l.status} /></td>
                    <td className="num">{fmtDate(l.createdAt)}</td>
                    <td><span className="adm-table__sub">{l.source}</span></td>
                    <td className="adm-right">
                      <span className="adm-rowactions">
                        <Link className="adm-btn adm-btn--sm" href={`/admin/leads/${l.id}`}><Icon name="eye" size={14} />View</Link>
                        {user.role === "ADMIN" && (
                          <form action={deleteLeadInList.bind(null, l.id)}>
                            <ConfirmButton message={`Delete ${l.name}? This cannot be undone.`}><Icon name="trash" size={14} />Delete</ConfirmButton>
                          </form>
                        )}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {total > PER_PAGE && (
          <div className="adm-pager">
            <span className="num">Page {page} of {pages}, {total} leads</span>
            <span className="adm-head__actions">
              {page > 1 ? <Link className="adm-btn adm-btn--sm" href={href({ page: page - 1 })}>Previous</Link> : <span className="adm-btn adm-btn--sm" aria-disabled="true">Previous</span>}
              {page < pages ? <Link className="adm-btn adm-btn--sm" href={href({ page: page + 1 })}>Next</Link> : <span className="adm-btn adm-btn--sm" aria-disabled="true">Next</span>}
            </span>
          </div>
        )}
      </Panel>
    </>
  );
}
