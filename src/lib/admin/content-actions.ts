"use server";

import { refresh, revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { TAGS } from "@/lib/data";
import { db } from "@/lib/db";
import { contentKey, isSectionId, sections } from "@/lib/site-content";
import { ICON_CHOICES, type Country, type IconName, type ServiceItem, type SiteSettings, type Stat, type VisaDocuments } from "@/lib/types";
import { readingMinutes, textToBlocks } from "./blocks";
import { resolveImage, storeUpload } from "./media";
import { bool, fail, json, lines, ok, slugify, str, type FormState } from "./state";

type Row = Record<string, string>;
const CATEGORIES = ["Admissions", "Visa", "Finance", "Destinations", "Preparation"];

const guard = async (fn: () => Promise<FormState>): Promise<FormState> => {
  try {
    const result = await fn();
    // Re-render the editor with what was saved (React resets the form after an action).
    if (result.ok) refresh();
    return result;
  } catch (e) {
    if (e && typeof e === "object" && "digest" in e) throw e; // let redirects through
    return fail(e instanceof Error ? e.message : "Something went wrong.");
  }
};

/* ---------------- Posts ---------------- */
export async function savePost(id: string | null, _prev: FormState, fd: FormData): Promise<FormState> {
  await requireUser();
  return guard(async () => {
    const title = str(fd, "title", 200);
    const slug = slugify(str(fd, "slug", 100) || title);
    const excerpt = str(fd, "excerpt", 400);
    const category = str(fd, "category", 40);
    const body = textToBlocks(str(fd, "body", 60000));
    const status = fd.get("status") === "PUBLISHED" ? "PUBLISHED" : "DRAFT";
    if (title.length < 4) return fail("Give the post a title.");
    if (!slug) return fail("The URL slug is empty.");
    if (!excerpt) return fail("Write a one-line summary (the excerpt).");
    if (!CATEGORIES.includes(category)) return fail("Choose a category.");
    if (body.length === 0) return fail("The post body is empty.");
    const clash = await db.post.findFirst({ where: { slug, NOT: id ? { id } : undefined } });
    if (clash) return fail(`Another post already uses /blog/${slug}.`);

    const alt = str(fd, "imageAlt", 300);
    const src = await resolveImage(fd, "image", alt);
    if (!src) return fail("Add a cover image.");
    const creditAuthor = str(fd, "creditAuthor", 120);
    const image = {
      src, alt, position: "50% 50%",
      ...(creditAuthor ? { credit: { author: creditAuthor, url: str(fd, "creditUrl", 400), license: str(fd, "creditLicense", 40) } } : {}),
    };
    const data = {
      title, slug, excerpt, category, body, image, status: status as "PUBLISHED" | "DRAFT",
      icon: str(fd, "icon", 30) || "file",
      author: str(fd, "author", 120) || "GAC counselling team",
      readMins: readingMinutes(body),
    };
    const existing = id ? await db.post.findUnique({ where: { id } }) : null;
    const publishedAt = status === "PUBLISHED" ? existing?.publishedAt ?? new Date() : existing?.publishedAt ?? null;
    const saved = id ? await db.post.update({ where: { id }, data: { ...data, publishedAt } }) : await db.post.create({ data: { ...data, publishedAt } });
    updateTag(TAGS.posts);
    if (!id) redirect(`/admin/posts/${saved.id}?created=1`);
    return ok(status === "PUBLISHED" ? "Saved and live on the blog." : "Saved as a draft.");
  });
}

export async function deletePost(id: string) {
  await requireUser();
  await db.post.delete({ where: { id } });
  updateTag(TAGS.posts);
  redirect("/admin/posts");
}

/* ---------------- Destinations ---------------- */
export async function saveCountry(slug: string, _prev: FormState, fd: FormData): Promise<FormState> {
  await requireUser();
  return guard(async () => {
    const row = await db.country.findUniqueOrThrow({ where: { slug } });
    const prev = row.data as Country;
    const name = str(fd, "name", 80);
    if (!name) return fail("The country needs a name.");
    const alt = str(fd, "imageAlt", 300);
    const src = (await resolveImage(fd, "image", alt)) || prev.image.src;
    const creditAuthor = str(fd, "creditAuthor", 120);
    const data: Country = {
      ...prev,
      slug,
      name,
      code: str(fd, "code", 2).toUpperCase() || prev.code,
      formName: str(fd, "formName", 60) || name,
      tagline: str(fd, "tagline", 160),
      intro: str(fd, "intro", 800),
      image: { src, alt, position: str(fd, "imagePosition", 20) || "50% 50%", ...(creditAuthor ? { credit: { author: creditAuthor, url: str(fd, "creditUrl", 400), license: str(fd, "creditLicense", 40) } } : {}) },
      facts: json<Row[]>(fd, "facts", []).map((r) => ({ icon: r.icon as Country["facts"][number]["icon"], label: r.label, value: r.value })),
      why: json<Row[]>(fd, "why", []).map((r) => ({ title: r.title, body: r.body })),
      cities: lines(fd, "cities"),
      subjects: lines(fd, "subjects"),
      universities: lines(fd, "universities"),
      budget: lines(fd, "budget"),
      visa: { name: str(fd, "visaName", 120), steps: lines(fd, "visaSteps") },
      work: str(fd, "work", 800),
      faqs: json<Row[]>(fd, "faqs", []).filter((r) => r.q && r.a).map((r) => ({ q: r.q, a: r.a })),
    };
    await db.country.update({ where: { slug }, data: { data, published: bool(fd, "published"), order: Number(str(fd, "order", 4)) || 0 } });
    updateTag(TAGS.countries);
    return ok("Saved. The destination page is updated.");
  });
}

export async function createCountry(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireUser();
  return guard(async () => {
    const name = str(fd, "name", 80);
    if (!name) return fail("Enter the country name.");
    const slug = `study-in-${slugify(name)}`;
    if (await db.country.findUnique({ where: { slug } })) return fail("That destination already exists.");
    const data: Country = {
      slug, name, code: str(fd, "code", 2).toUpperCase() || "EU", formName: name, tagline: "", intro: "",
      image: { src: "/images/blog/library-students.jpg", alt: "", position: "50% 50%" },
      facts: [
        { icon: "calendar", label: "Main intakes", value: "" }, { icon: "cap", label: "Bachelor's", value: "" },
        { icon: "clock", label: "Master's", value: "" }, { icon: "passport", label: "Student visa", value: "" },
      ],
      why: [], cities: [], subjects: [], universities: [], budget: [], visa: { name: "", steps: [] }, work: "", faqs: [],
    };
    const order = (await db.country.count()) + 1;
    await db.country.create({ data: { slug, data, order, published: false } });
    updateTag(TAGS.countries);
    redirect(`/admin/destinations/${slug}?created=1`);
  });
}

export async function deleteCountry(slug: string) {
  await requireUser("ADMIN");
  await db.country.delete({ where: { slug } });
  updateTag(TAGS.countries);
  redirect("/admin/destinations");
}

/* ---------------- Services ---------------- */
export async function saveService(slug: string, _prev: FormState, fd: FormData): Promise<FormState> {
  await requireUser();
  return guard(async () => {
    const row = await db.service.findUniqueOrThrow({ where: { slug } });
    const prev = row.data as Omit<ServiceItem, "id">;
    const title = str(fd, "title", 120);
    if (!title) return fail("The service needs a title.");
    const points = json<Row[]>(fd, "points", []);
    const data: Omit<ServiceItem, "id"> = {
      ...prev,
      title,
      icon: str(fd, "icon", 30) as ServiceItem["icon"],
      summary: str(fd, "summary", 800),
      featured: bool(fd, "featured"),
      points: points.map((p) => p.label),
      pointIcons: points.map((p) => p.icon as ServiceItem["icon"]),
      visual: { label: str(fd, "vLabel", 60), title: str(fd, "vTitle", 80), status: str(fd, "vStatus", 60), chip: str(fd, "vChip", 40) },
      detail: {
        headline: str(fd, "headline", 160),
        intro: str(fd, "intro", 1200),
        forWho: lines(fd, "forWho"),
        includes: json<Row[]>(fd, "includes", []).map((r) => ({ icon: r.icon as ServiceItem["icon"], title: r.title, body: r.body })),
        howItWorks: json<Row[]>(fd, "howItWorks", []).map((r) => ({ title: r.title, body: r.body })),
        documents: lines(fd, "documents"),
        faqs: json<Row[]>(fd, "faqs", []).filter((r) => r.q && r.a).map((r) => ({ q: r.q, a: r.a })),
      },
    };
    await db.service.update({ where: { slug }, data: { data, published: bool(fd, "published"), order: Number(str(fd, "order", 4)) || 0 } });
    updateTag(TAGS.services);
    return ok("Saved. The service page and menus are updated.");
  });
}

/* ---------------- FAQs (the home-page list, edited as one set) ---------------- */
export async function saveFaqs(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireUser();
  return guard(async () => {
    const rows = json<Row[]>(fd, "faqs", []).filter((r) => r.q?.trim() && r.a?.trim());
    await db.$transaction([
      db.faq.deleteMany({}),
      db.faq.createMany({ data: rows.map((r, i) => ({ order: i, question: r.q.trim(), answer: r.a.trim() })) }),
    ]);
    updateTag(TAGS.faqs);
    return ok(`Saved ${rows.length} questions.`);
  });
}

/* ---------------- Site content sections (generic editor, see site-content.ts) ---------------- */
const splitLines = (v: unknown) => String(v ?? "").split(/\r?\n/).map((l) => l.trim()).filter(Boolean);

export async function saveContent(id: string, _prev: FormState, fd: FormData): Promise<FormState> {
  await requireUser();
  return guard(async () => {
    if (!isSectionId(id)) return fail("Unknown section.");
    const section = sections[id];
    const value: Record<string, unknown> = {};
    for (const group of section.groups) {
      for (const f of group.fields) {
        if (f.type === "text") value[f.key] = str(fd, f.key, 400);
        else if (f.type === "textarea") value[f.key] = str(fd, f.key, 4000);
        else if (f.type === "lines") value[f.key] = lines(fd, f.key).slice(0, 60);
        else if (f.type === "image") value[f.key] = await resolveImage(fd, f.key, str(fd, `${f.key}Alt`, 300));
        else if (f.type === "rows") {
          value[f.key] = json<Row[]>(fd, f.key, [])
            .slice(0, f.max ?? 30)
            .map((r) =>
              Object.fromEntries(
                f.columns.map((c) => {
                  const raw = r[c.key];
                  if (c.type === "lines") return [c.key, splitLines(raw).slice(0, 40)];
                  if (c.type === "icon") return [c.key, ICON_CHOICES.includes(raw as IconName) ? raw : "check"];
                  return [c.key, String(raw ?? "").trim().slice(0, c.type === "textarea" ? 2000 : 300)];
                }),
              ),
            )
            .filter((r) => f.columns.some((c) => c.type !== "icon" && (Array.isArray(r[c.key]) ? r[c.key].length > 0 : Boolean(r[c.key]))));
        }
      }
    }
    await db.setting.upsert({ where: { key: contentKey(id) }, update: { value: value as object }, create: { key: contentKey(id), value: value as object } });
    updateTag(contentKey(id));
    return ok(`${section.title} saved. The website is updated.`);
  });
}

/** Drop the saved copy so the section shows its built-in defaults again. */
export async function resetContent(id: string) {
  await requireUser("ADMIN");
  if (!isSectionId(id)) return;
  await db.setting.deleteMany({ where: { key: contentKey(id) } });
  updateTag(contentKey(id));
  refresh();
}

/* ---------------- Visa documents checklist (every country page) ---------------- */
export async function saveVisaDocuments(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireUser();
  return guard(async () => {
    const groups = json<Row[]>(fd, "groups", [])
      .map((r) => ({
        icon: (r.icon || "file") as VisaDocuments["groups"][number]["icon"],
        title: (r.title ?? "").trim().slice(0, 80),
        items: (r.items ?? "").split("\n").map((l) => l.trim()).filter(Boolean).slice(0, 40),
      }))
      .filter((g) => g.title && g.items.length);
    if (!groups.length) return fail("Add at least one group with a title and one document.");
    const value: VisaDocuments = { intro: str(fd, "intro", 600), groups };
    await db.setting.upsert({ where: { key: "visaDocuments" }, update: { value }, create: { key: "visaDocuments", value } });
    updateTag(TAGS.visaDocs);
    const n = groups.reduce((t, g) => t + g.items.length, 0);
    return ok(`Saved ${n} documents in ${groups.length} groups. Every country page is updated.`);
  });
}

/* ---------------- Settings ---------------- */
export async function saveSettings(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireUser();
  return guard(async () => {
    const notify = lines(fd, "notifyEmails").flatMap((l) => l.split(",")).map((e) => e.trim().toLowerCase()).filter(Boolean);
    const bad = notify.find((e) => !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e));
    if (bad) return fail(`"${bad}" is not a valid email address.`);
    const email = str(fd, "email", 160).toLowerCase();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return fail(`"${email}" is not a valid email address.`);
    const countryCode = str(fd, "countryCode", 2).toUpperCase();
    if (countryCode && !/^[A-Z]{2}$/.test(countryCode)) return fail("Country code must be two letters, e.g. BD.");
    const latitude = str(fd, "latitude", 20);
    const longitude = str(fd, "longitude", 20);
    if (Boolean(latitude) !== Boolean(longitude)) return fail("Fill in both latitude and longitude, or leave both empty.");
    if (latitude && !(Math.abs(Number(latitude)) <= 90)) return fail("Latitude must be a number between -90 and 90, e.g. 23.7461.");
    if (longitude && !(Math.abs(Number(longitude)) <= 180)) return fail("Longitude must be a number between -180 and 180, e.g. 90.3742.");
    const value: SiteSettings = {
      phone: str(fd, "phone", 40),
      whatsapp: str(fd, "whatsapp", 20).replace(/\D/g, ""),
      email,
      streetAddress: str(fd, "streetAddress", 200),
      city: str(fd, "city", 80),
      region: str(fd, "region", 80),
      postalCode: str(fd, "postalCode", 20),
      country: str(fd, "country", 80),
      countryCode,
      latitude,
      longitude,
      openingHoursLabel: str(fd, "openingHoursLabel", 120),
      openingHours: str(fd, "openingHours", 120),
      nextIntake: str(fd, "nextIntake", 60),
      sameAs: lines(fd, "sameAs").filter((u) => /^https?:\/\//.test(u)),
      notifyEmails: notify,
    };
    await db.setting.upsert({ where: { key: "site" }, update: { value }, create: { key: "site", value } });
    const stats = json<Row[]>(fd, "stats", []).filter((r) => r.value && r.label).map<Stat>((r) => ({ value: r.value, label: r.label }));
    await db.setting.upsert({ where: { key: "stats" }, update: { value: stats }, create: { key: "stats", value: stats } });
    updateTag(TAGS.settings);
    updateTag(TAGS.stats);
    return ok("Settings saved. The website is updated.");
  });
}

/* ---------------- Media ---------------- */
export async function uploadMedia(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireUser();
  return guard(async () => {
    const files = fd.getAll("files");
    let n = 0;
    for (const f of files) if (await storeUpload(f, str(fd, "alt", 300))) n++;
    if (!n) return fail("Choose at least one image.");
    revalidatePath("/admin/media");
    return ok(`Uploaded ${n} image${n === 1 ? "" : "s"}.`);
  });
}

export async function deleteMedia(id: string) {
  await requireUser();
  await db.media.delete({ where: { id } });
  revalidatePath("/admin/media");
}

