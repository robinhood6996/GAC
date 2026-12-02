import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { posts as defaultPosts } from "./blog";
import { faqs as defaultFaqs, services as defaultServiceCards, stats as defaultStats } from "./content";
import { db, hasDb } from "./db";
import { countries as defaultCountries } from "./destinations";
import { serviceDetails } from "./service-details";
import { demo, site } from "./site";
import type { Country, FaqItem, Post, ServiceItem, SiteSettings, Stat } from "./types";

/*
 * Public content loaders. Each is cached and tagged; admin saves call updateTag(<tag>)
 * so edits appear on the next request. With no DATABASE_URL (or if the database is
 * unreachable) they return the built-in content, so the site always renders.
 */
export const TAGS = { settings: "settings", stats: "stats", faqs: "faqs", services: "services", countries: "countries", posts: "posts" } as const;

/* ---------- Built-in defaults (also what the seed script writes) ---------- */
export const defaults = {
  settings: (): SiteSettings => ({
    phone: site.phone,
    whatsapp: site.whatsapp,
    email: site.email,
    streetAddress: site.address.streetAddress,
    openingHoursLabel: site.openingHoursLabel,
    nextIntake: site.nextIntake,
    sameAs: [...site.sameAs],
    notifyEmails: [],
  }),
  stats: (): Stat[] => defaultStats.map((s) => ({ ...s })),
  faqs: (): FaqItem[] => defaultFaqs.map((f) => ({ ...f })),
  services: (): ServiceItem[] => defaultServiceCards.map((s) => ({ ...s, detail: serviceDetails[s.id] })),
  countries: (): Country[] => defaultCountries,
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
  return {
    phone: s.phone || demo.phone,
    whatsapp: s.whatsapp || demo.whatsapp,
    email: s.email || demo.email,
    streetAddress: s.streetAddress || demo.streetAddress,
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

/** Unique photo credits across destinations and posts, for the footer. */
export async function getPhotoCredits() {
  const [countries, posts] = await Promise.all([getCountries(), getPosts()]);
  const seen = new Map<string, { author: string; url: string; license: string }>();
  for (const c of countries) if (c.image.credit) seen.set(c.image.credit.url, c.image.credit);
  for (const p of posts) if (p.image.credit) seen.set(p.image.credit.url, p.image.credit);
  return [...seen.values()];
}

/** Everything the JSON-LD builders in schema.ts need. */
export async function loadSchemaContext() {
  const [settings, services, faqs, countries] = await Promise.all([getSettings(), getServices(), getFaqs(), getCountries()]);
  return { settings, services, faqs, countries };
}
