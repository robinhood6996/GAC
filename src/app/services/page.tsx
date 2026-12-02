import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { Match } from "@/components/Match";
import { PageHero, Shell } from "@/components/Page";
import { Process } from "@/components/Process";
import { ButtonLink } from "@/components/ui";
import { servicePath } from "@/lib/content";
import { loadSchemaContext } from "@/lib/data";
import { servicesGraph } from "@/lib/schema";

const description =
  "University matchmaking and admission, student visa processing, bank support, documents support and visa fee payment for students in Bangladesh.";

export const metadata: Metadata = {
  title: "Study abroad services",
  description,
  alternates: { canonical: "/services" },
  openGraph: { type: "website", url: "/services", title: "Study abroad services | GAC", description },
};

export default async function ServicesPage() {
  const ctx = await loadSchemaContext();
  const { services } = ctx;
  return (
    <Shell graph={servicesGraph(description, ctx)}>
      <PageHero
        trail={[["Services", "/services"]]}
        title={<>Admission, visa, FD <span className="accent-line">and fees.</span></>}
        lead="Use GAC end to end, or pick only the help you need. Every service starts with a free consultation."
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
