import Image from "next/image";
import Link from "next/link";
import { servicePath } from "@/lib/content";
import { site } from "@/lib/site";
import { buildDate } from "@/lib/build-time";
import { getContact, getContent, getCountries, getPhotoCredits, getServices, getTokens } from "@/lib/data";
import { fill } from "@/lib/site-content";
import { countryPath } from "@/lib/destinations";
import { Icon } from "./Icon";
import { ButtonLink } from "./ui";

/* Footer: a mast. The booking again, then the wordmark over the real links, address and hours. */
export async function Footer() {
  const year = (await buildDate()).slice(0, 4);
  const [contact, services, countries, credits, nav, tokens] = await Promise.all([getContact(), getServices(), getCountries(), getPhotoCredits(), getContent("navigation"), getTokens()]);
  const wa = `https://wa.me/${contact.whatsapp}`;
  return (
    <footer id="contact" className="mast band band--night">
      <div className="container">
        <section aria-labelledby="cta-title" className="grid12 mast__close">
          <h2 id="cta-title">{fill(nav.footerCtaTitle, tokens)}</h2>
          <div>
            <p className="lead">{fill(nav.footerCtaLead, tokens)}</p>
            <div className="mast__actions">
              <ButtonLink consult href="/#match">{nav.footerCtaButton}</ButtonLink>
              <a href={wa} className="btn btn--quiet mast__wa">
                <Icon name="chat" size={20} /> {nav.footerWhatsapp}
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
            <p>{nav.footerBlurb}</p>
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
            {nav.footerLinks.filter((l) => l.label && l.href).map((l) => <Link key={`${l.href}-${l.label}`} href={l.href}>{l.label}</Link>)}
          </nav>
          <address className="mast__col mast__col--wide">
            <h2>Get in touch</h2>
            <span><Icon name="pin" size={16} />
              {[contact.streetAddress, site.address.addressLocality, "Bangladesh"].join(", ")}
            </span>
            <a href={`tel:${contact.phone.replace(/[\s-]/g, "")}`}><Icon name="phone" size={16} />{contact.phone}</a>
            <a href={`mailto:${contact.email}`}><Icon name="mail" size={16} />{contact.email}</a>
            <span><Icon name="clock" size={16} />{contact.openingHoursLabel}</span>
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
          {(nav.privacyUrl || nav.termsUrl) && (
            <span className="mast__policies">
              {nav.privacyUrl && <a href={nav.privacyUrl}>Privacy policy</a>} {nav.termsUrl && <a href={nav.termsUrl}>Terms</a>}
            </span>
          )}
        </div>
      </div>
    </footer>
  );
}
