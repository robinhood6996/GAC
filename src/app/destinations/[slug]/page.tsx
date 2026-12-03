import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ConsultLink, CtaBand, DestinationCard } from "@/components/DestinationCards";
import { Flag } from "@/components/Flag";
import { Icon } from "@/components/Icon";
import { Match } from "@/components/Match";
import { JsonLd, PageHero, PageSkeleton, Shell } from "@/components/Page";
import { getCountries, getCountry, getVisaDocuments } from "@/lib/data";
import { countryPath } from "@/lib/destinations";
import { countryGraph } from "@/lib/schema";

export async function generateStaticParams() {
  return (await getCountries()).map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/destinations/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = await getCountry(slug);
  if (!c) return {};
  const path = countryPath(c.slug);
  const title = `Study in ${c.name} from Bangladesh`;
  return {
    title,
    description: c.intro,
    alternates: { canonical: path },
    openGraph: { type: "website", url: path, title: `${title} | GAC`, description: c.intro, images: [{ url: c.image.src, alt: c.image.alt }] },
  };
}

/* Reads the slug inside Suspense so the route's shell can regenerate after admin edits. */
async function CountryContent({ params }: Pick<PageProps<"/destinations/[slug]">, "params">) {
  const { slug } = await params;
  const c = await getCountry(slug);
  if (!c) notFound();
  const [all, docs] = await Promise.all([getCountries(), getVisaDocuments()]);
  const others = all.filter((x) => x.slug !== c.slug);

  return (
    <>
      <JsonLd data={countryGraph(c)} />
      <PageHero
        trail={[["Destinations", "/destinations"], [`Study in ${c.name}`, countryPath(c.slug)]]}
        title={<><span className="country-flag"><Flag code={c.code} height={28} /></span>Study in {c.name}</>}
        lead={c.intro}
        aside={
          <figure className="country-photo">
            <div className="country-photo__frame">
              <Image src={c.image.src} alt={c.image.alt} fill priority sizes="(min-width: 64rem) 34vw, 100vw" style={{ objectFit: "cover", objectPosition: c.image.position ?? "50% 50%" }} />
            </div>
            {c.image.credit && (
              <figcaption>
                Photo: <a href={c.image.credit.url}>{c.image.credit.author}</a> ({c.image.credit.license})
              </figcaption>
            )}
          </figure>
        }
      >
        <p className="country-tagline">{c.tagline}</p>
        <div className="page-hero__actions">
          <ConsultLink destination={c.formName}>Get a free {c.name} assessment</ConsultLink>
          <Link href="#universities" className="btn btn--quiet">See universities</Link>
        </div>
      </PageHero>

      <section aria-label={`${c.name} at a glance`} className="facts-strip">
        <div className="container">
          <dl className="facts-strip__list">
            {c.facts.map((f) => (
              <div key={f.label}>
                <dt><Icon name={f.icon} size={20} />{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="why-title" className="section svc-detail">
        <div className="container grid12">
          <h2 id="why-title" className="svc-detail__title">Why students choose {c.name}.</h2>
          <ul className="svc-detail__tiles">
            {c.why.map((w, i) => (
              <li key={w.title} className="tile">
                <span className="tile__num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{w.title}</h3>
                <p>{w.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="universities" aria-labelledby="uni-title" className="section unis">
        <div className="container grid12">
          <div className="unis__main">
            <h2 id="uni-title">Well-known universities in {c.name}.</h2>
            <p className="lead">A starting point only: your shortlist is built from your profile, and often includes universities that fit you better.</p>
            <ol className="unis__list">
              {c.universities.map((u) => (
                <li key={u}><span className="unis__icon"><Icon name="cap" size={20} /></span>{u}</li>
              ))}
            </ol>
          </div>
          <div className="unis__side">
            <div>
              <h3>Popular cities</h3>
              <ul className="tag-list">{c.cities.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            <div>
              <h3>Popular subjects</h3>
              <ul className="tag-list">{c.subjects.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title={`Get your ${c.name} shortlist.`}
        body={`Tell us your grades and budget and we will match you with universities in ${c.name}, free.`}
        label="Book a free consultation"
        destination={c.formName}
      />

      <section aria-label="Costs and visa" className="section svc-split">
        <div className="container grid12">
          <div className="svc-split__col">
            <h2>Costs to plan for</h2>
            <ul className="ticks">
              {c.budget.map((x) => <li key={x}><Icon name="wallet" size={18} />{x}</li>)}
            </ul>
            <div className="work-note">
              <h3><Icon name="clock" size={20} />Work during and after study</h3>
              <p>{c.work}</p>
            </div>
          </div>
          <div className="svc-split__col svc-split__col--card">
            <h2>{c.visa.name}</h2>
            <ol className="visa-steps">
              {c.visa.steps.map((x, i) => <li key={x}><span>{i + 1}</span>{x}</li>)}
            </ol>
            <Link href="/services/student-visa" className="textlink">How GAC handles your visa file</Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="docs-title" className="section visa-docs">
        <div className="container grid12">
          <div className="visa-docs__head">
            <h2 id="docs-title">Documents for your {c.name} visa file.</h2>
            {docs.intro && <p className="lead">{docs.intro}</p>}
          </div>
          <div className="visa-docs__grid">
            {docs.groups.map((g) => (
              <div key={g.title} className="visa-docs__group">
                <h3><Icon name={g.icon} size={22} />{g.title}</h3>
                <ul className="ticks">
                  {g.items.map((x, i) => <li key={i}><Icon name="check" size={18} />{x}</li>)}
                </ul>
              </div>
            ))}
          </div>
          <p className="visa-docs__note">
            Your family gets all financial documents directly from its own bank. GAC never arranges funds or bank documents.{" "}
            <Link href="/services/financial-document-review" className="textlink">How we review your financial documents</Link>
          </p>
        </div>
      </section>

      <section aria-labelledby="cfaq-title" className="section svc-faq">
        <div className="container grid12">
          <h2 id="cfaq-title" className="svc-detail__title">Questions about studying in {c.name}.</h2>
          <div className="faq__list svc-faq__list">
            {c.faqs.map((f) => (
              <details key={f.q}>
                <summary><h3>{f.q}</h3><Icon name="chevron" size={20} /></summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Match source={`destination:${c.slug}`} destination={c.formName} title={`Plan your studies in ${c.name}.`} />

      <section aria-labelledby="others-title" className="section svc-others">
        <div className="container">
          <h2 id="others-title" className="svc-detail__title">Compare other destinations.</h2>
          <ul className="dcards dcards--short">
            {others.map((o) => <li key={o.slug}><DestinationCard c={o} size="short" /></li>)}
          </ul>
        </div>
      </section>
    </>
  );
}

export default function CountryPage({ params }: PageProps<"/destinations/[slug]">) {
  return (
    <Shell>
      <Suspense fallback={<PageSkeleton />}>
        <CountryContent params={params} />
      </Suspense>
    </Shell>
  );
}
