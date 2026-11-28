/**
 * Single source of truth for business facts.
 * These values feed metadata, JSON-LD, llms.txt and the UI, so search engines,
 * AI answer engines and visitors all see the same NAP (name, address, phone).
 *
 * TODO before launch: replace every empty string below with real details.
 * Empty values are skipped in structured data so nothing fake gets published.
 */
export const site = {
  name: "Global Admissions Consultancy",
  shortName: "GAC",
  legalName: "Global Admissions Consultancy",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  locale: "en_BD",
  language: "en-BD",
  tagline: "Your perfect university, matched to you.",
  description:
    "GAC is a study abroad consultancy in Bangladesh. We match students with the right universities in the UK, USA, Canada, Australia, Germany and Europe, then handle admission, student visa, bank solvency, documents and visa fee payment.",
  phone: "", // e.g. "+8801XXXXXXXXX"
  whatsapp: "", // digits only, e.g. "8801XXXXXXXXX"
  email: "", // e.g. "info@gac.com.bd"
  address: {
    streetAddress: "", // e.g. "House 00, Road 00, Gulshan 1"
    addressLocality: "Dhaka",
    addressRegion: "Dhaka Division",
    postalCode: "",
    addressCountry: "BD",
  },
  geo: { latitude: 0, longitude: 0 }, // set to the office coordinates
  openingHours: "Sa-Th 10:00-19:00",
  openingHoursLabel: "Saturday to Thursday, 10am to 7pm",
  foundingYear: "",
  sameAs: [] as string[], // Facebook, LinkedIn, Instagram, YouTube, Google Business Profile URLs
  nextIntake: "the next intake",
} as const;

export const hasValue = (v: unknown) =>
  typeof v === "string" ? v.trim().length > 0 : v !== null && v !== undefined;

export const absoluteUrl = (path = "/") => `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
