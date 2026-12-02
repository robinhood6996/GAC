import { About } from "@/components/About";
import { Benefits } from "@/components/Benefits";
import { BlogSection } from "@/components/Blog";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { SiteHeader } from "@/components/SiteHeader";
import { Hero } from "@/components/Hero";
import { Match } from "@/components/Match";
import { Process } from "@/components/Process";
import { Services } from "@/components/Services";
import { Stories } from "@/components/Stories";
import { loadSchemaContext } from "@/lib/data";
import { homeGraph, toJsonLd } from "@/lib/schema";

export default async function Home() {
  const ctx = await loadSchemaContext();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(homeGraph(ctx)) }} />
      <div id="top" />
      <SiteHeader />
      <main id="main">
        <Hero />
        <About />
        <Process />
        <Services services={ctx.services} />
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
