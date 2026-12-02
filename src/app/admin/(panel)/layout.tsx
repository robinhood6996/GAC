import { Suspense } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";

/* The session check reads cookies, so it lives inside Suspense; every page below re-checks via requireUser(). */
async function Panel({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  const newLeads = await db.lead.count({ where: { status: "NEW" } });
  return <AdminShell user={user} newLeads={newLeads}>{children}</AdminShell>;
}

function ShellSkeleton() {
  return (
    <div className="adm-shell" aria-busy="true">
      <aside className="adm-side" />
      <main className="adm-main">
        <div className="adm-main__inner">
          <span className="adm-skel" style={{ height: 32, width: 240 }} />
          <span className="adm-skel" style={{ height: 320 }} />
        </div>
      </main>
    </div>
  );
}

export default function PanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<ShellSkeleton />}>
      <Panel>{children}</Panel>
    </Suspense>
  );
}
