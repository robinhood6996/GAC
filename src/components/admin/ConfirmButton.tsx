"use client";

import { useFormStatus } from "react-dom";

/* A submit button that asks before a destructive action. Place inside a <form action={serverAction}>. */
export function ConfirmButton({ children, message, className = "adm-btn adm-btn--danger adm-btn--sm" }: { children: React.ReactNode; message: string; className?: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      className={className}
      disabled={pending}
      aria-busy={pending}
      onClick={(e) => { if (!window.confirm(message)) e.preventDefault(); }}
    >
      {pending ? "Working…" : children}
    </button>
  );
}

export function SubmitButton({ children, className = "adm-btn adm-btn--sm" }: { children: React.ReactNode; className?: string }) {
  const { pending } = useFormStatus();
  return <button type="submit" className={className} disabled={pending} aria-busy={pending}>{pending ? "Working…" : children}</button>;
}
