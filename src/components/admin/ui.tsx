import Link from "next/link";
import type { IconName } from "@/lib/types";
import { Icon } from "../Icon";

/* Server-safe admin building blocks. */

export function PageHead({ title, description, crumbs, children }: { title: string; description?: string; crumbs?: [string, string][]; children?: React.ReactNode }) {
  return (
    <header className="adm-head">
      <div>
        {crumbs && (
          <nav aria-label="Breadcrumb" className="adm-crumbs">
            {crumbs.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
          </nav>
        )}
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
      {children && <div className="adm-head__actions">{children}</div>}
    </header>
  );
}

export function Panel({ title, description, actions, children, flush }: { title?: string; description?: string; actions?: React.ReactNode; children: React.ReactNode; flush?: boolean }) {
  return (
    <section className="adm-panel" aria-label={title}>
      {(title || actions) && (
        <div className="adm-panel__head">
          <div>
            {title && <h2>{title}</h2>}
            {description && <p>{description}</p>}
          </div>
          {actions}
        </div>
      )}
      {flush ? children : <div className="adm-panel__body">{children}</div>}
    </section>
  );
}

export function Empty({ icon = "inbox", title, body, action }: { icon?: IconName; title: string; body: string; action?: React.ReactNode }) {
  return (
    <div className="adm-empty">
      <Icon name={icon} size={32} />
      <h3>{title}</h3>
      <p>{body}</p>
      {action}
    </div>
  );
}

export function Status({ s, label }: { s: string; label?: string }) {
  const text = label ?? s.charAt(0) + s.slice(1).toLowerCase();
  return <span className="adm-status" data-s={s}>{text}</span>;
}

export function Field({ label, hint, children, wide }: { label: string; hint?: string; children: React.ReactNode; wide?: boolean }) {
  return (
    <label className={`adm-field ${wide ? "adm-span-all" : ""}`}>
      <span>{label}</span>
      {children}
      {hint && <small>{hint}</small>}
    </label>
  );
}

export const fmtDate = (d: Date | string) =>
  new Date(d).toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Dhaka" });

export const fmtDay = (d: Date | string) =>
  new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Dhaka" });
