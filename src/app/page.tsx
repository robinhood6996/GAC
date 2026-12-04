import { About } from "@/components/About";
import { Benefits } from "@/components/Benefits";
import { BlogSection } from "@/components/Blog";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { SiteHeader } from "@/components/SiteHeader";
import { Hero } from "@/components/Hero";
import { Match } from "@/components/Match";
import { Process } from "@/components/ProcessSection";
import { Services } from "@/components/Services";
import { Stories } from "@/components/Stories";
import { getContent, getTokens, loadSchemaContext } from "@/lib/data";
import { fill } from "@/lib/site-content";
import { homeGraph, toJsonLd } from "@/lib/schema";

export default async function Home() {
  const [ctx, sec, tokens] = await Promise.all([loadSchemaContext(), getContent("homeSections"), getTokens()]);
  const servicesHead = {
    eyebrow: sec.servicesEyebrow,
    title: sec.servicesTitle,
    accent: sec.servicesAccent,
    lead: sec.servicesLead,
    trust: sec.trust.map((t) => ({ ...t, label: fill(t.label, tokens) })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(homeGraph(ctx)) }} />
      <div id="top" />
      <SiteHeader />
      <main id="main">
        <Hero />
        <About />
        <Process />
        <Services services={ctx.services} head={servicesHead} />
        <Stories />
        <Benefits />
        <Match />
        <BlogSection />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
