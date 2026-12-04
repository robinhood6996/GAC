import { absoluteUrl, hasValue, site } from "./site";
import { servicePath } from "./content";
import type { Post } from "./blog";
import { countryPath } from "./destinations";
import type { DestinationEntry } from "./data";
import type { ContentOf } from "./site-content";
import type { Country, FaqItem, ServiceItem, SiteSettings } from "./types";

/** The live data structured data is built from (see loadSchemaContext in data.ts). */
export type SchemaCtx = { settings: SiteSettings; services: ServiceItem[]; faqs: FaqItem[]; countries: Country[]; seo: ContentOf<"seo">; index: DestinationEntry[] };

type Json = Record<string, unknown>;

const compact = (o: Json): Json =>
  Object.fromEntries(
    Object.entries(o).filter(([, v]) => (Array.isArray(v) ? v.length > 0 : hasValue(v))),
  );

const ORG_ID = absoluteUrl("/#organization");
const SITE_ID = absoluteUrl("/#website");

export function organizationSchema({ settings, services, seo, index }: SchemaCtx): Json {
  const lat = Number(settings.latitude), lng = Number(settings.longitude);
  const hasGeo = Boolean(settings.latitude && settings.longitude) && Number.isFinite(lat) && Number.isFinite(lng);
  return compact({
    "@type": ["EducationalOrganization", "ProfessionalService"],
    "@id": ORG_ID,
    name: site.name,
    alternateName: site.shortName,
    legalName: site.legalName,
    url: site.url,
    logo: absoluteUrl("/gac-logo.jpg"),
    image: absoluteUrl("/opengraph-image"),
    description: seo.description,
    slogan: seo.ogTitle,
    telephone: settings.phone,
    email: settings.email,
    foundingDate: site.foundingYear,
    priceRange: "Free consultation",
    openingHours: settings.openingHours,
    address: compact({
      "@type": "PostalAddress",
      streetAddress: settings.streetAddress,
      addressLocality: settings.city,
      addressRegion: settings.region,
      postalCode: settings.postalCode,
      addressCountry: settings.countryCode || settings.country,
    }),
    geo: hasGeo ? { "@type": "GeoCoordinates", latitude: lat, longitude: lng } : undefined,
    areaServed: { "@type": "Country", name: "Bangladesh" },
    knowsAbout: [...seo.knowsAbout, ...index.map((d) => `Study in ${d.name}`)],
    sameAs: settings.sameAs,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Study abroad services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          "@id": absoluteUrl(`${servicePath(s.id)}#service`),
          url: absoluteUrl(servicePath(s.id)),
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

export function webPageSchema(seo: ContentOf<"seo">): Json {
  return {
    "@type": "WebPage",
    "@id": absoluteUrl("/#webpage"),
    url: site.url,
    name: seo.title,
    description: seo.description,
    inLanguage: site.language,
    isPartOf: { "@id": SITE_ID },
    about: { "@id": ORG_ID },
    primaryImageOfPage: absoluteUrl("/opengraph-image"),
    speakable: { "@type": "SpeakableSpecification", cssSelector: ["#hero-title", "#hero-summary", "#faq"] },
  };
}

export function faqSchema(faqs: FaqItem[]): Json {
  return {
    "@type": "FAQPage",
    "@id": absoluteUrl("/#faq"),
    // Placeholder and dummy answers are kept out of structured data.
    mainEntity: faqs.filter((f) => !f.a.includes("[") && !f.demo).map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function homeGraph(ctx: SchemaCtx): Json {
  return {
    "@context": "https://schema.org",
    "@graph": [organizationSchema(ctx), websiteSchema(), webPageSchema(ctx.seo), faqSchema(ctx.faqs)],
  };
}

/** BreadcrumbList for inner pages. `trail` is [name, path] pairs after Home. */
export function breadcrumbSchema(trail: [string, string][]): Json {
  const items: [string, string][] = [["Home", "/"], ...trail];
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: absoluteUrl(path) })),
  };
}

const pageSchema = (type: string, path: string, name: string, description: string): Json => ({
  "@type": type,
  "@id": absoluteUrl(`${path}#webpage`),
  url: absoluteUrl(path),
  name,
  description,
  inLanguage: site.language,
  isPartOf: { "@id": SITE_ID },
  about: { "@id": ORG_ID },
});

export function aboutGraph(description: string, ctx: SchemaCtx): Json {
  return {
    "@context": "https://schema.org",
    "@graph": [organizationSchema(ctx), websiteSchema(), pageSchema("AboutPage", "/about", `About ${site.shortName}`, description), breadcrumbSchema([["About", "/about"]])],
  };
}

export function servicesGraph(description: string, ctx: SchemaCtx): Json {
  const { services } = ctx;
  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationSchema(ctx),
      websiteSchema(),
      { ...pageSchema("CollectionPage", "/services", "Study abroad services", description), mainEntity: { "@type": "ItemList", itemListElement: services.map((s, i) => ({ "@type": "ListItem", position: i + 1, url: absoluteUrl(servicePath(s.id)), name: s.title })) } },
      breadcrumbSchema([["Services", "/services"]]),
    ],
  };
}

export function serviceGraph(s: ServiceItem): Json {
  const d = s.detail;
  const path = servicePath(s.id);
  return {
    "@context": "https://schema.org",
    "@graph": [
      websiteSchema(),
      pageSchema("WebPage", path, s.title, s.summary),
      {
        "@type": "Service",
        "@id": absoluteUrl(`${path}#service`),
        name: s.title,
        serviceType: s.title,
        description: d.intro,
        url: absoluteUrl(path),
        provider: { "@type": "EducationalOrganization", "@id": ORG_ID, name: site.name, url: site.url },
        areaServed: { "@type": "Country", name: "Bangladesh" },
        audience: { "@type": "Audience", audienceType: "Students in Bangladesh planning to study abroad" },
      },
      { "@type": "FAQPage", "@id": absoluteUrl(`${path}#faq`), mainEntity: d.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
      breadcrumbSchema([["Services", "/services"], [s.title, path]]),
    ],
  };
}

export function blogGraph(description: string, list: Post[]): Json {
  return {
    "@context": "https://schema.org",
    "@graph": [
      websiteSchema(),
      {
        "@type": "Blog",
        "@id": absoluteUrl("/blog#blog"),
        url: absoluteUrl("/blog"),
        name: `${site.shortName} study abroad guides`,
        description,
        inLanguage: site.language,
        publisher: { "@id": ORG_ID },
        blogPost: list.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: absoluteUrl(`/blog/${p.slug}`), datePublished: p.date })),
      },
      breadcrumbSchema([["Blog", "/blog"]]),
    ],
  };
}

export function postGraph(p: Post, wordCount: number): Json {
  const path = `/blog/${p.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      websiteSchema(),
      {
        "@type": "BlogPosting",
        "@id": absoluteUrl(`${path}#article`),
        mainEntityOfPage: absoluteUrl(path),
        headline: p.title,
        description: p.excerpt,
        datePublished: p.date,
        dateModified: p.date,
        articleSection: p.category,
        wordCount,
        inLanguage: site.language,
        image: absoluteUrl(p.image.src),
        author: { "@type": "Organization", name: p.author, url: site.url },
        publisher: { "@type": "Organization", "@id": ORG_ID, name: site.name, logo: { "@type": "ImageObject", url: absoluteUrl("/gac-logo.jpg") } },
        isPartOf: { "@id": absoluteUrl("/blog#blog") },
      },
      breadcrumbSchema([["Blog", "/blog"], [p.title, path]]),
    ],
  };
}

export function destinationsGraph(description: string, ctx: SchemaCtx): Json {
  const { countries } = ctx;
  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationSchema(ctx),
      websiteSchema(),
      {
        ...pageSchema("CollectionPage", "/destinations", "Study abroad destinations", description),
        mainEntity: { "@type": "ItemList", itemListElement: countries.map((c, i) => ({ "@type": "ListItem", position: i + 1, url: absoluteUrl(countryPath(c.slug)), name: `Study in ${c.name}` })) },
      },
      breadcrumbSchema([["Destinations", "/destinations"]]),
    ],
  };
}

export function countryGraph(c: Country): Json {
  const path = countryPath(c.slug);
  return {
    "@context": "https://schema.org",
    "@graph": [
      websiteSchema(),
      {
        ...pageSchema("WebPage", path, `Study in ${c.name} from Bangladesh`, c.intro),
        primaryImageOfPage: absoluteUrl(c.image.src),
        about: [{ "@type": "Country", name: c.name }, { "@id": ORG_ID }],
        mentions: c.universities.map((u) => ({ "@type": "CollegeOrUniversity", name: u })),
      },
      { "@type": "FAQPage", "@id": absoluteUrl(`${path}#faq`), mainEntity: c.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
      breadcrumbSchema([["Destinations", "/destinations"], [`Study in ${c.name}`, path]]),
    ],
  };
}

/** Safe serializer per Next.js JSON-LD guidance (escapes `<` to prevent XSS). */
export const toJsonLd = (data: Json) => JSON.stringify(data).replace(/</g, "\\u003c");
