# GAC — Global Admissions Consultancy website

Next.js 16 (App Router, Cache Components, Tailwind v4) marketing site for a study abroad consultancy in Bangladesh.

```bash
npm install
cp .env.example .env.local   # set NEXT_PUBLIC_SITE_URL
npm run dev                  # http://localhost:3000
npm run build && npm start
```

## Where things live
- `src/lib/site.ts` — business facts (NAP, hours, socials). Feeds the UI, metadata, JSON-LD and llms.txt.
- `src/lib/content.ts` — services, steps, FAQs, stories, destinations.
- `src/lib/schema.ts` — JSON-LD (EducationalOrganization + ProfessionalService, WebSite, WebPage, FAQPage).
- `src/components/*` — page sections. Only Header, Process, Stories and LeadForm are client components.
- `src/app/actions.ts` — lead form server action. Set `LEAD_WEBHOOK_URL` to receive leads as JSON; until then the form says nothing was sent.

## SEO / AEO / GEO built in
- Metadata: title template, canonical, en-BD hreflang, Open Graph, Twitter, robots, geo meta, verification env vars.
- `/sitemap.xml`, `/robots.txt` (AI crawlers explicitly allowed), `/manifest.webmanifest`, `/opengraph-image`, icons.
- `/llms.txt` — plain-text summary for LLM crawlers, generated from content.ts.
- FAQ answers are server-rendered `<details>` plus FAQPage schema; answers lead with a direct sentence.

## Before launch checklist
1. Fill every empty value in `src/lib/site.ts` (phone, email, address, geo, founding year, sameAs).
2. Replace `[placeholder]` stats, stories and the fee FAQ in `content.ts` / `About.tsx`.
3. Set `NEXT_PUBLIC_SITE_URL` and the verification tokens in production.
4. Connect `submitLead` in `src/app/actions.ts` to a real destination.
5. Submit the sitemap to Google Search Console and Bing, and create a Google Business Profile with the same NAP.
