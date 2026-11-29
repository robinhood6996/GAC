import { absoluteUrl, hasValue, site } from "@/lib/site";
import { destinations, faqs, servicePath, services, steps } from "@/lib/content";
import { latestPosts } from "@/lib/blog";
import { countries, countryPath } from "@/lib/destinations";

// GEO: a plain-text summary for LLM crawlers (llmstxt.org convention).

export function GET() {
  const contact = [
    hasValue(site.phone) && `- Phone: ${site.phone}`,
    hasValue(site.email) && `- Email: ${site.email}`,
    `- Location: ${[site.address.streetAddress, site.address.addressLocality, "Bangladesh"].filter(hasValue).join(", ")}`,
    `- Hours: ${site.openingHoursLabel}`,
  ].filter(Boolean);

  const body = `# ${site.name} (${site.shortName})

> ${site.description}

${site.shortName} is based in Dhaka and serves students across Bangladesh who want to study abroad.

## Services
${services.map((s) => `- [${s.title}](${absoluteUrl(servicePath(s.id))}): ${s.summary}`).join("\n")}

## Guides
${latestPosts().map((p) => `- [${p.title}](${absoluteUrl(`/blog/${p.slug}`)}): ${p.excerpt}`).join("\n")}

## Pages
- [About ${site.shortName}](${absoluteUrl("/about")})
- [All services](${absoluteUrl("/services")})
- [All destinations](${absoluteUrl("/destinations")})
- [Blog](${absoluteUrl("/blog")})

## Study destinations
${countries.map((c) => `- [Study in ${c.name}](${absoluteUrl(countryPath(c.slug))}): ${c.intro} Intakes: ${c.facts[0].value}. Visa: ${c.visa.name}.`).join("\n")}

Also: ${destinations.filter((d) => !countries.some((c) => c.code === d.code)).map((d) => d.name).join(", ")}

## How the process works
${steps.map((s, i) => `${i + 1}. ${s.title}: ${s.body}`).join("\n")}

## Frequently asked questions
${faqs.filter((f) => !f.a.includes("[")).map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}

## Contact
${contact.join("\n")}
- Website: ${site.url}
`;

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
