import { getContact, getCountries, getServices } from "@/lib/data";
import { countryPath } from "@/lib/destinations";
import { servicePath } from "@/lib/content";
import { Header } from "./Header";

/* Loads the nav's live data (services, destinations, contact) and hands it to the client header. */
export async function SiteHeader() {
  const [services, countries, contact] = await Promise.all([getServices(), getCountries(), getContact()]);
  return (
    <Header
      services={services.map((s) => ({ href: servicePath(s.id), title: s.title, note: s.points.join(", "), icon: s.icon }))}
      destinations={countries.map((c) => ({ href: countryPath(c.slug), title: `Study in ${c.name}`, note: c.tagline, flag: c.code }))}
      contact={{ phone: contact.phone, email: contact.email, streetAddress: contact.streetAddress }}
    />
  );
}
