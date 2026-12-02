import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Icon } from "@/components/Icon";
import { Match } from "@/components/Match";
import { JsonLd, PageHero, PageSkeleton, Shell } from "@/components/Page";
import { ButtonLink } from "@/components/ui";
import { servicePath } from "@/lib/content";
import { getService, getServices } from "@/lib/data";
import { serviceGraph } from "@/lib/schema";

export async function generateStaticParams() {
  return (await getServices()).map((s) => ({ slug: s.id }));
}

async function load(slug: string) {
  const service = await getService(slug);
  if (!service || !service.detail) notFound();
  return { service, detail: service.detail };
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = await getService(slug);
  if (!s) return {};
  const path = servicePath(s.id);
  return {
    title: s.title,
    description: s.summary,
    alternates: { canonical: path },
    openGraph: { type: "website", url: path, title: `${s.title} | GAC`, description: s.summary },
  };
}

/* Reads the slug inside Suspense so the route's shell can regenerate after admin edits. */
async function ServiceContent({ params }: Pick<PageProps<"/services/[slug]">, "params">) {
  const { slug } = await params;
  const { service: s, detail: d } = await load(slug);
  const others = (await getServices()).filter((x) => x.id !== s.id);

  return (
    <>
      <JsonLd data={serviceGraph(s)} />
      <PageHero
        trail={[["Services", "/services"], [s.title, servicePath(s.id)]]}
        title={s.title}
        lead={d.intro}
        aside={
          <div className="svc-aside">
            <span className="svc-aside__icon"><Icon name={s.icon} size={34} /></span>
            <p className="svc-aside__head">{d.headline}</p>
            <ul>
              {s.points.map((p, k) => (
                <li key={p}><span className="svc-aside__tick"><Icon name={s.pointIcons[k] ?? "check"} size={18} /></span>{p}</li>
              ))}
            </ul>
            <ButtonLink consult href="/#match" className="btn--block">Book a free consultation</ButtonLink>
          </div>
        }
      />

      <section aria-labelledby="includes-title" className="section svc-detail">
        <div className="container grid12">
          <h2 id="includes-title" className="svc-detail__title">What&rsquo;s included.</h2>
          <ul className="svc-detail__tiles">
            {d.includes.map((it) => (
              <li key={it.title} className="tile">
                <span className="tile__icon"><Icon name={it.icon} size={26} /></span>
                <h3>{it.title}</h3>
                <p>{it.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="steps-title" className="section svc-steps band">
        <div className="container grid12">
          <h2 id="steps-title" className="svc-detail__title">How it works.</h2>
          <ol className="svc-steps__list">
            {d.howItWorks.map((st, i) => (
              <li key={st.title}>
                <span className="svc-steps__num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-label="Who it is for and what to bring" className="section svc-split">
        <div className="container grid12">
          <div className="svc-split__col">
            <h2>Who it&rsquo;s for</h2>
            <ul className="ticks">
              {d.forWho.map((x) => <li key={x}><Icon name="check" size={18} />{x}</li>)}
            </ul>
          </div>
          <div className="svc-split__col svc-split__col--card">
            <h2>Documents to bring</h2>
            <ul className="ticks">
              {d.documents.map((x) => <li key={x}><Icon name="file" size={18} />{x}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="svc-faq-title" className="section svc-faq">
        <div className="container grid12">
          <h2 id="svc-faq-title" className="svc-detail__title">Questions about {s.title.toLowerCase()}.</h2>
          <div className="faq__list svc-faq__list">
            {d.faqs.map((f) => (
              <details key={f.q}>
                <summary><h3>{f.q}</h3><Icon name="chevron" size={20} /></summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="other-title" className="section svc-others">
        <div className="container">
          <h2 id="other-title" className="svc-detail__title">Other services.</h2>
          <ul className="svc-others__list">
            {others.map((o) => (
              <li key={o.id}>
                <Link href={servicePath(o.id)} className="svc-other">
                  <span className="svc-card__icon"><Icon name={o.icon} size={22} /></span>
                  <span>{o.title}</span>
                  <Icon name="right" size={18} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Match />
    </>
  );
}

export default function ServicePage({ params }: PageProps<"/services/[slug]">) {
  return (
    <Shell>
      <Suspense fallback={<PageSkeleton />}>
        <ServiceContent params={params} />
      </Suspense>
    </Shell>
  );
}
