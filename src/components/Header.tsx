"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";
import type { IconName } from "@/lib/types";
import { Flag } from "./Flag";
import { Icon } from "./Icon";

export type NavItem = { href: string; title: string; note: string; icon?: IconName; flag?: string };
export type NavLinkItem = { href: string; label: string; menu?: "services" | "destinations" };
export type HeaderProps = {
  services: NavItem[];
  destinations: NavItem[];
  contact: { phone: string; email: string; streetAddress: string };
  navLinks: NavLinkItem[];
  ctaLabel: string;
};
type Menu = { id: string; items: NavItem[]; all: { href: string; label: string } };

/* Nav: a slab. A slim contact row (scrolls away) over one sticky navy bar, with two dropdowns. */
/*
 * The current path only exists at request time, so it is read inside Suspense. The fallback is the
 * same header without the current-page underline, which lets every route's shell prerender.
 */
export function Header(props: HeaderProps) {
  return (
    <Suspense fallback={<HeaderView {...props} pathname="" />}>
      <HeaderWithPath {...props} />
    </Suspense>
  );
}

function HeaderWithPath(props: HeaderProps) {
  return <HeaderView {...props} pathname={usePathname()} />;
}

function HeaderView({ services, destinations, contact, navLinks, ctaLabel, pathname }: HeaderProps & { pathname: string }) {
  const MENUS: Record<"services" | "destinations", Menu> = {
    services: { id: "services-menu", items: services, all: { href: "/services", label: "See all services" } },
    destinations: { id: "destinations-menu", items: destinations, all: { href: "/destinations", label: "See all destinations" } },
  };
  const mark = (it: NavItem, size: number) => (it.flag ? <Flag code={it.flag} height={size - 2} /> : it.icon ? <Icon name={it.icon} size={size} /> : null);
  const [open, setOpen] = useState(false); // mobile drawer
  const [menu, setMenu] = useState<string | null>(null); // open desktop dropdown
  const [sub, setSub] = useState<string | null>(null); // open mobile accordion
  const navRef = useRef<HTMLUListElement>(null);
  const closeTimer = useRef<number>(0);

  const isCurrent = (href: string) => (!pathname || href.startsWith("/#") ? false : href === "/" ? pathname === "/" : pathname.startsWith(href));

  // Escape and outside clicks close the dropdown.
  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        navRef.current?.querySelector<HTMLButtonElement>(`[aria-controls="${menu}-menu"]`)?.focus();
        setMenu(null);
      }
    };
    const onDown = (e: PointerEvent) => { if (!navRef.current?.contains(e.target as Node)) setMenu(null); };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [menu]);

  const hoverOpen = (key: string) => { window.clearTimeout(closeTimer.current); setMenu(key); };
  const hoverClose = () => { closeTimer.current = window.setTimeout(() => setMenu(null), 160); };

  return (
    <>
      <div className="util">
        <div className="container util__row">
          <div className="util__group">
            <a href={`tel:${contact.phone.replace(/[\s-]/g, "")}`}>
              <Icon name="phone" size={16} />
              {contact.phone}
            </a>
            <a href={`mailto:${contact.email}`}>
              <Icon name="mail" size={16} />
              {contact.email}
            </a>
          </div>
          <span>
            <Icon name="pin" size={16} />
            {contact.streetAddress}, {site.address.addressLocality}
          </span>
        </div>
      </div>

      <header className="slab band">
        <div className="container slab__row">
          <Link href="/" className="slab__brand" aria-label={`${site.shortName} home`}>
            <span className="slab__logo">
              <Image src="/gac-logo.jpg" alt={`${site.shortName} ${site.name} logo`} width={44} height={44} priority />
            </span>
            <span className="slab__name">
              <b>{site.shortName}</b>
              <small>{site.name}</small>
            </span>
          </Link>

          <nav aria-label="Main">
            <ul className="slab__links" ref={navRef}>
              {navLinks.map((l) => {
                if (!l.menu) {
                  return (
                    <li key={l.href}>
                      <Link href={l.href} aria-current={isCurrent(l.href) ? "page" : undefined}>{l.label}</Link>
                    </li>
                  );
                }
                const m = MENUS[l.menu];
                const isOpen = menu === l.menu;
                return (
                  <li
                    key={l.href}
                    className="slab__has-menu"
                    onMouseEnter={() => hoverOpen(l.menu!)}
                    onMouseLeave={hoverClose}
                    onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setMenu((v) => (v === l.menu ? null : v)); }}
                  >
                    <button
                      type="button"
                      className="slab__trigger"
                      aria-expanded={isOpen}
                      aria-controls={m.id}
                      aria-current={isCurrent(l.href) ? "page" : undefined}
                      onClick={() => setMenu((v) => (v === l.menu ? null : l.menu!))}
                    >
                      {l.label}
                      <Icon name="chevron" size={16} />
                    </button>
                    <div id={m.id} className={`slab__menu-panel ${l.menu === "destinations" ? "slab__menu-panel--grid" : ""}`} data-open={isOpen ? "" : undefined}>
                      <ul>
                        {m.items.map((it) => (
                          <li key={it.href}>
                            <Link href={it.href} onClick={() => setMenu(null)} className="slab__menu-item" aria-current={pathname === it.href ? "page" : undefined}>
                              <span className="slab__menu-icon">{mark(it, 20)}</span>
                              <span>
                                <b>{it.title}</b>
                                <small>{it.note}</small>
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <Link href={m.all.href} onClick={() => setMenu(null)} className="slab__menu-all">
                        {m.all.label}
                        <Icon name="right" size={16} />
                      </Link>
                    </div>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="slab__actions">
            <Link href="/#match" data-consult="" className="btn btn--quiet slab__cta">{ctaLabel}</Link>
            <button
              type="button"
              className="slab__menu"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <Icon name={open ? "close" : "menu"} size={20} />
            </button>
          </div>
        </div>

        {open && (
          <nav id="mobile-nav" aria-label="Mobile" className="container slab__drawer">
            <ul>
              {navLinks.map((l) => {
                if (!l.menu) {
                  return (
                    <li key={l.href}>
                      <Link href={l.href} onClick={() => setOpen(false)} aria-current={isCurrent(l.href) ? "page" : undefined}>{l.label}</Link>
                    </li>
                  );
                }
                const m = MENUS[l.menu];
                const subId = `mobile-${l.menu}`;
                return (
                  <li key={l.href}>
                    <button type="button" className="slab__drawer-toggle" aria-expanded={sub === l.menu} aria-controls={subId} onClick={() => setSub((v) => (v === l.menu ? null : l.menu!))}>
                      {l.label}
                      <Icon name="chevron" size={20} />
                    </button>
                    {sub === l.menu && (
                      <ul id={subId} className="slab__drawer-sub">
                        {m.items.map((it) => (
                          <li key={it.href}>
                            <Link href={it.href} onClick={() => setOpen(false)}>
                              {mark(it, 18)}
                              {it.title}
                            </Link>
                          </li>
                        ))}
                        <li><Link href={m.all.href} onClick={() => setOpen(false)}>{m.all.label}</Link></li>
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
            <Link href="/#match" data-consult="" onClick={() => setOpen(false)} className="btn">{ctaLabel}</Link>
          </nav>
        )}
      </header>
    </>
  );
}
