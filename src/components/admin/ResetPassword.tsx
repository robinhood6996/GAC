"use client";

import { useActionState } from "react";
import type { FormState } from "@/lib/admin/state";

/* Inline "Reset password" for a table row; shows the outcome beside the button. */
export function ResetPassword({ action }: { action: (prev: FormState) => Promise<FormState> }) {
  const [state, run, pending] = useActionState<FormState>(action, {});
  return (
    <form action={run} style={{ display: "inline-flex", alignItems: "center", gap: "var(--space-xs)" }}>
      <button type="submit" className="adm-btn adm-btn--sm" disabled={pending} aria-busy={pending}
        onClick={(e) => { if (!window.confirm("Reset this password? They are signed out and get a new temporary password.")) e.preventDefault(); }}>
        {pending ? "Working…" : "Reset password"}
      </button>
      {(state.message || state.error) && <span role="status" className="adm-muted">{state.error ?? state.message}</span>}
    </form>
  );
}
