import { absoluteUrl, hasValue, site } from "./site";
import { destinations, faqs, services } from "./content";

type Json = Record<string, unknown>;

const compact = (o: Json): Json =>
  Object.fromEntries(
    Object.entries(o).filter(([, v]) => (Array.isArray(v) ? v.length > 0 : hasValue(v))),
  );

const ORG_ID = absoluteUrl("/#organization");
const SITE_ID = absoluteUrl("/#website");

export function organizationSchema(): Json {
  const hasGeo = site.geo.latitude !== 0 || site.geo.longitude !== 0;
  return compact({
    "@type": ["EducationalOrganization", "ProfessionalService"],
    "@id": ORG_ID,
    name: site.name,
    alternateName: site.shortName,
    legalName: site.legalName,
    url: site.url,
    logo: absoluteUrl("/gac-logo.jpg"),
    image: absoluteUrl("/opengraph-image"),
    description: site.description,
    slogan: site.tagline,
    telephone: site.phone,
    email: site.email,
    foundingDate: site.foundingYear,
    priceRange: "Free consultation",
    openingHours: site.openingHours,
    address: compact({ "@type": "PostalAddress", ...site.address }),
    geo: hasGeo ? { "@type": "GeoCoordinates", ...site.geo } : undefined,
    areaServed: { "@type": "Country", name: "Bangladesh" },
    knowsAbout: [
      "Study abroad from Bangladesh",
      "University admission",
      "Student visa processing",
      "Bank solvency and fixed deposit for student visa",
      "IELTS requirements",
      ...destinations.map((d) => `Study in ${d.name}`),
    ],
    sameAs: [...site.sameAs],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Study abroad services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          "@id": absoluteUrl(`/#${s.id}`),
          name: s.title,
          description: s.summary,
          provider: { "@id": ORG_ID },
          areaServed: { "@type": "Country", name: "Bangladesh" },
        },
      })),
    },
  });
}

export function websiteSchema(): Json {
  return {
    "@type": "WebSite",
    "@id": SITE_ID,
    url: site.url,
    name: site.name,
    alternateName: site.shortName,
    inLanguage: site.language,
    publisher: { "@id": ORG_ID },
  };
}

export function webPageSchema(): Json {
  return {
    "@type": "WebPage",
    "@id": absoluteUrl("/#webpage"),
    url: site.url,
    name: "Study Abroad Consultancy in Bangladesh | GAC",
    description: site.description,
    inLanguage: site.language,
    isPartOf: { "@id": SITE_ID },
    about: { "@id": ORG_ID },
    primaryImageOfPage: absoluteUrl("/opengraph-image"),
    speakable: { "@type": "SpeakableSpecification", cssSelector: ["#hero-title", "#hero-summary", "#faq"] },
  };
}

export function faqSchema(): Json {
  return {
    "@type": "FAQPage",
    "@id": absoluteUrl("/#faq"),
    // Answers that still contain "[placeholder]" text are kept out of structured data.
    mainEntity: faqs.filter((f) => !f.a.includes("[")).map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function homeGraph(): Json {
  return {
    "@context": "https://schema.org",
    "@graph": [organizationSchema(), websiteSchema(), webPageSchema(), faqSchema()],
  };
}

/** Safe serializer per Next.js JSON-LD guidance (escapes `<` to prevent XSS). */
export const toJsonLd = (data: Json) => JSON.stringify(data).replace(/</g, "\\u003c");
