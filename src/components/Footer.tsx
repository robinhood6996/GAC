import Image from "next/image";
import Link from "next/link";
import { servicePath } from "@/lib/content";
import { site } from "@/lib/site";
import { buildDate } from "@/lib/build-time";
import { getContact, getCountries, getPhotoCredits, getServices } from "@/lib/data";
import { countryPath } from "@/lib/destinations";
import { Icon } from "./Icon";
import { ButtonLink } from "./ui";

/* Footer: a mast. The booking again, then the wordmark over the real links, address and hours. */
export async function Footer() {
  const year = (await buildDate()).slice(0, 4);
  const [contact, services, countries, credits] = await Promise.all([getContact(), getServices(), getCountries(), getPhotoCredits()]);
  const wa = `https://wa.me/${contact.whatsapp}`;
  return (
    <footer id="contact" className="mast band band--night">
      <div className="container">
        <section aria-labelledby="cta-title" className="grid12 mast__close">
          <h2 id="cta-title">Eighteen countries, one free consultation.</h2>
          <div>
            <p className="lead">Book a free one-to-one session with a GAC counsellor in Dhaka or online.</p>
            <div className="mast__actions">
              <ButtonLink consult href="/#match">Book a consultation</ButtonLink>
              <a href={wa} className="btn btn--quiet mast__wa">
                <Icon name="chat" size={20} /> Chat on WhatsApp
              </a>
            </div>
          </div>
        </section>

        <div className="grid12 mast__links">
          <div className="mast__brand">
            <span className="slab__logo" style={{ alignSelf: "flex-start" }}>
              <Image src="/gac-logo.jpg" alt={`${site.shortName} logo`} width={64} height={64} style={{ width: 64, height: 64 }} />
            </span>
            <span className="mast__word">{site.shortName}</span>
            <p>{site.name} matches students in Bangladesh with the right universities worldwide and guides them through admission and visa.</p>
          </div>
          <nav aria-label="Services" className="mast__col mast__col--wide">
            <h2>Services</h2>
            {services.map((s) => <Link key={s.id} href={servicePath(s.id)}>{s.title}</Link>)}
          </nav>
          <nav aria-label="Destinations" className="mast__col">
            <h2>Destinations</h2>
            {countries?.slice(0,5).map((c) => <Link key={c.slug} href={countryPath(c.slug)}>Study in {c.name}</Link>)}
            <Link href="/destinations">All destinations</Link>
          </nav>
          <nav aria-label="Company" className="mast__col">
            <h2>Company</h2>
            <Link href="/about">About us</Link>
            <Link href="/services">Services</Link>
            <Link href="/destinations">Destinations</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/#process">Our process</Link>
            <Link href="/#faq">FAQ</Link>
          </nav>
          <address className="mast__col mast__col--wide">
            <h2>Get in touch</h2>
            <span><Icon name="pin" size={16} />
              {[contact.streetAddress, site.address.addressLocality, "Bangladesh"].join(", ")}
            </span>
            <a href={`tel:${contact.phone.replace(/[\s-]/g, "")}`}><Icon name="phone" size={16} />{contact.phone}</a>
            <a href={`mailto:${contact.email}`}><Icon name="mail" size={16} />{contact.email}</a>
            <span><Icon name="clock" size={16} />{site.openingHoursLabel}</span>
          </address>
        </div>

        <div className="mast__legal">
          <span>&copy; {year} {site.shortName}, {site.name}</span>
          <span data-credits className="mast__credits">
            Photographs, Wikimedia Commons:{" "}
            <a href="https://commons.wikimedia.org/wiki/File:CM_Deep_Ellum_12122018-28_(1).jpg">Thecommondesk</a> (CC BY-SA 4.0)
            {credits.map((c) => (
              <span key={c.url}>, <a href={c.url}>{c.author}</a> ({c.license})</span>
            ))}
          </span>
          <span className="mast__policies"><a href="#top">Privacy policy</a> <a href="#top">Terms</a></span>
        </div>
      </div>
    </footer>
  );
}
