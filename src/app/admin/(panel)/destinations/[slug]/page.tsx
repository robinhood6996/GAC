import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminForm } from "@/components/admin/AdminForm";
import { ConfirmButton } from "@/components/admin/ConfirmButton";
import { MediaPicker } from "@/components/admin/MediaPicker";
import { RowsField } from "@/components/admin/RowsField";
import { Field, PageHead, Panel } from "@/components/admin/ui";
import { deleteCountry, saveCountry } from "@/lib/admin/content-actions";
import { mediaLibrary } from "@/lib/admin/media";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import type { Country } from "@/lib/types";

export const metadata: Metadata = { title: "Edit destination" };

export default async function EditCountry({ params, searchParams }: PageProps<"/admin/destinations/[slug]">) {
  const user = await requireUser();
  const { slug } = await params;
  const created = (await searchParams).created;
  const [row, library] = await Promise.all([db.country.findUnique({ where: { slug } }), mediaLibrary()]);
  if (!row) notFound();
  const c = row.data as Country;

  return (
    <>
      <PageHead title={`Study in ${c.name}`} crumbs={[["Destinations", "/admin/destinations"]]} description={`/destinations/${slug}`} />
      {created && <p className="adm-alert" data-kind="ok">Destination created. Fill it in, tick Live, and save.</p>}
      <AdminForm action={saveCountry.bind(null, slug)}
        aside={row.published ? <a className="adm-btn" href={`/destinations/${slug}`} target="_blank" rel="noreferrer">View page</a> : undefined}>
        <div className="adm-grid-2">
          <div className="adm-form">
            <Panel title="Page heading">
              <div className="adm-fields adm-fields--2">
                <Field label="Country name"><input className="adm-input" name="name" defaultValue={c.name} /></Field>
                <Field label="Tagline" hint="One line under the heading and on cards."><input className="adm-input" name="tagline" defaultValue={c.tagline} /></Field>
                <Field label="Introduction" wide><textarea className="adm-textarea" name="intro" defaultValue={c.intro} rows={3} /></Field>
              </div>
            </Panel>
            <Panel title="Quick facts" description="The four facts under the heading and in the comparison table.">
              <RowsField name="facts" label="Facts" min={1} max={6} columns={[{ key: "icon", label: "Icon", type: "icon" }, { key: "label", label: "Label" }, { key: "value", label: "Value" }]}
                initial={c.facts.map((f) => ({ icon: f.icon, label: f.label, value: f.value }))} addLabel="Add fact" />
            </Panel>
            <Panel title="Why students choose it">
              <RowsField name="why" label="Reasons" max={8} columns={[{ key: "title", label: "Title" }, { key: "body", label: "Text", type: "textarea" }]}
                initial={c.why.map((w) => ({ title: w.title, body: w.body }))} addLabel="Add reason" />
            </Panel>
            <Panel title="Universities, cities and subjects" description="One per line.">
              <div className="adm-fields adm-fields--3">
                <Field label="Well-known universities"><textarea className="adm-textarea" name="universities" rows={7} defaultValue={c.universities.join("\n")} /></Field>
                <Field label="Popular cities"><textarea className="adm-textarea" name="cities" rows={7} defaultValue={c.cities.join("\n")} /></Field>
                <Field label="Popular subjects"><textarea className="adm-textarea" name="subjects" rows={7} defaultValue={c.subjects.join("\n")} /></Field>
              </div>
            </Panel>
            <Panel title="Costs, visa and work">
              <div className="adm-fields adm-fields--2">
                <Field label="Costs to plan for" hint="One per line."><textarea className="adm-textarea" name="budget" rows={6} defaultValue={c.budget.join("\n")} /></Field>
                <Field label="Visa steps" hint="One per line, in order."><textarea className="adm-textarea" name="visaSteps" rows={6} defaultValue={c.visa.steps.join("\n")} /></Field>
                <Field label="Visa name"><input className="adm-input" name="visaName" defaultValue={c.visa.name} /></Field>
                <Field label="Work during and after study" wide><textarea className="adm-textarea" name="work" rows={3} defaultValue={c.work} /></Field>
              </div>
            </Panel>
            <Panel title="Questions">
              <RowsField name="faqs" label="FAQs" columns={[{ key: "q", label: "Question" }, { key: "a", label: "Answer", type: "textarea" }]}
                initial={c.faqs.map((f) => ({ q: f.q, a: f.a }))} addLabel="Add question" />
            </Panel>
          </div>
          <div className="adm-form">
            <Panel title="Visibility">
              <div className="adm-fields">
                <label className="adm-check"><input type="checkbox" name="published" defaultChecked={row.published} />Live on the website</label>
                <Field label="Menu order" hint="Lower numbers come first."><input className="adm-input" name="order" type="number" defaultValue={row.order} /></Field>
                <Field label="Flag code"><input className="adm-input" name="code" maxLength={2} defaultValue={c.code} /></Field>
                <Field label="Form option" hint="Which country the consultation form preselects on this page."><input className="adm-input" name="formName" defaultValue={c.formName} /></Field>
              </div>
            </Panel>
            <Panel title="Photo">
              <div className="adm-fields">
                <MediaPicker name="image" value={c.image.src} library={library} />
                <Field label="Describe the photo"><input className="adm-input" name="imageAlt" defaultValue={c.image.alt} /></Field>
                <Field label="Focus point" hint="Which part stays in view when cropped, e.g. 50% 30%."><input className="adm-input" name="imagePosition" defaultValue={c.image.position ?? "50% 50%"} /></Field>
                <Field label="Credit (author)" hint="Leave empty for your own photos."><input className="adm-input" name="creditAuthor" defaultValue={c.image.credit?.author ?? ""} /></Field>
                <Field label="Credit licence"><input className="adm-input" name="creditLicense" defaultValue={c.image.credit?.license ?? ""} /></Field>
                <Field label="Credit link"><input className="adm-input" name="creditUrl" type="url" defaultValue={c.image.credit?.url ?? ""} /></Field>
              </div>
            </Panel>
          </div>
        </div>
      </AdminForm>
      {user.role === "ADMIN" && (
        <Panel title="Delete destination" description="Removes the page and its menu entry.">
          <form action={deleteCountry.bind(null, slug)}>
            <ConfirmButton message={`Delete Study in ${c.name}? This cannot be undone.`}>Delete destination</ConfirmButton>
          </form>
        </Panel>
      )}
    </>
  );
}
