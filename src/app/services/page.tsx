import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { Match } from "@/components/Match";
import { PageHero, Shell } from "@/components/Page";
import { Process } from "@/components/ProcessSection";
import { ButtonLink } from "@/components/ui";
import { servicePath } from "@/lib/content";
import { getContent, loadSchemaContext } from "@/lib/data";
import { servicesGraph } from "@/lib/schema";

export async function generateMetadata(): Promise<Metadata> {
  const { servicesDescription: description } = await getContent("seo");
  return {
    title: "Study abroad services",
    description,
    alternates: { canonical: "/services" },
    openGraph: { type: "website", url: "/services", title: "Study abroad services | GAC", description },
  };
}

export default async function ServicesPage() {
  const [ctx, pages] = await Promise.all([loadSchemaContext(), getContent("pages")]);
  const { services } = ctx;
  return (
    <Shell graph={servicesGraph(ctx.seo.servicesDescription, ctx)}>
      <PageHero
        trail={[["Services", "/services"]]}
        title={<>{pages.servicesTitle} <span className="accent-line">{pages.servicesAccent}</span></>}
        lead={pages.servicesLead}
      >
        <div className="page-hero__actions">
          <ButtonLink consult href="/#match">Book a free consultation</ButtonLink>
        </div>
      </PageHero>

      <section aria-labelledby="all-services" className="section svc-index">
        <div className="container">
          <h2 id="all-services" className="sr-only">All services</h2>
          <ul className="svc-cards">
            {services.map((s, i) => (
              <li key={s.id} className={`svc-card ${i === 0 ? "svc-card--lead" : ""}`}>
                <span className="svc-card__icon"><Icon name={s.icon} size={28} /></span>
                <h3><Link href={servicePath(s.id)} className="svc-card__link">{s.title}</Link></h3>
                <p>{s.detail?.headline ?? s.summary}</p>
                <ul className="svc-card__points">
                  {s.points.map((p, k) => (
                    <li key={p}><Icon name={s.pointIcons[k] ?? "check"} size={18} />{p}</li>
                  ))}
                </ul>
                <span aria-hidden className="svc-card__more">
                  View service
                  <Icon name="right" size={16} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Process />
      <Match />
    </Shell>
  );
}
