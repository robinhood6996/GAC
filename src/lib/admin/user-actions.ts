"use server";

import { randomBytes } from "node:crypto";
import { revalidatePath } from "next/cache";
import { hashPassword, passwordProblem, requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { emailLayout, sendMail } from "@/lib/mail";
import { absoluteUrl } from "@/lib/site";
import { fail, ok, str, type FormState } from "./state";

const tempPassword = () => `${randomBytes(9).toString("base64url")}7`;

/** Adds a team member. Emails them a temporary password when email is set up; otherwise shows it once. */
export async function createUser(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireUser("ADMIN");
  const email = str(fd, "email", 160).toLowerCase();
  const name = str(fd, "name", 120);
  const role = fd.get("role") === "ADMIN" ? "ADMIN" : "EDITOR";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return fail("Enter a valid email.");
  if (name.length < 2) return fail("Enter their name.");
  if (await db.user.findUnique({ where: { email } })) return fail("That email already has an account.");
  const password = str(fd, "password", 200) || tempPassword();
  const problem = passwordProblem(password);
  if (problem) return fail(problem);
  await db.user.create({ data: { email, name, role, passwordHash: await hashPassword(password) } });
  const mail = emailLayout("You have been added to the GAC admin", [["Sign in at", absoluteUrl("/admin/login")], ["Email", email], ["Temporary password", password]], "Change your password in My account after you sign in.");
  const sent = await sendMail({ to: [email], subject: "Your GAC admin account", ...mail });
  revalidatePath("/admin/users");
  return ok(sent.ok ? `Added ${name}. They have been emailed their sign-in details.` : `Added ${name}. Their temporary password is ${password} (shown once; email is not set up).`);
}

export async function setUserActive(id: string, active: boolean) {
  const me = await requireUser("ADMIN");
  if (id === me.id) return;
  await db.user.update({ where: { id }, data: { active } });
  if (!active) await db.session.deleteMany({ where: { userId: id } });
  revalidatePath("/admin/users");
}

export async function setUserRole(id: string, role: "ADMIN" | "EDITOR") {
  const me = await requireUser("ADMIN");
  if (id === me.id) return;
  await db.user.update({ where: { id }, data: { role } });
  revalidatePath("/admin/users");
}

export async function resetUserPassword(id: string, _prev: FormState): Promise<FormState> {
  void _prev;
  await requireUser("ADMIN");
  const user = await db.user.findUniqueOrThrow({ where: { id } });
  const password = tempPassword();
  await db.user.update({ where: { id }, data: { passwordHash: await hashPassword(password) } });
  await db.session.deleteMany({ where: { userId: id } });
  const mail = emailLayout("Your GAC admin password was reset", [["Sign in at", absoluteUrl("/admin/login")], ["Temporary password", password]], "Change it in My account after you sign in.");
  const sent = await sendMail({ to: [user.email], subject: "Your GAC admin password was reset", ...mail });
  return ok(sent.ok ? `New password emailed to ${user.email}.` : `New password for ${user.email}: ${password} (shown once).`);
}
