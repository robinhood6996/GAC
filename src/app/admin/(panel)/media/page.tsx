import type { Metadata } from "next";
import { AdminForm } from "@/components/admin/AdminForm";
import { ConfirmButton } from "@/components/admin/ConfirmButton";
import { Empty, Field, PageHead, Panel, fmtDay } from "@/components/admin/ui";
import { deleteMedia, uploadMedia } from "@/lib/admin/content-actions";
import { mediaUrl } from "@/lib/admin/media";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";

export const metadata: Metadata = { title: "Media" };

export default async function MediaPage() {
  await requireUser();
  const items = await db.media.findMany({ select: { id: true, filename: true, alt: true, size: true, createdAt: true }, orderBy: { createdAt: "desc" } });
  return (
    <>
      <PageHead title="Media" description="Images you upload here can be picked for posts and destinations." />
      <Panel title="Upload">
        <AdminForm action={uploadMedia} submitLabel="Upload">
          <div className="adm-fields adm-fields--2">
            <Field label="Images" hint="JPG, PNG, WebP or AVIF, up to 4 MB each."><input className="adm-input" type="file" name="files" accept="image/jpeg,image/png,image/webp,image/avif" multiple /></Field>
            <Field label="Description" hint="Applied to every image in this upload."><input className="adm-input" name="alt" /></Field>
          </div>
        </AdminForm>
      </Panel>
      <Panel title={`Library (${items.length})`} flush>
        {items.length === 0 ? (
          <Empty icon="image" title="No images yet" body="Upload photos of your office, counsellors and students to use across the site." />
        ) : (
          <div className="adm-tablewrap">
            <table className="adm-table">
              <thead><tr><th scope="col">Image</th><th scope="col">File</th><th scope="col">URL</th><th scope="col" className="adm-right">Size</th><th scope="col">Added</th><th scope="col"><span className="sr-only">Actions</span></th></tr></thead>
              <tbody>
                {items.map((m) => (
                  <tr key={m.id}>
                    {/* eslint-disable-next-line @next/next/no-img-element -- admin thumbnail */}
                    <td><img src={mediaUrl(m.id)} alt={m.alt} width={72} height={54} style={{ objectFit: "cover", borderRadius: 6 }} loading="lazy" /></td>
                    <td>{m.filename}<span className="adm-table__sub">{m.alt || "No description"}</span></td>
                    <td><code>{mediaUrl(m.id)}</code></td>
                    <td className="adm-right num">{Math.round(m.size / 1024)} KB</td>
                    <td className="num">{fmtDay(m.createdAt)}</td>
                    <td className="adm-right">
                      <form action={deleteMedia.bind(null, m.id)}>
                        <ConfirmButton message="Delete this image? Pages using it will show a broken image.">Delete</ConfirmButton>
                      </form>
                    </td>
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
