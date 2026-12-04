import type { Metadata } from "next";
import Link from "next/link";
import { PageHead, Panel } from "@/components/admin/ui";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { SECTION_IDS, contentKey, sections } from "@/lib/site-content";
import { fmtDay } from "@/components/admin/ui";

export const metadata: Metadata = { title: "Site content" };

export default async function ContentIndex() {
  await requireUser();
  const rows = await db.setting.findMany({ where: { key: { startsWith: "content:" } }, select: { key: true, updatedAt: true } });
  const saved = new Map(rows.map((r) => [r.key, r.updatedAt]));
  return (
    <>
      <PageHead title="Site content" description="Headings, intros, menus and search text across the website. Services, destinations, blog posts and FAQs have their own pages." />
      <Panel flush>
        <div className="adm-tablewrap">
          <table className="adm-table">
            <thead><tr><th scope="col">Section</th><th scope="col">Shown on</th><th scope="col">Last saved</th></tr></thead>
            <tbody>
              {SECTION_IDS.map((id) => {
                const s = sections[id];
                const at = saved.get(contentKey(id));
                return (
                  <tr key={id}>
                    <td>
                      <Link className="adm-table__main" href={`/admin/content/${id}`}>{s.title}</Link>
                      <span className="adm-table__sub">{s.description}</span>
                    </td>
                    <td>{s.usedOn}</td>
                    <td className="num">{at ? fmtDay(at) : "Default text"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Panel>
    </>
  );
}
