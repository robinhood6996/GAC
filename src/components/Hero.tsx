import Link from "next/link";
import { Fragment, type CSSProperties } from "react";
import { getContact, getContent, getStats } from "@/lib/data";
import { fill } from "@/lib/site-content";
import { CountUp } from "./CountUp";
import { Icon } from "./Icon";

/* Hero: restored to the original GAC HTML design (light mist field, GAC Match card, orbit and badges). */
const matches = [
  { name: "Research university · UK", pct: 96, color: "bg-brand", delay: "[animation-delay:.7s]" },
  { name: "Public university · Canada", pct: 91, color: "bg-sky", delay: "[animation-delay:.9s]" },
  { name: "Technical university · Germany", pct: 88, color: "bg-sky-soft", delay: "[animation-delay:1.1s]" },
];

/* Each word eases in, then floats on its own slow rhythm. */
function Words({ text, from }: { text: string; from: number }) {
  return text.split(/\s+/).filter(Boolean).map((w, i) => (
    <Fragment key={i}>
      {i > 0 && " "}
      <span aria-hidden className="hero-word" style={{ "--i": from + i } as CSSProperties}>{w}</span>
    </Fragment>
  ));
}

export async function Hero() {
  const [stats, contact, hero] = await Promise.all([getStats(), getContact(), getContent("home")]);
  const lead = hero.titleLead.trim();
  const leadWords = lead ? lead.split(/\s+/).length : 0;
  return (
    <section aria-labelledby="hero-title" className="hero-og relative overflow-hidden bg-mist">
      <div aria-hidden className="dot-grid absolute inset-0 opacity-70" />
      <div aria-hidden className="absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-sky/10 blur-3xl" />

      <div className="container relative grid items-center gap-14 pb-14 pt-14 grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-16 lg:pb-16 lg:pt-16">
        <div className="flex flex-col gap-8">
          <span className="inline-flex animate-fade-up items-center gap-2.5 self-start rounded-full border border-hero-line bg-white py-2.5 pl-3 pr-5 text-base font-semibold text-brand">
            <span className="h-3 w-3 animate-pulse-ring rounded-full bg-green-500" />
            {fill(hero.badge, { intake: contact.nextIntake })}
          </span>

          <h1 id="hero-title" aria-label={`${hero.titleLead} ${hero.titleAccent}`.trim()} className="hero-title text-[clamp(42px,4.5vw,80px)] font-extrabold leading-[1.04] text-navy">
            {lead && <Words text={lead} from={0} />}{" "}
            <span className="text-sky"><Words text={hero.titleAccent.trim()} from={leadWords} /></span>
          </h1>

          <p id="hero-summary" className="max-w-[640px] animate-fade-up text-[19px] leading-relaxed text-body lg:text-[22px] [animation-delay:.18s]">
            {hero.summary}
          </p>

          <div className="flex animate-fade-up flex-wrap gap-3.5 [animation-delay:.3s]">
            <Link
              href="#match"
              className="group inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-brand px-8 py-3 text-lg font-semibold text-white shadow-hero-cta transition-[background-color,transform] hover:-translate-y-0.5 hover:bg-brand-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-focus)]"
            >
              {hero.primaryCta}
              <Icon name="arrow" size={20} className="nudge" />
            </Link>
            <Link
              href="#process"
              className="inline-flex min-h-[52px] items-center justify-center rounded-full border border-line-strong bg-white px-8 py-3 text-lg font-semibold text-navy transition-[border-color,transform] hover:-translate-y-0.5 hover:border-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-focus)]"
            >
              {hero.secondaryCta}
            </Link>
          </div>

          <dl className="grid max-w-[640px] animate-fade-up grid-cols-3 gap-6 border-t border-hero-line [animation-delay:.45s]">
            {stats.map((s, i) => (
              <div key={s.label} className="flex flex-col-reverse gap-1 pt-5">
                <dt className="text-sm text-muted sm:text-base">{s.label}</dt>
                <dd className="font-display text-[24px] font-extrabold text-navy sm:text-[38px]"><CountUp value={s.value} delay={700 + i * 150} /></dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Visual */}
        <div aria-hidden className="relative mx-auto aspect-[4/5] w-full max-w-[640px] sm:aspect-square animate-fade-up [animation-delay:.18s]">
          <div className="absolute left-[8%] top-[16%] aspect-square w-[84%] sm:top-[6%] rounded-full bg-gradient-to-br from-brand to-navy" />
          <div className="absolute left-[2%] top-[11.5%] aspect-square w-[96%] sm:top-0 animate-spin-slow rounded-full border-[1.5px] border-dashed border-hero-orbit">
            <span className="absolute -left-[7px] top-1/2 h-3.5 w-3.5 rounded-full border-[3px] border-white bg-gold" />
          </div>
          <svg viewBox="0 0 560 560" className="absolute inset-0 h-full w-full overflow-visible">
            <path className="dash-path" d="M40 470 C 140 300, 360 420, 520 110" />
          </svg>
          <div className="absolute right-[2%] top-[13%] flex h-12 w-12 animate-fly sm:h-16 sm:w-16 items-center justify-center rounded-full bg-white text-brand shadow-lg">
            <Icon name="plane" size={30} />
          </div>

          <div className="absolute left-1/2 top-1/2 sm:top-[52%] flex w-[min(440px,90%)] -translate-x-1/2 -translate-y-1/2 flex-col gap-4 rounded-3xl bg-white p-5 sm:gap-5 sm:p-7 shadow-hero-card">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-ice text-brand sm:h-11 sm:w-11"><Icon name="target" size={22} /></span>
                <span className="font-display font-bold text-navy sm:text-lg">GAC Match</span>
              </div>
              <span className="rounded-full bg-green-100 whitespace-nowrap px-2.5 py-1 text-xs font-semibold text-green-700 sm:px-3 sm:text-sm">3 strong fits</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {["Master's", "CGPA 3.6", "IELTS 7.0", "Data Science"].map((t) => (
                <span key={t} className="rounded-lg bg-hero-chip px-2.5 py-1 text-xs font-medium sm:px-3 sm:py-1.5 sm:text-sm text-hero-chip-ink">{t}</span>
              ))}
            </div>
            <div className="flex flex-col gap-3.5 sm:gap-4">
              {matches.map((m) => (
                <div key={m.name} className="flex flex-col gap-1.5">
                  <div className="flex justify-between gap-2 text-sm sm:text-[15px]"><span className="font-semibold text-ink">{m.name}</span><span className="font-bold text-brand">{m.pct}%</span></div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-ice">
                    <div className={`h-full origin-left animate-grow rounded-full ${m.color} ${m.delay}`} style={{ width: `${m.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="absolute left-0 top-[1%] flex animate-bob sm:top-[12%] items-center gap-3 rounded-2xl bg-white px-4 py-3 sm:px-5 sm:py-3.5 shadow-hero-badge">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-green-100 sm:h-11 sm:w-11 text-green-700"><Icon name="check" size={22} /></span>
            <span className="flex flex-col leading-tight"><span className="text-sm font-bold text-ink sm:text-base">Visa approved</span><span className="text-xs text-muted sm:text-sm">Student visa · UK</span></span>
          </div>
          <div className="absolute bottom-[1%] right-0 flex animate-bob sm:bottom-[6%] items-center gap-3 rounded-2xl bg-navy px-4 py-3 text-white sm:px-5 sm:py-3.5 shadow-hero-badge-dark [animation-delay:-2.5s]">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold sm:h-11 sm:w-11 text-navy"><Icon name="cap" size={22} /></span>
            <span className="flex flex-col leading-tight"><span className="text-sm font-bold sm:text-base">Offer letter received</span><span className="text-xs text-hero-muted sm:text-sm">Unconditional offer</span></span>
          </div>
        </div>
      </div>
    </section>
  );
}
