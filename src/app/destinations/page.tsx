import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ConsultLink, CtaBand, DestinationCard } from "@/components/DestinationCards";
import { Flag } from "@/components/Flag";
import { Icon } from "@/components/Icon";
import { Match } from "@/components/Match";
import { PageHero, Shell } from "@/components/Page";
import { destinations } from "@/lib/content";
import { loadSchemaContext } from "@/lib/data";
import { countryPath, factors, hubSteps, reasons } from "@/lib/destinations";
import { destinationsGraph } from "@/lib/schema";

const description =
  "Compare study destinations for students from Bangladesh: the UK, USA, Canada, Australia, Germany, Ireland, Malaysia and more, with intakes, degree lengths and student visas, plus free guidance from GAC.";

export const metadata: Metadata = {
  title: "Study abroad destinations",
  description,
  alternates: { canonical: "/destinations" },
  openGraph: { type: "website", url: "/destinations", title: "Study abroad destinations | GAC", description, images: [{ url: "/images/destinations/australia.jpg" }] },
};

export default async function DestinationsPage() {
  const ctx = await loadSchemaContext();
  const { countries } = ctx;
  const featuredCodes = new Set(countries.map((c) => c.code));
  const more = destinations.filter((d) => !featuredCodes.has(d.code));

  return (
    <Shell graph={destinationsGraph(description, ctx)}>
      <PageHero
        trail={[["Destinations", "/destinations"]]}
        title={<>Choose where you <span className="accent-line">study next.</span></>}
        lead="Eighteen countries, one honest comparison. Explore the most popular destinations for students from Bangladesh, then let a counsellor match you to the right one."
      >
        <div className="page-hero__actions">
          <ConsultLink>Get a free profile assessment</ConsultLink>
          <Link href="#compare" className="btn btn--quiet">Compare destinations</Link>
        </div>
      </PageHero>

      <section aria-labelledby="popular-title" className="section dest-hub">
        <div className="container">
          <div className="dest-hub__head">
            <h2 id="popular-title">Popular destinations.</h2>
            <p className="lead">Each guide covers intakes, costs to plan for, the student visa and work after study.</p>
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

          <div className="dest-more">
            <h3>Also available through GAC</h3>
            <ul>
              {more.map((d) => (
                <li key={d.code}>
                  <Link href="/#match" data-consult="" className="dest-more__chip">
                    <Flag code={d.code} height={16} />
                    {d.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="reasons-title" className="section reasons">
        <div className="container grid12 reasons__grid">
          <figure className="photo reasons__photo">
            <Image src="/images/blog/library-students.jpg" alt="Students working at desks in a university reading room" fill sizes="(min-width: 64rem) 40vw, 100vw" style={{ objectFit: "cover", objectPosition: "50% 60%" }} />
          </figure>
          <div className="reasons__text">
            <h2 id="reasons-title">Five reasons studying abroad is worth it.</h2>
            <ol className="reasons__list">
              {reasons.map((r) => (
                <li key={r.title}>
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

      <CtaBand title="Start your study abroad journey today." body="Talk to a counsellor and take the first step toward a degree abroad." />

      <section aria-labelledby="factors-title" className="section factors">
        <div className="container grid12">
          <div className="factors__head">
            <h2 id="factors-title">What to weigh before you choose.</h2>
            <p className="lead">Six questions that decide whether a destination really fits you.</p>
          </div>
          <ul className="factors__grid">
            {factors.map((f) => (
              <li key={f.title} className="tile">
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
        title="Ask which scholarships you could apply for."
        body="Many universities offer merit awards to international students. We check your eligibility for free."
        label="Check my eligibility"
      />

      <section aria-labelledby="hubsteps-title" className="section hub-steps">
        <div className="container">
          <h2 id="hubsteps-title" className="svc-detail__title">Study abroad in five steps.</h2>
          <ol className="hub-steps__list">
            {hubSteps.map((s, i) => (
              <li key={s.title}>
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
          <h2 id="compare-title" className="svc-detail__title">Destinations at a glance.</h2>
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
          <p className="compare__note">Rules on funds, fees and post-study work change. A counsellor confirms the current position for your intake.</p>
        </div>
      </section>

      <Match source="destinations" title="Find your best-fit destination." />
    </Shell>
  );
}
