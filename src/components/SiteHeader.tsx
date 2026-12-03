import { getContact, getContent, getCountries, getServices } from "@/lib/data";
import { countryPath } from "@/lib/destinations";
import { servicePath } from "@/lib/content";
import { Header } from "./Header";

const toMenu = (v: string): "services" | "destinations" | undefined => { const m = v.trim().toLowerCase(); return m === "services" || m === "destinations" ? m : undefined; };

/* Loads the nav's live data (services, destinations, contact) and hands it to the client header. */
export async function SiteHeader() {
  const [services, countries, contact, nav] = await Promise.all([getServices(), getCountries(), getContact(), getContent("navigation")]);
  const navLinks = nav.links
    .filter((l) => l.label.trim() && l.href.trim())
    .map((l) => ({ label: l.label.trim(), href: l.href.trim(), menu: toMenu(l.menu) }));
  return (
    <Header
      services={services.map((s) => ({ href: servicePath(s.id), title: s.title, note: s.points.join(", "), icon: s.icon }))}
      destinations={countries.map((c) => ({ href: countryPath(c.slug), title: `Study in ${c.name}`, note: c.tagline, flag: c.code }))}
      contact={{ phone: contact.phone, email: contact.email, streetAddress: contact.streetAddress }}
      navLinks={navLinks}
      ctaLabel={nav.headerCta}
    />
  );
}
