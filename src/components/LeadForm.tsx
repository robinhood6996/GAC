"use client";

import { useActionState, useState } from "react";
import { submitLead, type LeadState } from "@/app/actions";
import type { FormOptions } from "@/lib/data";
import { Flag } from "./Flag";
import { Icon } from "./Icon";

/** `source` records where the lead came from (page or popup); `initialDestinations` preselects countries. */
export function LeadForm({ options, source = "page", initialDestinations }: { options: FormOptions; source?: string; initialDestinations?: string[] }) {
  const [state, action, pending] = useActionState<LeadState, FormData>(submitLead, { ok: false });
  const [level, setLevel] = useState(options.defaultLevel);
  const [dests, setDests] = useState<string[]>(initialDestinations ?? options.defaultDestinations);
  const [reset, setReset] = useState(0);

  const toggle = (d: string) => setDests((x) => (x.includes(d) ? x.filter((y) => y !== d) : [...x, d]));

  if (state.ok && reset === 0) {
    return (
      <div className="form-done" role="status">
        <Icon name="check" size={32} />
        <h3>You&rsquo;re on your way.</h3>
        <p>
          A GAC counsellor will contact you with your {state.level} shortlist for {state.destinations?.length ? state.destinations.join(", ") : "your chosen destinations"}.
        </p>
        <button type="button" onClick={() => setReset(1)} className="btn btn--quiet">
          Start again
        </button>
      </div>
    );
  }

  return (
    <form action={(fd) => { setReset(0); return action(fd); }} className="lead-form" noValidate>
      <input type="hidden" name="source" value={source} />
      <fieldset>
        <legend>1. What do you want to study?</legend>
        <input type="hidden" name="level" value={level} />
        <div className="chips">
          {options.levels.map((l) => (
            <button key={l} type="button" aria-pressed={level === l} onClick={() => setLevel(l)} className="chip">{l}</button>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend>
          2. Where would you like to go? <small>(pick any)</small>
        </legend>
        {dests.map((d) => <input key={d} type="hidden" name="destinations" value={d} />)}
        <div className="chips">
          {options.destinations.map((d) => (
            <button key={d.name} type="button" aria-pressed={dests.includes(d.name)} onClick={() => toggle(d.name)} className="chip">
              {d.flag && <Flag code={d.flag} height={14} />}
              {d.name}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend>3. How can we reach you?</legend>
        <div className="fields">
          <label className="field">
            Full name
            <input name="name" type="text" autoComplete="name" required placeholder="Your name" />
          </label>
          <label className="field">
            Phone or WhatsApp
            <input name="phone" type="tel" autoComplete="tel" inputMode="tel" required placeholder="+880 1XXX-XXXXXX" />
          </label>
          <label className="field field--wide">
            Email <span className="field__hint">(optional, we send you a copy)</span>
            <input name="email" type="email" autoComplete="email" inputMode="email" placeholder="you@example.com" />
          </label>
          <label className="hp" aria-hidden="true">
            Company
            <input name="company" type="text" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
      </fieldset>

      {state.error && <p role="alert" className="form-error">{state.error}</p>}

      <button type="submit" disabled={pending} aria-busy={pending} className="btn btn--block">
        {pending ? "Sending…" : "Get my shortlist"}
      </button>
      <p className="form-note">We only use your details to contact you about your study plans.</p>
    </form>
  );
}
