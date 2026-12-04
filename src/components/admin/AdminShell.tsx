"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { logout } from "@/lib/admin/auth-actions";
import type { IconName } from "@/lib/types";
import { Icon } from "../Icon";

type NavLink = { href: string; label: string; icon: IconName; count?: number; admin?: boolean };

export function AdminShell({
  user,
  newLeads,
  children,
}: {
  user: { name: string; email: string; role: "ADMIN" | "EDITOR" };
  newLeads: number;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const groups: { label: string; links: NavLink[] }[] = [
    { label: "Work", links: [
      { href: "/admin", label: "Dashboard", icon: "grid" },
      { href: "/admin/leads", label: "Leads", icon: "inbox", count: newLeads },
    ] },
    { label: "Content", links: [
      { href: "/admin/content", label: "Site content", icon: "file" },
      { href: "/admin/posts", label: "Blog posts", icon: "pen" },
      { href: "/admin/destinations", label: "Destinations", icon: "globe" },
      { href: "/admin/services", label: "Services", icon: "layers" },
      { href: "/admin/faqs", label: "FAQs", icon: "message" },
      { href: "/admin/media", label: "Media", icon: "image" },
    ] },
    { label: "Settings", links: [
      { href: "/admin/settings", label: "Site settings", icon: "cog" },
      { href: "/admin/users", label: "Team", icon: "users", admin: true },
      { href: "/admin/account", label: "My account", icon: "userCheck" },
    ] },
  ];
  const current = (href: string) => (href === "/admin" ? pathname === "/admin" : pathname.startsWith(href));
  const initials = user.name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();

  return (
    <div className="adm-shell">
      <aside className="adm-side" aria-label="Admin">
        <div className="adm-side__top">
          <Link href="/admin" className="adm-brand">
            <Image src="/gac-logo.jpg" alt="" width={32} height={32} />
            <span><b>GAC admin</b><small>Global Admissions Consultancy</small></span>
          </Link>
          <button type="button" className="adm-menu-btn" aria-expanded={open} aria-controls="adm-nav" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((v) => !v)}>
            <Icon name={open ? "close" : "menu"} size={20} />
          </button>
        </div>
        <nav id="adm-nav" className="adm-nav" data-open={open ? "" : undefined} aria-label="Admin sections">
          {groups.map((g) => (
            <div key={g.label} style={{ display: "contents" }}>
              <p className="adm-nav__group">{g.label}</p>
              {g.links.filter((l) => !l.admin || user.role === "ADMIN").map((l) => (
                <Link key={l.href} href={l.href} aria-current={current(l.href) ? "page" : undefined} onClick={() => setOpen(false)}>
                  <Icon name={l.icon} size={18} />
                  {l.label}
                  {l.count ? <span className="adm-nav__count num" aria-label={`${l.count} new`}>{l.count > 99 ? "99+" : l.count}</span> : null}
                </Link>
              ))}
            </div>
          ))}
          <p className="adm-nav__group">Site</p>
          <a href="/" target="_blank" rel="noreferrer"><Icon name="external" size={18} />View website</a>
        </nav>
        <div className="adm-user">
          <span className="adm-user__avatar" aria-hidden>{initials}</span>
          <span className="adm-user__who">
            <b>{user.name}</b>
            <small>{user.role === "ADMIN" ? "Admin" : "Editor"}</small>
          </span>
          <form action={logout}>
            <button type="submit">Sign out</button>
          </form>
        </div>
      </aside>
      <main id="main" className="adm-main">
        <div className="adm-main__inner">{children}</div>
      </main>
    </div>
  );
}
