import Image from "next/image";
import Link from "next/link";
import { countryPath, type Country } from "@/lib/destinations";
import { Flag } from "./Flag";
import { Icon } from "./Icon";

/* A country as a tall photo card: the landmark under a navy shade, the flag and name at the foot. */
export function DestinationCard({ c, size = "tall" }: { c: Country; size?: "tall" | "short" }) {
  return (
    <article className={`dcard dcard--${size}`}>
      <Image
        src={c.image.src}
        alt=""
        fill
        sizes={size === "tall" ? "(min-width: 64rem) 25vw, (min-width: 40rem) 50vw, 100vw" : "(min-width: 64rem) 16vw, 50vw"}
        style={{ objectFit: "cover", objectPosition: c.image.position ?? "50% 50%" }}
      />
      <div className="dcard__foot">
        <span className="dcard__flag"><Flag code={c.code} height={18} /></span>
        <h3><Link href={countryPath(c.slug)} className="dcard__link">Study in {c.name}</Link></h3>
        {size === "tall" && <p>{c.tagline}</p>}
        <span aria-hidden className="dcard__more">Explore <Icon name="right" size={16} /></span>
      </div>
    </article>
  );
}

/* A call-to-action band. The button opens the consultation popup (preselecting `destination` when given). */
export function CtaBand({
  title,
  body,
  label = "Get a free profile assessment",
  destination,
  tone = "navy",
}: {
  title: string;
  body: string;
  label?: string;
  destination?: string;
  tone?: "navy" | "gold" | "sky";
}) {
  return (
    <section className={`cta-band cta-band--${tone} ${tone === "navy" ? "band" : ""}`} aria-label={title}>
      <div className="container cta-band__row">
        <div>
          <p className="cta-band__title">{title}</p>
          <p className="cta-band__body">{body}</p>
        </div>
        <ConsultLink destination={destination} variant={tone === "navy" ? "primary" : "dark"}>{label}</ConsultLink>
      </div>
    </section>
  );
}

/* A button that opens the consultation popup; without script it is a plain link to the form. */
export function ConsultLink({ children, destination, variant = "primary" }: { children: React.ReactNode; destination?: string; variant?: "primary" | "quiet" | "dark" }) {
  const cls = variant === "quiet" ? "btn btn--quiet" : variant === "dark" ? "btn btn--dark" : "btn";
  return (
    <Link href="/#match" data-consult={destination ?? ""} className={cls}>
      {children}
      <Icon name="right" size={18} />
    </Link>
  );
}
