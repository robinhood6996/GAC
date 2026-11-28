import { stats } from "@/lib/content";
import { site } from "@/lib/site";
import { Icon } from "./Icon";
import { ButtonLink } from "./ui";

const matches = [
  { name: "Research university · UK", pct: 96, color: "bg-brand", delay: "[animation-delay:.7s]" },
  { name: "Public university · Canada", pct: 91, color: "bg-sky", delay: "[animation-delay:.9s]" },
  { name: "Technical university · Germany", pct: 88, color: "bg-sky-soft", delay: "[animation-delay:1.1s]" },
];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-mist">
      <div aria-hidden className="dot-grid absolute inset-0 opacity-70" />
      <div aria-hidden className="absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-sky/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-[1240px] items-center gap-14 px-6 pb-24 pt-16 grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:pt-20">
        <div className="flex flex-col gap-7">
          <span className="inline-flex animate-fade-up items-center gap-2.5 self-start rounded-full border border-[#D5E1F6] bg-white py-2 pl-2.5 pr-4 text-sm font-semibold text-brand">
            <span className="h-2.5 w-2.5 animate-pulse-ring rounded-full bg-green-500" />
            Admissions open for {site.nextIntake}
          </span>

          <h1 id="hero-title" className="animate-fade-up text-[clamp(38px,4.4vw,62px)] font-extrabold leading-[1.04] text-navy [animation-delay:.08s]">
            Study abroad from Bangladesh, <span className="text-sky">matched to you.</span>
          </h1>

          <p id="hero-summary" className="max-w-[560px] animate-fade-up text-[19px] text-body [animation-delay:.18s]">
            GAC is a Dhaka-based study abroad consultancy. We match your grades, goals and budget with universities around the world, then
            handle admission, student visa, bank solvency, documents and visa fee payment until you board the plane.
          </p>

          <div className="flex animate-fade-up flex-wrap gap-3.5 [animation-delay:.3s]">
            <ButtonLink href="#match">Find my university</ButtonLink>
            <ButtonLink href="#process" variant="ghost">See how it works</ButtonLink>
          </div>

          <ul className="flex animate-fade-up flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-body [animation-delay:.38s]">
            {["Free first consultation", "One counsellor, start to finish", "16+ destinations"].map((t) => (
              <li key={t} className="inline-flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand text-white"><Icon name="check" size={12} /></span>
                {t}
              </li>
            ))}
          </ul>

          <dl className="grid max-w-[560px] animate-fade-up grid-cols-3 gap-4 border-t border-[#D5E1F6] [animation-delay:.45s]">
            {stats.map((s) => (
              <div key={s.label} className="pt-4">
                <dd className="font-display text-2xl font-extrabold text-navy sm:text-[30px]">{s.value}</dd>
                <dt className="text-sm text-muted">{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>

        {/* Visual */}
        <div aria-hidden className="relative mx-auto aspect-square w-full max-w-[560px] animate-fade-up [animation-delay:.18s]">
          <div className="absolute left-[8%] top-[6%] aspect-square w-[84%] rounded-full bg-gradient-to-br from-brand to-navy" />
          <div className="absolute left-[2%] top-0 aspect-square w-[96%] animate-spin-slow rounded-full border-[1.5px] border-dashed border-[#9DB9EE]">
            <span className="absolute -left-[7px] top-1/2 h-3.5 w-3.5 rounded-full border-[3px] border-white bg-gold" />
          </div>
          <svg viewBox="0 0 560 560" className="absolute inset-0 h-full w-full overflow-visible">
            <path className="dash-path" d="M40 470 C 140 300, 360 420, 520 110" />
          </svg>
          <div className="absolute right-[2%] top-[13%] flex h-13 w-13 animate-fly items-center justify-center rounded-full bg-white text-brand shadow-lg">
            <Icon name="plane" size={26} />
          </div>

          <div className="absolute left-1/2 top-[52%] flex w-[min(380px,88%)] -translate-x-1/2 -translate-y-1/2 flex-col gap-4 rounded-3xl bg-white p-6 shadow-[0_40px_80px_-30px_rgba(10,42,107,.55)]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-ice text-brand"><Icon name="target" size={20} /></span>
                <span className="font-display font-bold text-navy">GAC Match</span>
              </div>
              <span className="rounded-full bg-green-100 px-2.5 py-1 text-xs font-semibold text-green-700">3 strong fits</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {["Master's", "CGPA 3.6", "IELTS 7.0", "Data Science"].map((t) => (
                <span key={t} className="rounded-lg bg-[#F1F5FC] px-2.5 py-1 text-xs font-medium text-[#24345C]">{t}</span>
              ))}
            </div>
            <div className="flex flex-col gap-3.5">
              {matches.map((m) => (
                <div key={m.name} className="flex flex-col gap-1.5">
                  <div className="flex justify-between text-sm"><span className="font-semibold text-ink">{m.name}</span><span className="font-bold text-brand">{m.pct}%</span></div>
                  <div className="h-2 overflow-hidden rounded-full bg-ice">
                    <div className={`h-full origin-left animate-grow rounded-full ${m.color} ${m.delay}`} style={{ width: `${m.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="absolute left-0 top-[12%] flex animate-bob items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-[0_18px_40px_-18px_rgba(10,42,107,.45)]">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-green-100 text-green-700"><Icon name="check" size={18} /></span>
            <span className="flex flex-col leading-tight"><span className="text-sm font-bold text-ink">Visa approved</span><span className="text-xs text-muted">Student visa · UK</span></span>
          </div>
          <div className="absolute bottom-[6%] right-0 flex animate-bob items-center gap-3 rounded-2xl bg-navy px-4 py-3 text-white shadow-[0_18px_40px_-18px_rgba(10,42,107,.6)] [animation-delay:-2.5s]">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold text-navy"><Icon name="cap" size={18} /></span>
            <span className="flex flex-col leading-tight"><span className="text-sm font-bold">Offer letter received</span><span className="text-xs text-[#C6D3EE]">Unconditional offer</span></span>
          </div>
        </div>
      </div>
    </section>
  );
}
