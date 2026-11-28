"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { navLinks } from "@/lib/content";
import { hasValue, site } from "@/lib/site";
import { Icon } from "./Icon";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="bg-navy text-[13px] text-[#D6E2FA]">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-2.5">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a href={hasValue(site.phone) ? `tel:${site.phone}` : "#contact"} className="inline-flex items-center gap-2 hover:text-white">
              <Icon name="phone" size={15} />
              {site.phone || "[Phone number]"}
            </a>
            <a href={hasValue(site.email) ? `mailto:${site.email}` : "#contact"} className="inline-flex items-center gap-2 hover:text-white">
              <Icon name="mail" size={15} />
              {site.email || "[info@yourdomain.com]"}
            </a>
          </div>
          <span className="inline-flex items-center gap-2">
            <Icon name="pin" size={15} />
            {site.address.streetAddress ? `${site.address.streetAddress}, ` : ""}
            {site.address.addressLocality}, Bangladesh
          </span>
        </div>
      </div>

      <header
        className={`sticky top-0 z-30 border-b bg-white/95 backdrop-blur-md transition-shadow ${
          scrolled ? "border-line shadow-[0_8px_30px_-18px_rgba(10,42,107,.35)]" : "border-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-6 px-6 py-2.5">
          <Link href="/" className="flex items-center gap-3" aria-label={`${site.shortName} home`}>
            <Image src="/gac-logo.jpg" alt={`${site.shortName} ${site.name} logo`} width={60} height={60} priority className="h-[60px] w-[60px] object-contain" />
            <span className="flex flex-col leading-tight">
              <span className="font-display text-xl font-extrabold text-brand">{site.shortName}</span>
              <span className="text-xs font-medium text-muted">{site.name}</span>
            </span>
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="border-b-2 border-transparent py-2 text-[15px] font-medium text-[#24345C] transition hover:border-brand hover:text-brand">
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#match"
              className="group hidden min-h-11 items-center gap-2 rounded-full bg-brand px-5 py-3 text-[15px] font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand-dark sm:inline-flex"
            >
              Book a free consultation
              <Icon name="arrow" size={18} className="nudge" />
            </a>
            <button
              type="button"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line-strong text-navy lg:hidden"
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
          <nav id="mobile-nav" aria-label="Mobile" className="border-t border-line bg-white px-6 pb-6 lg:hidden">
            <ul className="flex flex-col">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} onClick={() => setOpen(false)} className="block border-b border-line py-4 font-display text-lg font-bold text-navy">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <a href="#match" onClick={() => setOpen(false)} className="mt-5 flex min-h-12 items-center justify-center rounded-full bg-brand font-semibold text-white">
              Book a free consultation
            </a>
          </nav>
        )}
      </header>
    </>
  );
}
