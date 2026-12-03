import Link from "next/link";
import { Footer } from "@/components/Footer";
import { SiteHeader } from "@/components/SiteHeader";
import { ButtonLink } from "@/components/ui";
import { getContent } from "@/lib/data";

export default async function NotFound() {
  const pages = await getContent("pages");
  return (
    <>
      <SiteHeader />
      <main id="main" className="page-hero not-found">
        <div className="container page-hero__text">
          <h1 id="page-title">{pages.notFoundTitle}</h1>
          <p className="lead">{pages.notFoundLead}</p>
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
