import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminForm } from "@/components/admin/AdminForm";
import { ConfirmButton } from "@/components/admin/ConfirmButton";
import { MediaPicker } from "@/components/admin/MediaPicker";
import { RowsField, type Column } from "@/components/admin/RowsField";
import { Field, PageHead, Panel } from "@/components/admin/ui";
import { resetContent, saveContent } from "@/lib/admin/content-actions";
import { mediaLibrary } from "@/lib/admin/media";
import { requireUser } from "@/lib/auth";
import { getContent } from "@/lib/data";
import { isSectionId, sections, type ColumnDef, type FieldDef } from "@/lib/site-content";

export async function generateMetadata({ params }: PageProps<"/admin/content/[section]">): Promise<Metadata> {
  const { section } = await params;
  return { title: isSectionId(section) ? sections[section].title : "Site content" };
}

const toColumn = (c: ColumnDef): Column =>
  c.type === "lines" ? { key: c.key, label: c.label, type: "textarea", rows: c.rows ?? 4 } : { key: c.key, label: c.label, type: c.type, rows: c.rows };

const toRow = (r: Record<string, unknown>, columns: ColumnDef[]) =>
  Object.fromEntries(columns.map((c) => [c.key, Array.isArray(r[c.key]) ? (r[c.key] as string[]).join("\n") : String(r[c.key] ?? "")]));

export default async function ContentEditor({ params }: PageProps<"/admin/content/[section]">) {
  const user = await requireUser();
  const { section } = await params;
  if (!isSectionId(section)) notFound();
  const def = sections[section];
  const [value, library] = await Promise.all([getContent(section), mediaLibrary()]);
  const v = value as Record<string, unknown>;

  const field = (f: FieldDef) => {
    if (f.type === "rows") {
      const rows = (Array.isArray(v[f.key]) ? (v[f.key] as Record<string, unknown>[]) : []).map((r) => toRow(r, f.columns));
      return (
        <div key={f.key} className="adm-field adm-span-all">
          {f.hint && <small>{f.hint}</small>}
          <RowsField name={f.key} label={f.label} columns={f.columns.map(toColumn)} initial={rows} addLabel={f.addLabel} max={f.max} />
        </div>
      );
    }
    if (f.type === "image") {
      return (
        <div key={f.key} className="adm-field adm-span-all">
          <span>{f.label}</span>
          <MediaPicker name={f.key} value={String(v[f.key] ?? "")} library={library} />
          {f.hint && <small>{f.hint}</small>}
        </div>
      );
    }
    if (f.type === "lines") {
      return (
        <Field key={f.key} label={f.label} hint={f.hint} wide>
          <textarea className="adm-textarea" name={f.key} rows={f.rows ?? 5} defaultValue={(v[f.key] as string[] | undefined)?.join("\n") ?? ""} />
        </Field>
      );
    }
    if (f.type === "textarea") {
      return (
        <Field key={f.key} label={f.label} hint={f.hint} wide>
          <textarea className="adm-textarea" name={f.key} rows={f.rows ?? 3} defaultValue={String(v[f.key] ?? "")} />
        </Field>
      );
    }
    return (
      <Field key={f.key} label={f.label} hint={f.hint}>
        <input className="adm-input" name={f.key} defaultValue={String(v[f.key] ?? "")} />
      </Field>
    );
  };

  return (
    <>
      <PageHead title={def.title} description={`${def.description} Shown on: ${def.usedOn}.`} crumbs={[["Site content", "/admin/content"]]} />
      <AdminForm action={saveContent.bind(null, section)} submitLabel="Save and publish">
        {def.groups.map((g) => (
          <Panel key={g.title} title={g.title} description={g.description}>
            <div className="adm-fields adm-fields--2">{g.fields.map(field)}</div>
          </Panel>
        ))}
      </AdminForm>
      {user.role === "ADMIN" && (
        <Panel title="Restore defaults" description="Replace everything in this section with the original website text.">
          <form action={resetContent.bind(null, section)}>
            <ConfirmButton message={`Restore the original text for "${def.title}"? Your saved changes in this section are lost.`}>Restore defaults</ConfirmButton>
          </form>
        </Panel>
      )}
    </>
  );
}
