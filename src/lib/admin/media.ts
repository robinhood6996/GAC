import "server-only";
import { db } from "@/lib/db";

const MAX = 4 * 1024 * 1024;
const TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/avif"]);

export const mediaUrl = (id: string) => `/media/${id}`;

/** Stores an uploaded image in the database. Returns its URL, null for no file, or throws a readable error. */
export async function storeUpload(file: FormDataEntryValue | null, alt = ""): Promise<string | null> {
  if (!file || typeof file === "string" || file.size === 0) return null;
  if (!TYPES.has(file.type)) throw new Error("Upload a JPG, PNG, WebP or AVIF image.");
  if (file.size > MAX) throw new Error("That image is over 4 MB. Resize it and try again.");
  const data = new Uint8Array(await file.arrayBuffer());
  const m = await db.media.create({ data: { filename: file.name.slice(0, 160), mime: file.type, size: file.size, alt: alt.slice(0, 300), data } });
  return mediaUrl(m.id);
}

/** The image a form chose: a fresh upload wins, otherwise the picked or kept URL. */
export async function resolveImage(fd: FormData, name: string, alt = "") {
  const uploaded = await storeUpload(fd.get(`${name}File`), alt);
  return uploaded ?? String(fd.get(`${name}Src`) ?? "").trim();
}

export async function mediaLibrary() {
  const rows = await db.media.findMany({ select: { id: true, alt: true }, orderBy: { createdAt: "desc" }, take: 120 });
  return rows.map((r) => ({ id: r.id, url: mediaUrl(r.id), alt: r.alt }));
}
