"use client";

import { useState } from "react";
import { steps } from "@/lib/content";
import { Icon } from "./Icon";
import { SectionHeading } from "./ui";

export function Process() {
  const [active, setActive] = useState(0);
  const cur = steps[active];
  const last = steps.length - 1;

  return (
    <section id="process" aria-labelledby="process-title" className="px-6 py-28">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-12">
        <SectionHeading
          center
          id="process-title"
          eyebrow="How it works"
          title="Six clear steps from first chat to campus."
          intro="Tap a step to see exactly what we handle for you."
        />

        <div className="reveal relative">
          <div aria-hidden className="absolute left-[8%] right-[8%] top-[27px] hidden h-1 rounded bg-[#E3EAF7] md:block">
            <div className="h-full rounded bg-brand transition-[width] duration-500" style={{ width: `${(active / last) * 100}%` }} />
          </div>
          <div role="tablist" aria-label="Process steps" className="relative grid grid-cols-3 gap-4 md:grid-cols-6">
            {steps.map((s, i) => {
              const done = i <= active;
              return (
                <button
                  key={s.title}
                  type="button"
                  role="tab"
                  id={`step-tab-${i}`}
                  aria-selected={i === active}
                  aria-controls="step-panel"
                  onClick={() => setActive(i)}
                  className="flex flex-col items-center gap-3.5 text-center transition hover:-translate-y-0.5"
                >
                  <span
                    className={`flex h-[58px] w-[58px] items-center justify-center rounded-full border-[3px] font-display text-lg font-extrabold shadow-[0_0_0_6px_#fff] transition-colors ${
                      done ? "border-brand bg-brand text-white" : "border-line-strong bg-white text-muted"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <span className={`font-display text-base font-bold leading-snug ${i === active ? "text-brand" : "text-navy"}`}>{s.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div id="step-panel" role="tabpanel" aria-labelledby={`step-tab-${active}`} className="reveal grid overflow-hidden rounded-[32px] bg-navy grid-cols-[minmax(0,1fr)] lg:grid-cols-2">
          <div key={active} className="flex animate-fade-up flex-col gap-4 p-12 text-white">
            <span className="text-sm font-bold uppercase tracking-[0.08em] text-gold">Step {active + 1} of {steps.length}</span>
            <h3 className="text-[34px] font-extrabold leading-tight">{cur.title}</h3>
            <p className="text-[17px] text-[#D6E2FA]">{cur.body}</p>
            <div className="flex gap-3 pt-2">
              <button type="button" aria-label="Previous step" disabled={active === 0} onClick={() => setActive((a) => Math.max(0, a - 1))}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-[#3E66B8] text-white transition hover:bg-white/10 disabled:opacity-40">
                <Icon name="left" />
              </button>
              <button type="button" aria-label="Next step" disabled={active === last} onClick={() => setActive((a) => Math.min(last, a + 1))}
                className="flex h-12 w-12 items-center justify-center rounded-full bg-gold text-navy transition hover:bg-gold-soft disabled:opacity-40">
                <Icon name="right" />
              </button>
            </div>
          </div>
          <div className="flex flex-col justify-center gap-3.5 bg-navy-2 p-12">
            <span className="text-sm font-semibold text-[#C6D3EE]">What GAC handles</span>
            <ul className="flex flex-col gap-3.5">
              {cur.items.map((it) => (
                <li key={`${active}-${it}`} className="flex animate-fade-up items-start gap-3.5 rounded-2xl bg-navy px-4.5 py-4 text-white">
                  <span className="mt-px flex h-6.5 w-6.5 items-center justify-center rounded-full bg-gold text-navy"><Icon name="check" size={14} /></span>
                  {it}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Full step list stays in the HTML for crawlers and no-JS readers. */}
        <ol className="sr-only">
          {steps.map((s) => <li key={s.title}>{s.title}: {s.body}</li>)}
        </ol>
      </div>
    </section>
  );
}
