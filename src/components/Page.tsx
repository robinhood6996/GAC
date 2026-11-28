import Link from "next/link";
import { toJsonLd } from "@/lib/schema";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Icon } from "./Icon";

/* The frame every inner page shares: JSON-LD, the nav, main and the footer. */
export function Shell({ graph, children }: { graph: Record<string, unknown>; children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(graph) }} />
      <div id="top" />
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </>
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
