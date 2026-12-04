# GAC — Global Admissions Consultancy website

Next.js 16 (App Router, Cache Components, Tailwind v4) site for a study abroad consultancy in Bangladesh, with an admin panel for leads and content.
Postgres via Prisma 7, email via Resend.

## Setup

```bash
npm install                      # also generates the Prisma client
cp .env.example .env             # set DATABASE_URL, ADMIN_EMAIL, RESEND_API_KEY, MAIL_FROM, NEXT_PUBLIC_SITE_URL
npm run db:migrate               # create the tables (prisma migrate deploy)
npm run db:seed                  # load the built-in content and create the first admin
npm run dev                      # http://localhost:3000, admin at /admin
npm run build && npm start
```

Without `DATABASE_URL` the public site still runs on its built-in content (`src/lib/content.ts`, `destinations.ts`, `blog.ts`, `service-details.ts`); the admin needs the database.

## The admin (`/admin`)
- **Sign-in**: email and password (scrypt hashes, database sessions in an httpOnly cookie, 30 days). Five failed attempts per email lock sign-in for 15 minutes. Roles: **Admin** (everything, including Team) and **Editor** (leads and content).
- **Dashboard**: the queue of new consultation requests with call, WhatsApp and "Mark contacted", lead counts, and a before-launch checklist.
- **Leads**: every form submission with status (New, Contacted, Qualified, Enrolled, Closed), search, status tabs, notes, CSV export, and the team-email delivery status with a resend button.
- **Blog posts**: write in simple markdown (`##` heading, `-` list, `>` tip), upload a cover, draft or publish.
- **Destinations** and **Services**: every section of the country and service pages, the menus and the home-page switcher.
- **FAQs**, **Media** (uploads stored in Postgres, served at `/media/<id>`), **Site settings** (contact details, intake, figures, who gets lead emails), **Team**, **My account**.

Saving content calls `updateTag(...)`, so the public pages update on the next request.

## Form submissions
`src/app/actions.ts` saves each lead to the database, then (after the response) emails the team (Settings > New-lead emails, or `LEAD_NOTIFY_TO`) and, if the student gave an email, sends them a confirmation through Resend. `LEAD_WEBHOOK_URL` optionally forwards each lead to Zapier/Make/a CRM. Every lead records the page or popup it came from.

## Where things live
- `prisma/schema.prisma`, `prisma/seed.ts` — data model and seed.
- `src/lib/data.ts` — cached public content loaders (fall back to built-in content).
- `src/lib/auth.ts`, `src/lib/mail.ts`, `src/lib/admin/*` — sessions, email, admin server actions.
- `src/app/admin/*` — admin screens; `src/app/admin/admin.css` — admin styles.
- `src/lib/schema.ts` — JSON-LD; `/sitemap.xml`, `/llms.txt` read the live content.

## Before launch
1. Point `DATABASE_URL` at your production Postgres, run `npm run db:migrate` and `npm run db:seed` once.
2. Verify your domain in Resend; set `RESEND_API_KEY` and `MAIL_FROM`.
3. Sign in, change the admin password (My account), and fill in Site settings (phone, WhatsApp, email, address, lead email recipients).
4. Review the sample blog posts, destination and service text, and replace the stand-in photos with your own (Media).
5. Set `NEXT_PUBLIC_SITE_URL` and the verification tokens; submit the sitemap to Google Search Console and Bing.
