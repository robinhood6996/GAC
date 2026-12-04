"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createSession, endSession, hashPassword, passwordProblem, requireUser, tooManyAttempts, verifyPassword } from "@/lib/auth";
import { db } from "@/lib/db";
import { fail, ok, str, type FormState } from "./state";

/** Sign in. Generic error text so the form never reveals which emails exist. */
export async function login(_prev: FormState, fd: FormData): Promise<FormState> {
  const email = str(fd, "email", 160).toLowerCase();
  const password = String(fd.get("password") ?? "");
  const next = str(fd, "next", 200);
  if (!email || !password) return fail("Enter your email and password.");
  if (await tooManyAttempts(email)) return fail("Too many attempts. Wait 15 minutes and try again.");

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ?? null;
  const user = await db.user.findUnique({ where: { email } });
  const valid = Boolean(user && user.active && (await verifyPassword(password, user.passwordHash)));
  await db.loginAttempt.create({ data: { email, ip, ok: valid } });
  if (!user || !valid) return fail("That email and password do not match.");

  await createSession(user.id);
  await db.user.update({ where: { id: user.id }, data: { lastLoginAt: new Date() } });
  redirect(next.startsWith("/admin") ? next : "/admin");
}

export async function logout() {
  await endSession();
  redirect("/admin/login");
}

/** Change your own password (needs the current one). */
export async function changePassword(_prev: FormState, fd: FormData): Promise<FormState> {
  const me = await requireUser();
  const current = String(fd.get("current") ?? "");
  const next = String(fd.get("next") ?? "");
  const user = await db.user.findUniqueOrThrow({ where: { id: me.id } });
  if (!(await verifyPassword(current, user.passwordHash))) return fail("Your current password is not right.");
  const problem = passwordProblem(next);
  if (problem) return fail(problem);
  if (next !== String(fd.get("confirm") ?? "")) return fail("The new passwords do not match.");
  await db.user.update({ where: { id: me.id }, data: { passwordHash: await hashPassword(next) } });
  return ok("Password changed.");
}
