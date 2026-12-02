import type { Metadata } from "next";
import Image from "next/image";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { LoginForm } from "@/components/admin/LoginForm";
import { getUser } from "@/lib/auth";

export const metadata: Metadata = { title: "Sign in" };

/* Signed-in visitors skip the form. Runtime data (cookies, query) stays inside Suspense. */
async function Gate({ searchParams }: { searchParams: PageProps<"/admin/login">["searchParams"] }) {
  if (await getUser()) redirect("/admin");
  const next = (await searchParams).next;
  return <LoginForm next={typeof next === "string" ? next : ""} />;
}

export default function LoginPage({ searchParams }: PageProps<"/admin/login">) {
  return (
    <main id="main" className="adm-login">
      <div className="adm-login__card">
        <div className="adm-login__brand">
          <Image src="/gac-logo.jpg" alt="" width={44} height={44} />
          <div>
            <h1>GAC admin</h1>
            <p>Sign in to manage leads and site content.</p>
          </div>
        </div>
        <Suspense fallback={<span className="adm-skel" style={{ height: 220 }} />}>
          <Gate searchParams={searchParams} />
        </Suspense>
      </div>
    </main>
  );
}
