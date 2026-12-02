import { db } from "@/lib/db";

/* Serves images uploaded in the admin. Ids are random and content never changes, so cache hard. */
export async function GET(_req: Request, { params }: RouteContext<"/media/[id]">) {
  const { id } = await params;
  const m = await db.media.findUnique({ where: { id }, select: { data: true, mime: true } });
  if (!m) return new Response("Not found", { status: 404 });
  return new Response(Buffer.from(m.data), {
    headers: { "Content-Type": m.mime, "Cache-Control": "public, max-age=31536000, immutable", "X-Content-Type-Options": "nosniff" },
  });
}
