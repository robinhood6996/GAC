import { Icon } from "./Icon";
import { LeadForm } from "./LeadForm";

export function Match() {
  return (
    <section id="match" aria-labelledby="match-title" className="relative overflow-hidden bg-brand px-6 py-28">
      <div aria-hidden className="dot-grid-dark absolute inset-0" />
      <div className="relative mx-auto grid max-w-[1240px] items-start gap-14 grid-cols-[minmax(0,1fr)] lg:grid-cols-2">
        <div className="reveal flex flex-col gap-5.5 pt-4 text-white">
          <span className="eyebrow bg-gold! text-navy!">Free consultation</span>
          <h2 id="match-title" className="text-[clamp(34px,4vw,54px)] font-extrabold leading-[1.06]">
            Tell us about you. We&rsquo;ll find where you belong.
          </h2>
          <p className="max-w-[480px] text-lg text-[#D6E2FA]">
            Answer three quick questions and a GAC counsellor will send you a personal university shortlist within one working day.
          </p>
          <ul className="flex flex-col gap-3 pt-2">
            {["No obligation to sign up", "Shortlist based on your real profile", "Visa, bank and document advice included"].map((t) => (
              <li key={t} className="flex items-center gap-3">
                <span className="flex h-6.5 w-6.5 items-center justify-center rounded-full bg-white text-brand"><Icon name="check" size={14} /></span>
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="reveal rounded-[32px] bg-white p-7 shadow-[0_40px_80px_-30px_rgba(5,20,60,.6)] sm:p-10">
          <LeadForm />
        </div>
      </div>
    </section>
  );
}
