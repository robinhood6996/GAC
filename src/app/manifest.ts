import type { MetadataRoute } from "next";
import { getContent } from "@/lib/data";
import { site } from "@/lib/site";

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const seo = await getContent("seo");
  return {
    name: site.name,
    short_name: site.shortName,
    description: seo.description,
    start_url: "/",
    display: "standalone",
    background_color: "#FFFFFF",
    theme_color: "#0A2A6B",
    lang: site.language,
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
