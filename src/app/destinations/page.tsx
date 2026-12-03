import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ConsultLink, CtaBand, DestinationCard } from "@/components/DestinationCards";
import { Flag } from "@/components/Flag";
import { Icon } from "@/components/Icon";
import { Match } from "@/components/Match";
import { PageHero, Shell } from "@/components/Page";
import { getContent, getTokens, loadSchemaContext } from "@/lib/data";
import { fill } from "@/lib/site-content";
import { countryPath } from "@/lib/destinations";
import { destinationsGraph } from "@/lib/schema";

export async function generateMetadata(): Promise<Metadata> {
  const { destinationsDescription: description } = await getContent("seo");
  return {
    title: "Study abroad destinations",
    description,
    alternates: { canonical: "/destinations" },
    openGraph: { type: "website", url: "/destinations", title: "Study abroad destinations | GAC", description, images: [{ url: "/images/destinations/australia.jpg" }] },
  };
}

export default async function DestinationsPage() {
  const [ctx, hub, tokens] = await Promise.all([loadSchemaContext(), getContent("destinationsHub"), getTokens()]);
  const { countries } = ctx;
  const more = ctx.index.filter((d) => !d.href);

  return (
    <Shell graph={destinationsGraph(ctx.seo.destinationsDescription, ctx)}>
      <PageHero
        trail={[["Destinations", "/destinations"]]}
        title={<>{hub.heroTitle} <span className="accent-line">{hub.heroAccent}</span></>}
        lead={fill(hub.heroLead, tokens)}
      >
        <div className="page-hero__actions">
          <ConsultLink>Get a free profile assessment</ConsultLink>
          <Link href="#compare" className="btn btn--quiet">Compare destinations</Link>
        </div>
      </PageHero>

      <section aria-labelledby="popular-title" className="section dest-hub">
        <div className="container">
          <div className="dest-hub__head">
            <h2 id="popular-title">{hub.popularTitle}</h2>
            <p className="lead">{hub.popularLead}</p>
          </div>
          <ul className="dcards">
            {countries.map((c) => <li key={c.slug}><DestinationCard c={c} /></li>)}
            <li className="dcards__more">
              <div className="dcards__more-card">
                <h3>Not sure where to start?</h3>
                <p>A counsellor will compare countries against your grades, budget and goals, free and end to end.</p>
                <ConsultLink>Get a free profile assessment</ConsultLink>
              </div>
            </li>
          </ul>

          {more.length > 0 && <div className="dest-more">
            <h3>{hub.moreTitle}</h3>
            <ul>
              {more.map((d) => (
                <li key={`${d.code}-${d.name}`}>
                  <Link href="/#match" data-consult={d.formName} className="dest-more__chip">
                    <Flag code={d.code} height={16} />
                    {d.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>}
        </div>
      </section>

      <section aria-labelledby="reasons-title" className="section reasons">
        <div className="container grid12 reasons__grid">
          <figure className="photo reasons__photo">
            {hub.reasonsPhoto && <Image src={hub.reasonsPhoto} alt={hub.reasonsPhotoAlt} fill sizes="(min-width: 64rem) 40vw, 100vw" style={{ objectFit: "cover", objectPosition: "50% 60%" }} />}
          </figure>
          <div className="reasons__text">
            <h2 id="reasons-title">{hub.reasonsTitle}</h2>
            <ol className="reasons__list">
              {hub.reasons.map((r, i) => (
                <li key={i}>
                  <span className="tile__icon"><Icon name={r.icon} size={24} /></span>
                  <div>
                    <h3>{r.title}</h3>
                    <p>{r.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <CtaBand title={hub.cta1Title} body={hub.cta1Body} />

      <section aria-labelledby="factors-title" className="section factors">
        <div className="container grid12">
          <div className="factors__head">
            <h2 id="factors-title">{hub.factorsTitle}</h2>
            <p className="lead">{hub.factorsLead}</p>
          </div>
          <ul className="factors__grid">
            {hub.factors.map((f, i) => (
              <li key={i} className="tile">
                <span className="tile__icon"><Icon name={f.icon} size={24} /></span>
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        tone="gold"
        title={hub.cta2Title}
        body={hub.cta2Body}
        label={hub.cta2Label}
      />

      <section aria-labelledby="hubsteps-title" className="section hub-steps">
        <div className="container">
          <h2 id="hubsteps-title" className="svc-detail__title">{hub.stepsTitle}</h2>
          <ol className="hub-steps__list">
            {hub.steps.map((s, i) => (
              <li key={i}>
                <span className="hub-steps__icon"><Icon name={s.icon} size={24} /></span>
                <span className="hub-steps__num">Step {i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="compare" aria-labelledby="compare-title" className="section compare">
        <div className="container">
          <h2 id="compare-title" className="svc-detail__title">{hub.compareTitle}</h2>
          <div className="compare__wrap" role="region" aria-labelledby="compare-title" tabIndex={0}>
            <table className="compare__table">
              <thead>
                <tr>
                  <th scope="col">Country</th>
                  <th scope="col">Main intakes</th>
                  <th scope="col">Bachelor&rsquo;s</th>
                  <th scope="col">Master&rsquo;s</th>
                  <th scope="col">Student visa</th>
                </tr>
              </thead>
              <tbody>
                {countries.map((c) => (
                  <tr key={c.slug}>
                    <th scope="row">
                      <Link href={countryPath(c.slug)}><Flag code={c.code} height={14} />{c.name}</Link>
                    </th>
                    {c.facts.map((f) => <td key={f.label}>{f.value}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="compare__note">{hub.compareNote}</p>
        </div>
      </section>

      <Match source="destinations" title={hub.matchTitle} />
    </Shell>
  );
}
