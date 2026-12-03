import { absoluteUrl, hasValue, site } from "@/lib/site";
import { servicePath } from "@/lib/content";
import { getContent, getCountries, getDestinationIndex, getFaqs, getPosts, getServices, getSettings } from "@/lib/data";
import { countryPath } from "@/lib/destinations";

// GEO: a plain-text summary for LLM crawlers (llmstxt.org convention).

export async function GET() {
  const [settings, services, countries, faqs, posts, seo, process, index] = await Promise.all([
    getSettings(), getServices(), getCountries(), getFaqs(), getPosts(), getContent("seo"), getContent("process"), getDestinationIndex(),
  ]);
  const also = index.filter((d) => !d.href).map((d) => d.name);
  const contact = [
    hasValue(settings.phone) && `- Phone: ${settings.phone}`,
    hasValue(settings.email) && `- Email: ${settings.email}`,
    `- Location: ${[settings.streetAddress, site.address.addressLocality, "Bangladesh"].filter(hasValue).join(", ")}`,
    `- Hours: ${settings.openingHoursLabel}`,
  ].filter(Boolean);

  const body = `# ${site.name} (${site.shortName})

> ${seo.description}

${site.shortName} is based in Dhaka and serves students across Bangladesh who want to study abroad.

## Services
${services.map((s) => `- [${s.title}](${absoluteUrl(servicePath(s.id))}): ${s.summary}`).join("\n")}

## Guides
${posts.map((p) => `- [${p.title}](${absoluteUrl(`/blog/${p.slug}`)}): ${p.excerpt}`).join("\n")}

## Pages
- [About ${site.shortName}](${absoluteUrl("/about")})
- [All services](${absoluteUrl("/services")})
- [All destinations](${absoluteUrl("/destinations")})
- [Blog](${absoluteUrl("/blog")})

## Study destinations
${countries.map((c) => `- [Study in ${c.name}](${absoluteUrl(countryPath(c.slug))}): ${c.intro} Intakes: ${c.facts[0].value}. Visa: ${c.visa.name}.`).join("\n")}

${also.length ? `Also: ${also.join(", ")}` : ""}

## How the process works
${process.steps.map((s, i) => `${i + 1}. ${s.title}: ${s.body}`).join("\n")}

## Frequently asked questions
${faqs.filter((f) => !f.a.includes("[") && !f.demo).map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}

## Contact
${contact.join("\n")}
- Website: ${site.url}
`;

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
