import Link from "next/link";
import { Footer } from "@/components/Footer";
import { SiteHeader } from "@/components/SiteHeader";
import { ButtonLink } from "@/components/ui";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="page-hero not-found">
        <div className="container page-hero__text">
          <h1 id="page-title">This page has moved or never existed.</h1>
          <p className="lead">Try one of these instead.</p>
          <div className="page-hero__actions">
            <ButtonLink href="/">Go to the home page</ButtonLink>
            <ButtonLink href="/services" variant="quiet">Our services</ButtonLink>
          </div>
          <p><Link href="/blog" className="textlink">Read our study abroad guides</Link></p>
        </div>
      </main>
      <Footer />
    </>
  );
}
