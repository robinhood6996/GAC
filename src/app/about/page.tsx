import type { Metadata } from "next";
import { About } from "@/components/About";
import { Benefits } from "@/components/Benefits";
import { Icon } from "@/components/Icon";
import { Match } from "@/components/Match";
import { PageHero, Shell } from "@/components/Page";
import { Process } from "@/components/ProcessSection";
import { Stories } from "@/components/Stories";
import { ButtonLink } from "@/components/ui";
import { getContent, loadSchemaContext } from "@/lib/data";
import { aboutGraph } from "@/lib/schema";
import { site } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const { aboutDescription: description } = await getContent("seo");
  return {
    title: "About us",
    description,
    alternates: { canonical: "/about" },
    openGraph: { type: "website", url: "/about", title: `About ${site.shortName} | ${site.name}`, description },
  };
}

export default async function AboutPage() {
  const [ctx, about] = await Promise.all([loadSchemaContext(), getContent("about")]);
  return (
    <Shell graph={aboutGraph(ctx.seo.aboutDescription, ctx)}>
      <PageHero
        trail={[["About", "/about"]]}
        title={<>{about.heroTitle} <span className="accent-line">{about.heroAccent}</span></>}
        lead={about.heroLead}
      >
        <div className="page-hero__actions">
          <ButtonLink consult href="/#match">Book a free consultation</ButtonLink>
          <ButtonLink href="/services" variant="quiet">Our services</ButtonLink>
        </div>
      </PageHero>

      <About />

      <section aria-labelledby="values-title" className="section values">
        <div className="container grid12">
          <h2 id="values-title" className="values__title">{about.valuesTitle}</h2>
          <ul className="values__grid">
            {about.values.map((v, i) => (
              <li key={i} className="tile">
                <span className="tile__icon"><Icon name={v.icon} size={26} /></span>
                <h3>{v.title}</h3>
                <p>{v.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Process />
      <Benefits />
      <Stories />
      <Match />
    </Shell>
  );
}
