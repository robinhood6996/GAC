import { absoluteUrl, hasValue, site } from "@/lib/site";
import { destinations, faqs, services, steps } from "@/lib/content";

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
${services.map((s) => `- [${s.title}](${absoluteUrl(`/#${s.id}`)}): ${s.summary}`).join("\n")}

## Study destinations
${destinations.map((d) => d.name).join(", ")}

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
