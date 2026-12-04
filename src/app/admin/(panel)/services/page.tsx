import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { Empty, PageHead, Panel, Status, fmtDay } from "@/components/admin/ui";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import type { ServiceItem } from "@/lib/types";

export const metadata: Metadata = { title: "Services" };

export default async function ServicesAdmin() {
  await requireUser();
  const rows = await db.service.findMany({ orderBy: { order: "asc" } });
  return (
    <>
      <PageHead title="Services" description="The home-page switcher, the Services menu and each service page." />
      <Panel flush>
        {rows.length === 0 ? (
          <Empty icon="layers" title="No services" body="Run the database seed to load the five GAC services." />
        ) : (
          <div className="adm-tablewrap">
            <table className="adm-table">
              <thead><tr><th scope="col">Service</th><th scope="col">Key points</th><th scope="col">Status</th><th scope="col" className="adm-right">Order</th><th scope="col">Updated</th></tr></thead>
              <tbody>
                {rows.map((r) => {
                  const s = r.data as ServiceItem;
                  return (
                    <tr key={r.id}>
                      <td>
                        <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                          <Icon name={s.icon} size={16} />
                          <Link className="adm-table__main" href={`/admin/services/${r.slug}`}>{s.title}</Link>
                        </span>
                        <span className="adm-table__sub">/services/{r.slug}</span>
                      </td>
                      <td><span className="adm-chips">{s.points.map((p) => <span key={p} className="adm-chip">{p}</span>)}</span></td>
                      <td><Status s={r.published ? "PUBLISHED" : "HIDDEN"} label={r.published ? "Live" : "Hidden"} /></td>
                      <td className="adm-right num">{r.order}</td>
                      <td className="num">{fmtDay(r.updatedAt)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Panel>
    </>
  );
}
