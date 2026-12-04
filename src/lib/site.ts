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
    "GAC is a study abroad consultancy in Bangladesh. We match students with the right universities in the UK, USA, Canada, Australia, Germany and Europe, then handle admission, student visa, financial document review, documents support and visa fee payment.",
  phone: "", // e.g. "+8801XXXXXXXXX"
  whatsapp: "", // digits only, e.g. "8801XXXXXXXXX"
  email: "", // e.g. "info@gac.com.bd"
  address: {
    streetAddress: "", // e.g. "House 00, Road 00, Gulshan 1"
    addressLocality: "Dhaka",
    addressRegion: "Dhaka Division",
    postalCode: "",
    addressCountry: "BD",
    countryName: "Bangladesh",
  },
  geo: { latitude: 0, longitude: 0 }, // set to the office coordinates
  openingHours: "Sa-Th 10:00-19:00",
  openingHoursLabel: "Saturday to Thursday, 10am to 7pm",
  foundingYear: "",
  sameAs: [] as string[], // Facebook, LinkedIn, Instagram, YouTube, Google Business Profile URLs
  nextIntake: "September 2027", // DUMMY: set your real next intake
} as const;

/**
 * DUMMY display values (placeholders for the design only).
 * The page shows these while the real fields in `site` are empty. They are never
 * written to JSON-LD, metadata or llms.txt, so search and AI engines only ever see real facts.
 * Delete this block once `site` is filled in.
 */
export const demo = {
  phone: "+880 1700-000000",
  whatsapp: "8801700000000",
  email: "info@example.com",
  streetAddress: "House 12, Road 5, Dhanmondi",
} as const;

/** What the page displays: the real value when set, otherwise the dummy one. */
export const contact = {
  phone: site.phone || demo.phone,
  whatsapp: site.whatsapp || demo.whatsapp,
  email: site.email || demo.email,
  streetAddress: site.address.streetAddress || demo.streetAddress,
};

/** Joins the address parts that are filled in, e.g. "House 12, Road 5, Dhaka 1209, Bangladesh". */
export const formatAddress = (a: { streetAddress?: string; city?: string; postalCode?: string; country?: string }) =>
  [a.streetAddress, [a.city, a.postalCode].filter((v) => v?.trim()).join(" "), a.country]
    .map((v) => v?.trim())
    .filter(Boolean)
    .join(", ");

export const hasValue = (v: unknown) =>
  typeof v === "string" ? v.trim().length > 0 : v !== null && v !== undefined;

export const absoluteUrl = (path = "/") => `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
