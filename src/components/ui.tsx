import Link from "next/link";

type BtnProps = { href: string; children: React.ReactNode; variant?: "primary" | "quiet"; className?: string; consult?: boolean };

/* The page's one primary button style, and its quiet partner. Styles live in globals.css (.btn). */
/* `consult` opens the consultation popup when script runs; without script the link still reaches the form at /#match. */
export function ButtonLink({ href, children, variant = "primary", className = "", consult = false }: BtnProps) {
  return (
    <Link href={href} data-consult={consult ? "" : undefined} className={`btn ${variant === "quiet" ? "btn--quiet" : ""} ${className}`}>
      {children}
    </Link>
  );
}
