"use client";

import { useActionState, useState } from "react";
import { login } from "@/lib/admin/auth-actions";
import type { FormState } from "@/lib/admin/state";

export function LoginForm({ next }: { next: string }) {
  const [state, action, pending] = useActionState<FormState, FormData>(login, {});
  // Controlled so a failed attempt (React resets the form after an action) keeps the email.
  const [email, setEmail] = useState("");
  return (
    <form action={action} className="adm-form" noValidate>
      <input type="hidden" name="next" value={next} />
      <label className="adm-field">
        <span>Email</span>
        <input className="adm-input" name="email" type="email" autoComplete="username" required autoFocus value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={state.error ? true : undefined} />
      </label>
      <label className="adm-field">
        <span>Password</span>
        <input className="adm-input" name="password" type="password" autoComplete="current-password" required aria-invalid={state.error ? true : undefined} />
      </label>
      {state.error && <p role="alert" className="adm-alert" data-kind="error">{state.error}</p>}
      <button type="submit" className="adm-btn adm-btn--primary" disabled={pending} aria-busy={pending}>
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
