import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";
import { buildDate } from "@/lib/build-time";

// Add new routes here (e.g. /study-in-uk, /student-visa) as the site grows.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = await buildDate();
  return [
    { url: absoluteUrl("/"), lastModified, changeFrequency: "weekly", priority: 1 },
  ];
}
