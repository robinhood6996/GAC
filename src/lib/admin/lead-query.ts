import type { Prisma } from "@/generated/prisma/client";

export const LEAD_STATUSES = ["NEW", "CONTACTED", "QUALIFIED", "ENROLLED", "CLOSED"] as const;
export type LeadStatusKey = (typeof LEAD_STATUSES)[number];

/** The filter behind the leads table and its CSV export. */
export function leadWhere(status?: string | null, q?: string | null): Prisma.LeadWhereInput {
  const where: Prisma.LeadWhereInput = {};
  if (status && (LEAD_STATUSES as readonly string[]).includes(status)) where.status = status as LeadStatusKey;
  const term = q?.trim();
  if (term) {
    where.OR = [
      { name: { contains: term, mode: "insensitive" } },
      { phone: { contains: term } },
      { email: { contains: term, mode: "insensitive" } },
      { destinations: { has: term } },
    ];
  }
  return where;
}
