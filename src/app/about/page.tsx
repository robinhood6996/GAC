import type { Metadata } from "next";
import { About } from "@/components/About";
import { Benefits } from "@/components/Benefits";
import { Icon } from "@/components/Icon";
import { Match } from "@/components/Match";
import { PageHero, Shell } from "@/components/Page";
import { Process } from "@/components/Process";
import { Stories } from "@/components/Stories";
import { ButtonLink } from "@/components/ui";
import { loadSchemaContext } from "@/lib/data";
import { aboutGraph } from "@/lib/schema";
import { site } from "@/lib/site";

const description =
  "GAC is a study abroad consultancy in Dhaka. One counsellor matches you with the right universities and carries your admission, bank and visa file to departure.";

export const metadata: Metadata = {
  title: "About us",
  description,
  alternates: { canonical: "/about" },
  openGraph: { type: "website", url: "/about", title: `About ${site.shortName} | ${site.name}`, description },
};

const values = [
  { icon: "target", title: "Fit before brand", body: "We recommend universities for your profile and budget, not for a name on a list." },
  { icon: "shield", title: "Honest advice", body: "We tell you your real chances, including when a plan needs to change." },
  { icon: "users", title: "One counsellor", body: "The person who meets you first stays with your file to the end." },
  { icon: "clock", title: "Clear updates", body: "You always know what is submitted, what is pending and what comes next." },
] as const;

export default async function AboutPage() {
  const ctx = await loadSchemaContext();
  return (
    <Shell graph={aboutGraph(description, ctx)}>
      <PageHero
        trail={[["About", "/about"]]}
        title={<>Study abroad, <span className="accent-line">guided by one team.</span></>}
        lead="A Dhaka consultancy that matches students with the right universities, then handles admission, bank, documents and visa until you fly."
      >
        <div className="page-hero__actions">
          <ButtonLink consult href="/#match">Book a free consultation</ButtonLink>
          <ButtonLink href="/services" variant="quiet">Our services</ButtonLink>
        </div>
      </PageHero>

      <About />

      <section aria-labelledby="values-title" className="section values">
        <div className="container grid12">
          <h2 id="values-title" className="values__title">What we stand for.</h2>
          <ul className="values__grid">
            {values.map((v) => (
              <li key={v.title} className="tile">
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
