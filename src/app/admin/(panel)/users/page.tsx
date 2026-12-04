import type { Metadata } from "next";
import { AdminForm } from "@/components/admin/AdminForm";
import { ConfirmButton, SubmitButton } from "@/components/admin/ConfirmButton";
import { ResetPassword } from "@/components/admin/ResetPassword";
import { Field, PageHead, Panel, Status, fmtDate } from "@/components/admin/ui";
import { createUser, resetUserPassword, setUserActive, setUserRole } from "@/lib/admin/user-actions";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";

export const metadata: Metadata = { title: "Team" };

export default async function UsersPage() {
  const me = await requireUser("ADMIN");
  const users = await db.user.findMany({ orderBy: [{ active: "desc" }, { createdAt: "asc" }] });
  return (
    <>
      <PageHead title="Team" description="Admins manage everything, including the team. Editors manage leads and content." />
      <Panel flush>
        <div className="adm-tablewrap">
          <table className="adm-table">
            <thead><tr><th scope="col">Person</th><th scope="col">Role</th><th scope="col">Status</th><th scope="col">Last sign-in</th><th scope="col"><span className="sr-only">Actions</span></th></tr></thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td><span className="adm-table__main">{u.name}{u.id === me.id ? " (you)" : ""}</span><span className="adm-table__sub">{u.email}</span></td>
                  <td>{u.role === "ADMIN" ? "Admin" : "Editor"}</td>
                  <td><Status s={u.active ? "PUBLISHED" : "HIDDEN"} label={u.active ? "Active" : "Deactivated"} /></td>
                  <td className="num">{u.lastLoginAt ? fmtDate(u.lastLoginAt) : "Never"}</td>
                  <td className="adm-right">
                    {u.id !== me.id && (
                      <span className="adm-head__actions" style={{ justifyContent: "flex-end" }}>
                        <form action={setUserRole.bind(null, u.id, u.role === "ADMIN" ? "EDITOR" : "ADMIN")}>
                          <SubmitButton>{u.role === "ADMIN" ? "Make editor" : "Make admin"}</SubmitButton>
                        </form>
                        <ResetPassword action={resetUserPassword.bind(null, u.id)} />
                        <form action={setUserActive.bind(null, u.id, !u.active)}>
                          {u.active ? <ConfirmButton message={`Deactivate ${u.name}? They are signed out at once.`}>Deactivate</ConfirmButton> : <SubmitButton>Reactivate</SubmitButton>}
                        </form>
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
      <Panel title="Add a team member" description="They get an email with a temporary password (or you see it here if email is not set up).">
        <AdminForm action={createUser} submitLabel="Add member">
          <div className="adm-fields adm-fields--3">
            <Field label="Name"><input className="adm-input" name="name" /></Field>
            <Field label="Email"><input className="adm-input" name="email" type="email" /></Field>
            <Field label="Role">
              <select className="adm-select" name="role" defaultValue="EDITOR"><option value="EDITOR">Editor</option><option value="ADMIN">Admin</option></select>
            </Field>
          </div>
        </AdminForm>
      </Panel>
    </>
  );
}
