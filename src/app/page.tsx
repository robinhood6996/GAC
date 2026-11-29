import { About } from "@/components/About";
import { Benefits } from "@/components/Benefits";
import { BlogSection } from "@/components/Blog";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Match } from "@/components/Match";
import { Process } from "@/components/Process";
import { Services } from "@/components/Services";
import { Stories } from "@/components/Stories";
import { homeGraph, toJsonLd } from "@/lib/schema";

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(homeGraph()) }} />
      <div id="top" />
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Process />
        <Services />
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
