import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminForm } from "@/components/admin/AdminForm";
import { RowsField } from "@/components/admin/RowsField";
import { Field, PageHead, Panel } from "@/components/admin/ui";
import { saveService } from "@/lib/admin/content-actions";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { ICON_CHOICES, type ServiceItem } from "@/lib/types";

export const metadata: Metadata = { title: "Edit service" };

export default async function EditService({ params }: PageProps<"/admin/services/[slug]">) {
  await requireUser();
  const { slug } = await params;
  const row = await db.service.findUnique({ where: { slug } });
  if (!row) notFound();
  const s = row.data as ServiceItem;
  const d = s.detail;

  return (
    <>
      <PageHead title={s.title} crumbs={[["Services", "/admin/services"]]} description={`/services/${slug}`} />
      <AdminForm action={saveService.bind(null, slug)}
        aside={row.published ? <a className="adm-btn" href={`/services/${slug}`} target="_blank" rel="noreferrer">View page</a> : undefined}>
        <div className="adm-grid-2">
          <div className="adm-form">
            <Panel title="Home-page switcher" description="The tab, panel and illustration card on the home page.">
              <div className="adm-fields adm-fields--2">
                <Field label="Title"><input className="adm-input" name="title" defaultValue={s.title} /></Field>
                <Field label="Icon">
                  <select className="adm-select" name="icon" defaultValue={s.icon}>{ICON_CHOICES.map((i) => <option key={i}>{i}</option>)}</select>
                </Field>
                <Field label="Summary" wide><textarea className="adm-textarea" name="summary" rows={3} defaultValue={s.summary} /></Field>
              </div>
              <RowsField name="points" label="Key points (shown as three tiles)" min={1} max={4} columns={[{ key: "icon", label: "Icon", type: "icon" }, { key: "label", label: "Label" }]}
                initial={s.points.map((p, i) => ({ icon: s.pointIcons[i] ?? "check", label: p }))} addLabel="Add point" />
              <div className="adm-fields adm-fields--2">
                <Field label="Card label" hint="Small text on the illustration card."><input className="adm-input" name="vLabel" defaultValue={s.visual.label} /></Field>
                <Field label="Card title"><input className="adm-input" name="vTitle" defaultValue={s.visual.title} /></Field>
                <Field label="Card status"><input className="adm-input" name="vStatus" defaultValue={s.visual.status} /></Field>
                <Field label="Floating chip"><input className="adm-input" name="vChip" defaultValue={s.visual.chip} /></Field>
              </div>
            </Panel>
            <Panel title="Service page">
              <div className="adm-fields">
                <Field label="Headline"><input className="adm-input" name="headline" defaultValue={d.headline} /></Field>
                <Field label="Introduction"><textarea className="adm-textarea" name="intro" rows={4} defaultValue={d.intro} /></Field>
              </div>
              <RowsField name="includes" label="What's included" max={8} columns={[{ key: "icon", label: "Icon", type: "icon" }, { key: "title", label: "Title" }, { key: "body", label: "Text" }]}
                initial={d.includes.map((x) => ({ icon: x.icon, title: x.title, body: x.body }))} addLabel="Add item" />
              <RowsField name="howItWorks" label="How it works" max={8} columns={[{ key: "title", label: "Step" }, { key: "body", label: "Text" }]}
                initial={d.howItWorks.map((x) => ({ title: x.title, body: x.body }))} addLabel="Add step" />
              <div className="adm-fields adm-fields--2">
                <Field label="Who it's for" hint="One per line."><textarea className="adm-textarea" name="forWho" rows={5} defaultValue={d.forWho.join("\n")} /></Field>
                <Field label="Documents to bring" hint="One per line."><textarea className="adm-textarea" name="documents" rows={5} defaultValue={d.documents.join("\n")} /></Field>
              </div>
              <RowsField name="faqs" label="Questions" columns={[{ key: "q", label: "Question" }, { key: "a", label: "Answer", type: "textarea" }]}
                initial={d.faqs.map((f) => ({ q: f.q, a: f.a }))} addLabel="Add question" />
            </Panel>
          </div>
          <Panel title="Visibility">
            <div className="adm-fields">
              <label className="adm-check"><input type="checkbox" name="published" defaultChecked={row.published} />Live on the website</label>
              <label className="adm-check"><input type="checkbox" name="featured" defaultChecked={Boolean(s.featured)} />Featured (button says Get matched)</label>
              <Field label="Order" hint="Lower numbers come first."><input className="adm-input" name="order" type="number" defaultValue={row.order} /></Field>
            </div>
          </Panel>
        </div>
      </AdminForm>
    </>
  );
}
