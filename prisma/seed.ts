/**
 * Seeds the database with the site's built-in content and the first admin.
 *   npx prisma db seed
 * Content is only written where the table is empty, so re-running never overwrites edits
 * (except the one-off renames in applyRenames).
 * The admin comes from ADMIN_EMAIL / ADMIN_PASSWORD / ADMIN_NAME; without a password,
 * a random one is generated and printed once.
 */
import "dotenv/config";
import { randomBytes, scrypt as scryptCb } from "node:crypto";
import { promisify } from "node:util";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";
import { posts } from "../src/lib/blog";
import { faqs, services, stats } from "../src/lib/content";
import { countries, visaDocuments, visaDocumentsIntro } from "../src/lib/destinations";
import { serviceDetails } from "../src/lib/service-details";
import { site } from "../src/lib/site";

const scrypt = promisify(scryptCb) as (pw: string, salt: Buffer, len: number) => Promise<Buffer>;
const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) });

async function hash(pw: string) {
  const salt = randomBytes(16);
  return `scrypt$${salt.toString("base64")}$${(await scrypt(pw, salt, 64)).toString("base64")}`;
}

/**
 * One-off content renames. "Bank support" became "Financial document review" because GAC
 * never arranges funds or bank documents. These rows are replaced with the built-in versions,
 * so this deliberately overwrites any admin edits to the old service, post and FAQ.
 */
async function applyRenames() {
  const oldService = await db.service.findUnique({ where: { slug: "bank-support" } });
  if (oldService) {
    const s = services.find((x) => x.id === "financial-document-review")!;
    const { id, ...rest } = s;
    await db.service.update({
      where: { slug: "bank-support" },
      data: { slug: id, data: { ...rest, detail: serviceDetails[id] } },
    });
    console.log("renamed service: bank-support -> financial-document-review");
  }
  const oldPost = await db.post.findUnique({ where: { slug: "bank-solvency-and-fd-explained" } });
  if (oldPost) {
    const p = posts.find((x) => x.slug === "proof-of-funds-for-student-visa")!;
    await db.post.update({
      where: { slug: "bank-solvency-and-fd-explained" },
      data: { slug: p.slug, title: p.title, excerpt: p.excerpt, icon: p.icon, body: p.body },
    });
    console.log("renamed post: bank-solvency-and-fd-explained -> proof-of-funds-for-student-visa");
  }
  const faq = faqs.find((f) => f.q.startsWith("What does GAC's financial document review"))!;
  const { count } = await db.faq.updateMany({
    where: { question: "What does GAC's bank support include?" },
    data: { question: faq.q, answer: faq.a },
  });
  if (count) console.log("renamed FAQ: bank support");
  for (const f of faqs) {
    const r = await db.faq.updateMany({ where: { question: f.q, answer: { contains: "bank documents" } }, data: { answer: f.a } });
    if (r.count) console.log(`updated FAQ wording: ${f.q}`);
  }
}

async function main() {
  await applyRenames();
  if ((await db.service.count()) === 0) {
    await db.service.createMany({
      data: services.map((s, i) => {
        const { id, ...rest } = s;
        return { slug: id, order: i, data: { ...rest, detail: serviceDetails[id] } };
      }),
    });
    console.log(`services: ${services.length}`);
  }
  {
    // Add built-in countries that aren't in the database yet; existing rows (and admin edits) are left alone.
    const existing = new Set((await db.country.findMany({ select: { slug: true } })).map((r) => r.slug));
    const missing = countries.map((c, i) => ({ c, i })).filter(({ c }) => !existing.has(c.slug));
    if (missing.length) {
      await db.country.createMany({ data: missing.map(({ c, i }) => ({ slug: c.slug, order: i, data: c })) });
      console.log(`countries added: ${missing.map(({ c }) => c.name).join(", ")}`);
    }
  }
  if ((await db.post.count()) === 0) {
    await db.post.createMany({
      data: posts.map((p) => ({
        slug: p.slug, title: p.title, excerpt: p.excerpt, category: p.category, icon: p.icon, author: p.author,
        readMins: p.readMins, image: p.image, body: p.body, status: "PUBLISHED", publishedAt: new Date(`${p.date}T09:00:00Z`),
      })),
    });
    console.log(`posts: ${posts.length}`);
  }
  if ((await db.faq.count()) === 0) {
    // Dummy answers (demo: true) are left out: write the real ones in the admin.
    const real = faqs.filter((f) => !("demo" in f && f.demo));
    await db.faq.createMany({ data: real.map((f, i) => ({ order: i, question: f.q, answer: f.a })) });
    console.log(`faqs: ${real.length}`);
  }
  await db.setting.upsert({
    where: { key: "site" },
    update: {},
    create: {
      key: "site",
      value: {
        phone: site.phone, whatsapp: site.whatsapp, email: site.email, streetAddress: site.address.streetAddress,
        city: site.address.addressLocality, region: site.address.addressRegion, postalCode: site.address.postalCode,
        country: site.address.countryName, countryCode: site.address.addressCountry, latitude: "", longitude: "",
        openingHoursLabel: site.openingHoursLabel, openingHours: site.openingHours, nextIntake: site.nextIntake, sameAs: [...site.sameAs],
        notifyEmails: process.env.ADMIN_EMAIL ? [process.env.ADMIN_EMAIL] : [],
      },
    },
  });
  await db.setting.upsert({ where: { key: "stats" }, update: {}, create: { key: "stats", value: stats } });
  await db.setting.upsert({
    where: { key: "visaDocuments" },
    update: {},
    create: { key: "visaDocuments", value: { intro: visaDocumentsIntro, groups: visaDocuments } },
  });

  const email = (process.env.ADMIN_EMAIL ?? "").trim().toLowerCase();
  if (email && !(await db.user.findUnique({ where: { email } }))) {
    const password = process.env.ADMIN_PASSWORD || randomBytes(12).toString("base64url");
    await db.user.create({ data: { email, name: process.env.ADMIN_NAME || "GAC admin", role: "ADMIN", passwordHash: await hash(password) } });
    console.log(`admin: ${email}${process.env.ADMIN_PASSWORD ? "" : `  password: ${password}  (shown once; change it after signing in)`}`);
  } else if (!email && (await db.user.count()) === 0) {
    console.log("No ADMIN_EMAIL set: no admin created. Set ADMIN_EMAIL (and ADMIN_PASSWORD) and run the seed again.");
  }
}

main()
  .then(() => db.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await db.$disconnect();
    process.exit(1);
  });
