"use client";

import { useActionState, useState } from "react";
import { submitLead, type LeadState } from "@/app/actions";
import { formDestinations, studyLevels } from "@/lib/content";
import { Icon } from "./Icon";

const chip = (on: boolean) =>
  `min-h-11 rounded-full border px-4 py-2.5 text-sm font-semibold transition hover:-translate-y-px ${
    on ? "border-brand bg-brand text-white" : "border-line-strong bg-white text-ink"
  }`;

const input =
  "min-h-12 rounded-xl border border-line-strong px-3.5 text-[15px] text-ink outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/15";

export function LeadForm() {
  const [state, action, pending] = useActionState<LeadState, FormData>(submitLead, { ok: false });
  const [level, setLevel] = useState("Master's");
  const [dests, setDests] = useState<string[]>(["United Kingdom", "Canada"]);
  const [reset, setReset] = useState(0);

  const toggle = (d: string) => setDests((x) => (x.includes(d) ? x.filter((y) => y !== d) : [...x, d]));

  if (state.ok && reset === 0) {
    return (
      <div className="flex animate-fade-up flex-col items-center gap-4.5 px-2 py-10 text-center" role="status">
        <span className="flex h-19 w-19 animate-pulse-ring items-center justify-center rounded-full bg-green-500 text-white"><Icon name="check" size={38} /></span>
        <h3 className="text-[28px] font-extrabold text-navy">You&rsquo;re on your way.</h3>
        <p className="max-w-[380px] text-muted">
          A GAC counsellor will contact you with your {state.level} shortlist for {state.destinations?.length ? state.destinations.join(", ") : "your chosen destinations"}.
        </p>
        <button type="button" onClick={() => setReset(1)} className="min-h-11 rounded-full border border-line-strong px-5 py-2.5 font-semibold text-navy">
          Start again
        </button>
      </div>
    );
  }

  return (
    <form action={(fd) => { setReset(0); return action(fd); }} className="flex flex-col gap-6.5" noValidate>
      <fieldset className="flex flex-col gap-3">
        <legend className="mb-3 font-display font-bold text-navy">1. What do you want to study?</legend>
        <input type="hidden" name="level" value={level} />
        <div className="flex flex-wrap gap-2">
          {studyLevels.map((l) => (
            <button key={l} type="button" aria-pressed={level === l} onClick={() => setLevel(l)} className={chip(level === l)}>{l}</button>
          ))}
        </div>
      </fieldset>

      <fieldset className="flex flex-col gap-3">
        <legend className="mb-3 font-display font-bold text-navy">
          2. Where would you like to go? <span className="font-sans text-sm font-medium text-muted">(pick any)</span>
        </legend>
        {dests.map((d) => <input key={d} type="hidden" name="destinations" value={d} />)}
        <div className="flex flex-wrap gap-2">
          {formDestinations.map((d) => (
            <button key={d} type="button" aria-pressed={dests.includes(d)} onClick={() => toggle(d)} className={chip(dests.includes(d))}>{d}</button>
          ))}
        </div>
      </fieldset>

      <fieldset className="flex flex-col gap-3">
        <legend className="mb-3 font-display font-bold text-navy">3. How can we reach you?</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="flex flex-col gap-1.5 text-sm font-medium text-[#24345C]">
            Full name
            <input name="name" type="text" autoComplete="name" required placeholder="Your name" className={input} />
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-medium text-[#24345C]">
            Phone / WhatsApp
            <input name="phone" type="tel" autoComplete="tel" inputMode="tel" required placeholder="+880 1XXX-XXXXXX" className={input} />
          </label>
        </div>
      </fieldset>

      {state.error && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{state.error}</p>}

      <button type="submit" disabled={pending}
        className="group flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-brand text-base font-bold text-white transition hover:-translate-y-0.5 hover:bg-brand-dark disabled:opacity-60">
        {pending ? "Sending…" : "Get my university shortlist"}
        <Icon name="arrow" size={18} className="nudge" />
      </button>
      <p className="text-center text-xs text-muted">We only use your details to contact you about your study plans.</p>
    </form>
  );
}
