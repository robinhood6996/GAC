import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { posts as defaultPosts } from "./blog";
import { faqs as defaultFaqs, services as defaultServiceCards, stats as defaultStats } from "./content";
import { db, hasDb } from "./db";
import { countries as defaultCountries, countryPath, visaDocuments as defaultVisaGroups, visaDocumentsIntro } from "./destinations";
import { serviceDetails } from "./service-details";
import { contentKey, sections, type ContentOf, type SectionId } from "./site-content";
import { demo, formatAddress, site } from "./site";
import type { Country, FaqItem, Post, ServiceItem, SiteSettings, Stat, VisaDocuments } from "./types";

/*
 * Public content loaders. Each is cached and tagged; admin saves call updateTag(<tag>)
 * so edits appear on the next request. With no DATABASE_URL (or if the database is
 * unreachable) they return the built-in content, so the site always renders.
 */
export const TAGS = { settings: "settings", stats: "stats", faqs: "faqs", services: "services", countries: "countries", posts: "posts", visaDocs: "visa-docs" } as const;

/* ---------- Built-in defaults (also what the seed script writes) ---------- */
export const defaults = {
  settings: (): SiteSettings => ({
    phone: site.phone,
    whatsapp: site.whatsapp,
    email: site.email,
    streetAddress: site.address.streetAddress,
    city: site.address.addressLocality,
    region: site.address.addressRegion,
    postalCode: site.address.postalCode,
    country: site.address.countryName,
    countryCode: site.address.addressCountry,
    latitude: site.geo.latitude ? String(site.geo.latitude) : "",
    longitude: site.geo.longitude ? String(site.geo.longitude) : "",
    openingHoursLabel: site.openingHoursLabel,
    openingHours: site.openingHours,
    nextIntake: site.nextIntake,
    sameAs: [...site.sameAs],
    notifyEmails: [],
  }),
  stats: (): Stat[] => defaultStats.map((s) => ({ ...s })),
  faqs: (): FaqItem[] => defaultFaqs.map((f) => ({ ...f })),
  services: (): ServiceItem[] => defaultServiceCards.map((s) => ({ ...s, detail: serviceDetails[s.id] })),
  countries: (): Country[] => defaultCountries,
  visaDocs: (): VisaDocuments => ({ intro: visaDocumentsIntro, groups: defaultVisaGroups.map((g) => ({ ...g, items: [...g.items] })) }),
  posts: (): Post[] => [...defaultPosts].sort((a, b) => b.date.localeCompare(a.date)),
};

async function safe<T>(read: () => Promise<T>, fallback: () => T): Promise<T> {
  if (!hasDb) return fallback();
  try {
    return await read();
  } catch (e) {
    console.error("[data] falling back to built-in content:", e instanceof Error ? e.message : e);
    return fallback();
  }
}

/* ---------- Settings ---------- */
export async function getSettings(): Promise<SiteSettings> {
  "use cache";
  cacheTag(TAGS.settings);
  cacheLife("days");
  return safe(async () => {
    const row = await db.setting.findUnique({ where: { key: "site" } });
    return { ...defaults.settings(), ...((row?.value as Partial<SiteSettings>) ?? {}) };
  }, defaults.settings);
}

/** What the page shows: the real value, or the DUMMY display value until one is set. */
export async function getContact() {
  const s = await getSettings();
  const streetAddress = s.streetAddress || demo.streetAddress;
  return {
    phone: s.phone || demo.phone,
    whatsapp: s.whatsapp || demo.whatsapp,
    email: s.email || demo.email,
    streetAddress,
    city: s.city,
    country: s.country,
    /** Street and city, for the slim header row. */
    shortAddress: formatAddress({ streetAddress, city: s.city }),
    /** The full postal address, for the footer. */
    fullAddress: formatAddress({ streetAddress, city: s.city, postalCode: s.postalCode, country: s.country }),
    openingHoursLabel: s.openingHoursLabel,
    nextIntake: s.nextIntake,
  };
}

export async function getStats(): Promise<Stat[]> {
  "use cache";
  cacheTag(TAGS.stats);
  cacheLife("days");
  return safe(async () => {
    const row = await db.setting.findUnique({ where: { key: "stats" } });
    return (row?.value as Stat[] | undefined) ?? defaults.stats();
  }, defaults.stats);
}

/* ---------- FAQs ---------- */
export async function getFaqs(): Promise<FaqItem[]> {
  "use cache";
  cacheTag(TAGS.faqs);
  cacheLife("days");
  return safe(async () => {
    const rows = await db.faq.findMany({ where: { published: true }, orderBy: [{ order: "asc" }, { updatedAt: "asc" }] });
    return rows.map((r) => ({ q: r.question, a: r.answer }));
  }, defaults.faqs);
}

/* ---------- Services ---------- */
export async function getServices(): Promise<ServiceItem[]> {
  "use cache";
  cacheTag(TAGS.services);
  cacheLife("days");
  return safe(async () => {
    const rows = await db.service.findMany({ where: { published: true }, orderBy: { order: "asc" } });
    return rows.map((r) => ({ ...(r.data as Omit<ServiceItem, "id">), id: r.slug }));
  }, defaults.services);
}

export async function getService(slug: string) {
  return (await getServices()).find((s) => s.id === slug);
}

/* ---------- Destinations ---------- */
export async function getCountries(): Promise<Country[]> {
  "use cache";
  cacheTag(TAGS.countries);
  cacheLife("days");
  return safe(async () => {
    const rows = await db.country.findMany({ where: { published: true }, orderBy: { order: "asc" } });
    return rows.map((r) => ({ ...(r.data as Country), slug: r.slug }));
  }, defaults.countries);
}

export async function getCountry(slug: string) {
  return (await getCountries()).find((c) => c.slug === slug);
}

/** The visa documents checklist shown on every country page (Setting "visaDocuments"). */
export async function getVisaDocuments(): Promise<VisaDocuments> {
  "use cache";
  cacheTag(TAGS.visaDocs);
  cacheLife("days");
  return safe(async () => {
    const row = await db.setting.findUnique({ where: { key: "visaDocuments" } });
    const v = row?.value as Partial<VisaDocuments> | undefined;
    if (!v?.groups?.length) return defaults.visaDocs();
    return { intro: v.intro ?? "", groups: v.groups };
  }, defaults.visaDocs);
}

/* ---------- Blog ---------- */
type PostRow = { slug: string; title: string; excerpt: string; category: string; icon: string; author: string; readMins: number; image: unknown; body: unknown; publishedAt: Date | null; createdAt: Date };

export const rowToPost = (r: PostRow): Post => ({
  slug: r.slug,
  title: r.title,
  excerpt: r.excerpt,
  category: r.category as Post["category"],
  icon: r.icon as Post["icon"],
  author: r.author,
  readMins: r.readMins,
  image: r.image as Post["image"],
  body: r.body as Post["body"],
  date: (r.publishedAt ?? r.createdAt).toISOString().slice(0, 10),
});

/** Published posts, newest first. */
export async function getPosts(): Promise<Post[]> {
  "use cache";
  cacheTag(TAGS.posts);
  cacheLife("days");
  return safe(async () => {
    const rows = await db.post.findMany({ where: { status: "PUBLISHED" }, orderBy: { publishedAt: "desc" } });
    return rows.map(rowToPost);
  }, defaults.posts);
}

export async function getPost(slug: string) {
  return (await getPosts()).find((p) => p.slug === slug);
}

/* ---------- Editable site copy (see site-content.ts) ---------- */
const contentDefaults = <K extends SectionId>(id: K): ContentOf<K> => structuredClone(sections[id].defaults) as ContentOf<K>;

export async function getContent<K extends SectionId>(id: K): Promise<ContentOf<K>> {
  "use cache";
  cacheTag(contentKey(id));
  cacheLife("days");
  return safe(async () => {
    const row = await db.setting.findUnique({ where: { key: contentKey(id) } });
    return { ...contentDefaults(id), ...((row?.value as Partial<ContentOf<K>>) ?? {}) };
  }, () => contentDefaults(id));
}

export type DestinationEntry = { code: string; name: string; formName: string; href?: string };

/** Every destination shown on the site: country pages first, then "also available" countries. */
export async function getDestinationIndex(): Promise<DestinationEntry[]> {
  const [countries, hub] = await Promise.all([getCountries(), getContent("destinationsHub")]);
  const pages = countries.map((c) => ({ code: c.code, name: c.name, formName: c.formName || c.name, href: countryPath(c.slug) }));
  const taken = new Set(pages.flatMap((p) => [p.code.toUpperCase(), p.name.toLowerCase()]));
  const more = hub.more
    .filter((m) => m.name.trim() && !taken.has(m.code.toUpperCase()) && !taken.has(m.name.trim().toLowerCase()))
    .map((m) => ({ code: m.code.toUpperCase(), name: m.name.trim(), formName: m.name.trim() }));
  return [...pages, ...more];
}

/** Values for the {count} and {intake} tokens in editable copy. */
export async function getTokens() {
  const [index, settings] = await Promise.all([getDestinationIndex(), getSettings()]);
  return { count: index.length, intake: settings.nextIntake };
}

export type FormOptions = { levels: string[]; defaultLevel: string; destinations: { name: string; flag: string }[]; defaultDestinations: string[] };

/** Lead form choices: study levels, then destination pages, "also available" countries and extra options. */
export async function getFormOptions(): Promise<FormOptions> {
  const [form, index] = await Promise.all([getContent("leadForm"), getDestinationIndex()]);
  const seen = new Set<string>();
  const destinations = [
    ...index.map((d) => ({ name: d.formName, flag: d.code.toLowerCase() })),
    ...form.extraOptions.filter((o) => o.name.trim()).map((o) => ({ name: o.name.trim(), flag: o.code.trim().toLowerCase() })),
  ].filter((d) => (seen.has(d.name) ? false : (seen.add(d.name), true)));
  return {
    levels: form.levels,
    defaultLevel: form.levels.includes(form.defaultLevel) ? form.defaultLevel : (form.levels[0] ?? ""),
    destinations,
    defaultDestinations: form.defaultDestinations.filter((d) => seen.has(d)),
  };
}

/** Everything the JSON-LD builders in schema.ts need. */
export async function loadSchemaContext() {
  const [settings, services, faqs, countries, seo, index] = await Promise.all([
    getSettings(), getServices(), getFaqs(), getCountries(), getContent("seo"), getDestinationIndex(),
  ]);
  return { settings, services, faqs, countries, seo, index };
}
