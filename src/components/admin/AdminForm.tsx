"use client";

import { useActionState } from "react";
import type { FormState } from "@/lib/admin/state";

/*
 * A form with a sticky save bar. The server action returns FormState; the bar shows
 * "Saved" or the error in words, and the button shows progress.
 */
export function AdminForm({
  action,
  children,
  submitLabel = "Save changes",
  aside,
}: {
  action: (prev: FormState, fd: FormData) => Promise<FormState>;
  children: React.ReactNode;
  submitLabel?: string;
  aside?: React.ReactNode;
}) {
  const [state, formAction, pending] = useActionState<FormState, FormData>(action, {});
  return (
    <form action={formAction} className="adm-form">
      {children}
      <div className="adm-formbar">
        <p className="adm-formbar__msg" role="status" aria-live="polite" data-kind={state.error ? "error" : state.ok ? "ok" : undefined}>
          {pending ? "Saving…" : state.error ?? state.message ?? "Changes are saved when you press the button."}
        </p>
        <div className="adm-head__actions">
          {aside}
          <button type="submit" className="adm-btn adm-btn--primary" disabled={pending} aria-busy={pending}>
            {pending ? "Saving…" : submitLabel}
          </button>
        </div>
      </div>
    </form>
  );
}
