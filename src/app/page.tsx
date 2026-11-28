import { About } from "@/components/About";
import { Benefits } from "@/components/Benefits";
import { Destinations } from "@/components/Destinations";
import { Faq } from "@/components/Faq";
import { CtaBand, Footer } from "@/components/Footer";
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
        <Destinations />
        <About />
        <Services />
        <Process />
        <Benefits />
        <Stories />
        <Match />
        <Faq />
        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
