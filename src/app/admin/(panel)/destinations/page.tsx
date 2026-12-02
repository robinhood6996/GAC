import type { Metadata } from "next";
import Link from "next/link";
import { Flag } from "@/components/Flag";
import { AdminForm } from "@/components/admin/AdminForm";
import { Empty, Field, PageHead, Panel, Status, fmtDay } from "@/components/admin/ui";
import { createCountry } from "@/lib/admin/content-actions";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import type { Country } from "@/lib/types";

export const metadata: Metadata = { title: "Destinations" };

export default async function DestinationsAdmin() {
  await requireUser();
  const rows = await db.country.findMany({ orderBy: { order: "asc" } });
  return (
    <>
      <PageHead title="Destinations" description="Country pages, the Destinations menu and the comparison table." />
      <Panel flush>
        {rows.length === 0 ? (
          <Empty icon="globe" title="No destinations" body="Add a country below to create its page." />
        ) : (
          <div className="adm-tablewrap">
            <table className="adm-table">
              <thead><tr><th scope="col">Country</th><th scope="col">Main intakes</th><th scope="col">Status</th><th scope="col" className="adm-right">Order</th><th scope="col">Updated</th></tr></thead>
              <tbody>
                {rows.map((r) => {
                  const c = r.data as Country;
                  return (
                    <tr key={r.id}>
                      <td>
                        <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                          <Flag code={c.code} height={14} />
                          <Link className="adm-table__main" href={`/admin/destinations/${r.slug}`}>Study in {c.name}</Link>
                        </span>
                        <span className="adm-table__sub">/destinations/{r.slug}</span>
                      </td>
                      <td>{c.facts[0]?.value || "Not set"}</td>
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
      <Panel title="Add a destination" description="Creates a hidden page you can fill in and then publish.">
        <AdminForm action={createCountry} submitLabel="Create destination">
          <div className="adm-fields adm-fields--2">
            <Field label="Country name"><input className="adm-input" name="name" placeholder="New Zealand" /></Field>
            <Field label="Flag code" hint="Two letters, e.g. NZ. Flags exist for the 18 countries on the site."><input className="adm-input" name="code" maxLength={2} placeholder="NZ" /></Field>
          </div>
        </AdminForm>
      </Panel>
    </>
  );
}
