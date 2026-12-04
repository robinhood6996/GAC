import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { Empty, PageHead, Panel, Status, fmtDay } from "@/components/admin/ui";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";

export const metadata: Metadata = { title: "Blog posts" };

export default async function PostsPage() {
  await requireUser();
  const posts = await db.post.findMany({ orderBy: [{ status: "asc" }, { publishedAt: "desc" }, { updatedAt: "desc" }] });
  return (
    <>
      <PageHead title="Blog posts" description="Guides on the blog and in the home-page blog section.">
        <Link href="/admin/posts/new" className="adm-btn adm-btn--primary"><Icon name="plus" size={16} />New post</Link>
      </PageHead>
      <Panel flush>
        {posts.length === 0 ? (
          <Empty icon="pen" title="No posts yet" body="Write your first guide. It goes live when you set it to Published." action={<Link className="adm-btn adm-btn--primary" href="/admin/posts/new">Write a post</Link>} />
        ) : (
          <div className="adm-tablewrap">
            <table className="adm-table">
              <thead><tr><th scope="col">Title</th><th scope="col">Category</th><th scope="col">Status</th><th scope="col">Published</th><th scope="col">Updated</th></tr></thead>
              <tbody>
                {posts.map((p) => (
                  <tr key={p.id}>
                    <td><Link className="adm-table__main" href={`/admin/posts/${p.id}`}>{p.title}</Link><span className="adm-table__sub">/blog/{p.slug}</span></td>
                    <td>{p.category}</td>
                    <td><Status s={p.status} label={p.status === "PUBLISHED" ? "Live" : "Draft"} /></td>
                    <td className="num">{p.publishedAt ? fmtDay(p.publishedAt) : "Not yet"}</td>
                    <td className="num">{fmtDay(p.updatedAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Panel>
    </>
  );
}
