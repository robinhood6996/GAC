"use client";

import { Icon } from "@/components/Icon";

/* Error state for any admin screen: what broke and what to do. */
export default function AdminError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="adm-panel">
      <div className="adm-empty">
        <Icon name="shield" size={32} />
        <h3>This screen could not load</h3>
        <p>Usually the database is unreachable or a setting is missing. Try again; if it keeps happening, send this code to your developer: {error.digest ?? "no code"}.</p>
        <button type="button" className="adm-btn adm-btn--primary" onClick={reset}>Try again</button>
      </div>
    </section>
  );
}
