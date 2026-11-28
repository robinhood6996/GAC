// Captured once at prerender time and cached (required by Cache Components).
export async function buildDate() {
  "use cache";
  return new Date().toISOString();
}
