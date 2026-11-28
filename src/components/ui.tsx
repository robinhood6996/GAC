import Link from "next/link";
import { Icon } from "./Icon";

type BtnProps = { href: string; children: React.ReactNode; variant?: "primary" | "gold" | "ghost" | "ghostDark"; className?: string };

const variants = {
  primary: "bg-brand text-white hover:bg-brand-dark shadow-[0_14px_30px_-12px_rgba(11,71,184,.6)]",
  gold: "bg-gold text-navy hover:bg-gold-soft",
  ghost: "bg-white text-navy border border-line-strong hover:border-brand",
  ghostDark: "bg-transparent text-white border border-[#3E66B8] hover:bg-white/10",
};

export function ButtonLink({ href, children, variant = "primary", className = "" }: BtnProps) {
  return (
    <Link
      href={href}
      className={`group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-base font-semibold transition hover:-translate-y-0.5 ${variants[variant]} ${className}`}
    >
      {children}
      {variant !== "ghost" && <Icon name="arrow" size={18} className="nudge" />}
    </Link>
  );
}

export function SectionHeading({
  eyebrow, title, intro, id, center = false, dark = false,
}: { eyebrow: string; title: string; intro?: string; id?: string; center?: boolean; dark?: boolean }) {
  return (
    <div className={`reveal flex flex-col gap-4 ${center ? "items-center text-center" : ""}`}>
      <span className={`eyebrow ${center ? "self-center!" : ""} ${dark ? "bg-white!" : ""}`}>{eyebrow}</span>
      <h2 id={id} className="max-w-3xl text-[clamp(32px,3.6vw,48px)] font-extrabold leading-[1.1] text-navy">
        {title}
      </h2>
      {intro && <p className="max-w-2xl text-[17px] text-muted">{intro}</p>}
    </div>
  );
}
