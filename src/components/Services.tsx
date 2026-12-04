"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { servicePath } from "@/lib/content";
import type { IconName, ServiceItem } from "@/lib/types";
import { Icon } from "./Icon";

/*
 * Services: a switcher. Without script every service shows in order;
 * with script one panel shows, and a #service-id link opens its own panel.
 * The illustration on the right is decorative and redraws its front card per service.
 */
export type ServicesHead = { eyebrow: string; title: string; accent: string; lead: string; trust: { icon: IconName; label: string }[] };

export function Services({ services, head }: { services: ServiceItem[]; head: ServicesHead }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const fromHash = () => {
      const i = services.findIndex((s) => `#${s.id}` === window.location.hash);
      if (i >= 0) setActive(i);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [services]);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = services.length;
    const next = e.key === "ArrowDown" || e.key === "ArrowRight" ? (i + 1) % n : e.key === "ArrowUp" || e.key === "ArrowLeft" ? (i - 1 + n) % n : -1;
    if (next < 0) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  const current = services[active];

  return (
    <section id="services" aria-labelledby="services-title" className="section svc">
      <div aria-hidden className="svc__wave svc__wave--l" />
      <div aria-hidden className="svc__wave svc__wave--r" />

      <div className="container grid12 services">
        <div className="services__head">
          <span className="svc__eyebrow"><Icon name="cap" size={18} />{head.eyebrow}</span>
          <h2 id="services-title">
            {head.title} <span className="svc__accent">{head.accent}</span>
          </h2>
          <p className="lead">{head.lead}</p>
        </div>

        <div className="services__tabs" role="tablist" aria-label="Services" aria-orientation="vertical">
          {services.map((s, i) => (
            <button
              key={s.id}
              ref={(el) => { tabs.current[i] = el; }}
              type="button"
              role="tab"
              id={`tab-${s.id}`}
              aria-selected={i === active}
              aria-controls={s.id}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKey(e, i)}
              className="services__tab"
            >
              <span className="services__tab-icon"><Icon name={s.icon} size={22} /></span>
              <span className="services__tab-label">{s.title}</span>
              <Icon name="right" size={18} />
            </button>
          ))}
        </div>

        <div className="services__panels">
          {services.map((s, i) => {
            const [first, ...rest] = s.title.split(" & ");
            return (
              <article
                key={s.id}
                id={s.id}
                role="tabpanel"
                aria-labelledby={`tab-${s.id}`}
                className={`service ${i === active ? "is-on" : ""}`}
              >
                <div className="service__title">
                  <span className="service__icon"><Icon name={s.icon} size={30} /></span>
                  <h3>
                    {first}
                    {rest.length > 0 && <> <span>&amp; {rest.join(" & ")}</span></>}
                  </h3>
                </div>
                <p>{s.summary}</p>
                <ul className="service__points">
                  {s.points.map((p, k) => (
                    <li key={p} style={{ ["--k" as string]: k } as React.CSSProperties}>
                      <span className="service__point-icon"><Icon name={s.pointIcons[k] ?? "check"} size={26} /></span>
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="service__actions">
                  <a href="#match" data-consult="" className="svc__cta">
                    {s.featured ? "Get matched" : "Talk to us"}
                    <Icon name="right" size={18} />
                  </a>
                  <Link href={servicePath(s.id)} className="textlink">
                    Learn more<span className="sr-only"> about {s.title.toLowerCase()}</span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {/* Decorative illustration: globe, orbit, books and a front card for the chosen service. */}
        <div aria-hidden className="svc-art">
          <span className="svc-art__glow" />
          <span className="svc-art__platform" />
          <span className="svc-art__globe">
            <svg viewBox="0 0 200 200">
              <circle cx="100" cy="100" r="96" />
              <ellipse cx="100" cy="100" rx="42" ry="96" />
              <ellipse cx="100" cy="100" rx="80" ry="96" />
              <path d="M8 70h184M4 100h192M8 130h184" />
            </svg>
            <span className="svc-art__pin svc-art__pin--a"><Icon name="pin" size={20} /></span>
            <span className="svc-art__pin svc-art__pin--b"><Icon name="pin" size={16} /></span>
          </span>
          <span className="svc-art__orbit" />
          <span className="svc-art__plane"><Icon name="plane" size={26} /></span>
          <span className="svc-art__cap"><Icon name="cap" size={56} /></span>
          <span className="svc-art__books"><i /><i /><i /></span>

          <div key={current.id} className="svc-art__card">
            <div className="svc-art__card-head">
              <span className="svc-art__card-icon"><Icon name={current.icon} size={22} /></span>
              <span>
                <small>{current.visual.label}</small>
                <b>{current.visual.title}</b>
              </span>
            </div>
            <span className="svc-art__lines"><i /><i /><i /></span>
            <span className="svc-art__status"><Icon name="check" size={16} />{current.visual.status}</span>
          </div>
          <span key={`${current.id}-chip`} className="svc-art__chip"><Icon name="spark" size={16} />{current.visual.chip}</span>
        </div>

        <ul className="svc__trust" aria-label="Why students choose GAC">
          {head.trust.map((t) => (
            <li key={t.label}>
              <Icon name={t.icon} size={30} />
              <span>{t.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
