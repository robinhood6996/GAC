import Link from "next/link";
import { toJsonLd } from "@/lib/schema";
import { Footer } from "./Footer";
import { SiteHeader } from "./SiteHeader";
import { Icon } from "./Icon";

/* The frame every inner page shares: JSON-LD, the nav, main and the footer. */
export function Shell({ graph, children }: { graph?: Record<string, unknown>; children: React.ReactNode }) {
  return (
    <>
      {graph && <JsonLd data={graph} />}
      <div id="top" />
      <SiteHeader />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(data) }} />;
}

/* While a page's own content streams in: the opening band in the shape of a page hero. */
export function PageSkeleton() {
  return (
    <section className="page-hero" aria-busy="true" aria-label="Loading">
      <div className="container page-hero__text">
        <span className="skel" style={{ width: 220, height: 16 }} />
        <span className="skel" style={{ width: "min(640px, 90%)", height: 56 }} />
        <span className="skel" style={{ width: "min(520px, 80%)", height: 20 }} />
      </div>
    </section>
  );
}

/* An inner page's opening: breadcrumbs, the title, one line and optional actions. */
export function PageHero({
  trail,
  title,
  lead,
  children,
  aside,
}: {
  trail: [string, string][];
  title: React.ReactNode;
  lead?: string;
  children?: React.ReactNode;
  aside?: React.ReactNode;
}) {
  return (
    <section className="page-hero" aria-labelledby="page-title">
      <div aria-hidden className="page-hero__glow" />
      <div className={`container grid12 page-hero__grid ${aside ? "page-hero__grid--aside" : ""}`}>
        <div className="page-hero__text">
          <nav aria-label="Breadcrumb" className="crumbs">
            <ol>
              <li><Link href="/">Home</Link></li>
              {trail.map(([name, href], i) => (
                <li key={href}>
                  <Icon name="right" size={14} />
                  {i === trail.length - 1 ? <span aria-current="page">{name}</span> : <Link href={href}>{name}</Link>}
                </li>
              ))}
            </ol>
          </nav>
          <h1 id="page-title">{title}</h1>
          {lead && <p className="lead">{lead}</p>}
          {children}
        </div>
        {aside && <div className="page-hero__aside">{aside}</div>}
      </div>
    </section>
  );
}
