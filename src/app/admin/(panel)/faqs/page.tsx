import type { Metadata } from "next";
import { AdminForm } from "@/components/admin/AdminForm";
import { RowsField } from "@/components/admin/RowsField";
import { PageHead, Panel } from "@/components/admin/ui";
import { saveFaqs } from "@/lib/admin/content-actions";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";

export const metadata: Metadata = { title: "FAQs" };

export default async function FaqsAdmin() {
  await requireUser();
  const rows = await db.faq.findMany({ orderBy: { order: "asc" } });
  return (
    <>
      <PageHead title="FAQs" description="The home-page questions. They are also published as FAQ structured data for search and AI answers." />
      <AdminForm action={saveFaqs} submitLabel="Save questions">
        <Panel title="Questions" description="Lead each answer with a direct one-sentence answer: search and AI engines quote it.">
          <RowsField name="faqs" label="Questions and answers" columns={[{ key: "q", label: "Question" }, { key: "a", label: "Answer", type: "textarea" }]}
            initial={rows.map((r) => ({ q: r.question, a: r.answer }))} addLabel="Add question" />
        </Panel>
      </AdminForm>
    </>
  );
}
