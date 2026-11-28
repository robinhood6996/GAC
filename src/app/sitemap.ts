import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";
import { buildDate } from "@/lib/build-time";
import { servicePath, services } from "@/lib/content";
import { posts } from "@/lib/blog";
import { countries, countryPath } from "@/lib/destinations";

// Every route on the site. Services and posts are read from their data files, so new ones appear automatically.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = await buildDate();
  return [
    { url: absoluteUrl("/"), lastModified, changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/about"), lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/services"), lastModified, changeFrequency: "monthly", priority: 0.9 },
    ...services.map((s) => ({ url: absoluteUrl(servicePath(s.id)), lastModified, changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: absoluteUrl("/destinations"), lastModified, changeFrequency: "monthly", priority: 0.9 },
    ...countries.map((c) => ({ url: absoluteUrl(countryPath(c.slug)), lastModified, changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: absoluteUrl("/blog"), lastModified, changeFrequency: "weekly", priority: 0.8 },
    ...posts.map((p) => ({ url: absoluteUrl(`/blog/${p.slug}`), lastModified: p.date, changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
