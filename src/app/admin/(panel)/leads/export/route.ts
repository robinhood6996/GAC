import { getUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { leadWhere } from "@/lib/admin/lead-query";

const cell = (v: unknown) => {
  const s = String(v ?? "");
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

/* CSV export of the leads list, with the same filters as the screen (?status=&q=). */
export async function GET(req: Request) {
  if (!(await getUser())) return new Response("Sign in first", { status: 401 });
  const url = new URL(req.url);
  const rows = await db.lead.findMany({ where: leadWhere(url.searchParams.get("status"), url.searchParams.get("q")), orderBy: { createdAt: "desc" }, take: 10000 });
  const head = ["Created", "Name", "Phone", "Email", "Level", "Destinations", "Status", "Source"];
  const body = rows.map((r) => [r.createdAt.toISOString(), r.name, r.phone, r.email, r.level, r.destinations.join("; "), r.status, r.source].map(cell).join(","));
  return new Response([head.join(","), ...body].join("\n"), {
    headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="gac-leads-${new Date().toISOString().slice(0, 10)}.csv"`, "Cache-Control": "no-store" },
  });
}
