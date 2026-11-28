"use client";

import { useState } from "react";
import { stories } from "@/lib/content";
import { Icon } from "./Icon";

export function Stories() {
  const [i, setI] = useState(0);
  const n = stories.length;
  const s = stories[i];

  return (
    <section id="stories" aria-labelledby="stories-title" aria-roledescription="carousel" className="px-6 py-28">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-12">
        <div className="reveal flex flex-wrap items-end justify-between gap-6">
          <div className="flex max-w-2xl flex-col gap-4">
            <span className="eyebrow">Success stories</span>
            <h2 id="stories-title" className="text-[clamp(32px,3.6vw,48px)] font-extrabold leading-[1.1] text-navy">Students who found their fit.</h2>
          </div>
          <div className="flex gap-3">
            <button type="button" aria-label="Previous story" onClick={() => setI((x) => (x - 1 + n) % n)}
              className="flex h-13 w-13 items-center justify-center rounded-full border border-line-strong bg-white text-navy transition hover:-translate-y-0.5">
              <Icon name="left" size={22} />
            </button>
            <button type="button" aria-label="Next story" onClick={() => setI((x) => (x + 1) % n)}
              className="flex h-13 w-13 items-center justify-center rounded-full bg-brand text-white transition hover:-translate-y-0.5 hover:bg-brand-dark">
              <Icon name="right" size={22} />
            </button>
          </div>
        </div>

        <div className="reveal grid gap-5 grid-cols-[minmax(0,1fr)] lg:grid-cols-2" aria-live="polite">
          <figure key={`q-${i}`} className="flex animate-fade-up flex-col gap-7 rounded-[32px] bg-navy p-11 text-white">
            <Icon name="quote" size={44} className="text-gold" />
            <blockquote className="font-display text-2xl font-semibold leading-relaxed">
              [Add the student&rsquo;s own words here: how GAC helped them choose the right university and get their visa.]
            </blockquote>
            <figcaption className="mt-auto flex items-center gap-4">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gold font-display text-lg font-extrabold text-navy">{s.initials}</span>
              <span className="flex flex-col leading-snug"><span className="text-[17px] font-bold">{s.name}</span><span className="text-sm text-[#C6D3EE]">{s.program}</span></span>
            </figcaption>
          </figure>

          <div key={`d-${i}`} className="flex animate-fade-up flex-col gap-5.5 rounded-[32px] bg-mist p-11">
            <span className="text-sm font-semibold text-muted">Their journey with GAC</span>
            <dl className="grid grid-cols-2 gap-3.5">
              {[["University", s.uni], ["Destination", s.dest], ["Intake", s.intake], ["Outcome", "Visa approved"]].map(([k, v]) => (
                <div key={k} className="rounded-[18px] bg-white p-4.5">
                  <dt className="text-[13px] text-muted">{k}</dt>
                  <dd className={`font-display text-[17px] font-bold ${k === "Outcome" ? "text-green-700" : "text-navy"}`}>{v}</dd>
                </div>
              ))}
            </dl>
            <ul className="flex flex-wrap gap-2">
              {s.services.map((sv) => (
                <li key={sv} className="rounded-full border border-[#D5E1F6] bg-white px-3 py-1.5 text-[13px] font-semibold text-brand">{sv}</li>
              ))}
            </ul>
            <div className="mt-auto flex gap-2" role="tablist" aria-label="Choose a story">
              {stories.map((_, d) => (
                <button key={d} type="button" role="tab" aria-selected={d === i} aria-label={`Story ${d + 1}`} onClick={() => setI(d)}
                  className={`h-2.5 rounded-full transition-all ${d === i ? "w-9 bg-brand" : "w-2.5 bg-line-strong"}`} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
