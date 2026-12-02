/** What every admin form action returns. */
export type FormState = { ok?: boolean; error?: string; message?: string; at?: number };

export const ok = (message = "Saved."): FormState => ({ ok: true, message, at: Date.now() });
export const fail = (error: string): FormState => ({ ok: false, error, at: Date.now() });

/* ---------- FormData helpers ---------- */
export const str = (fd: FormData, k: string, max = 4000) => String(fd.get(k) ?? "").trim().slice(0, max);
export const lines = (fd: FormData, k: string) =>
  str(fd, k, 20000)
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
export const bool = (fd: FormData, k: string) => fd.get(k) === "on" || fd.get(k) === "true";
export function json<T>(fd: FormData, k: string, fallback: T): T {
  try {
    const v = fd.get(k);
    return v ? (JSON.parse(String(v)) as T) : fallback;
  } catch {
    return fallback;
  }
}
export const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 80);
