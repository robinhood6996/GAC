import type { Metadata } from "next";
import { AdminForm } from "@/components/admin/AdminForm";
import { Field, PageHead, Panel } from "@/components/admin/ui";
import { changePassword } from "@/lib/admin/auth-actions";
import { requireUser } from "@/lib/auth";

export const metadata: Metadata = { title: "My account" };

export default async function AccountPage() {
  const me = await requireUser();
  return (
    <>
      <PageHead title="My account" description={`${me.name}, ${me.email}`} />
      <Panel title="Change password" description="At least 10 characters, with letters and a number.">
        <AdminForm action={changePassword} submitLabel="Change password">
          <div className="adm-fields adm-fields--3">
            <Field label="Current password"><input className="adm-input" name="current" type="password" autoComplete="current-password" /></Field>
            <Field label="New password"><input className="adm-input" name="next" type="password" autoComplete="new-password" /></Field>
            <Field label="Repeat new password"><input className="adm-input" name="confirm" type="password" autoComplete="new-password" /></Field>
          </div>
        </AdminForm>
      </Panel>
    </>
  );
}
