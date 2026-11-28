import { services } from "@/lib/content";
import { Icon } from "./Icon";

export function Services() {
  const [featured, ...rest] = services;
  return (
    <section id="services" aria-labelledby="services-title" className="bg-mist px-6 py-28">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-12">
        <div className="reveal flex flex-wrap items-end justify-between gap-6">
          <div className="flex max-w-2xl flex-col gap-4">
            <span className="eyebrow bg-white!">Our services</span>
            <h2 id="services-title" className="text-[clamp(32px,3.6vw,48px)] font-extrabold leading-[1.1] text-navy">
              Everything between &ldquo;I want to study abroad&rdquo; and take-off.
            </h2>
          </div>
          <p className="max-w-[400px] text-[17px] text-muted">Use us end to end, or pick the help you need. Every service is handled in-house by the GAC team.</p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <article id={featured.id} className="lift reveal relative flex min-h-[320px] flex-col justify-between gap-10 overflow-hidden rounded-[28px] bg-brand p-10 text-white md:col-span-2">
            <div aria-hidden className="absolute -bottom-16 -right-16 h-64 w-64 rounded-full border-[1.5px] border-dashed border-[#6F9BEA]" />
            <div className="flex items-center justify-between gap-4">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-brand"><Icon name={featured.icon} size={28} /></span>
              <span className="rounded-full bg-gold px-3 py-1.5 text-[13px] font-bold text-navy">Core service</span>
            </div>
            <div className="relative flex max-w-[560px] flex-col gap-3">
              <h3 className="text-[30px] font-extrabold leading-tight">{featured.title}</h3>
              <p className="text-[17px] text-[#D6E2FA]">{featured.summary}</p>
              <ul className="mt-1 flex flex-wrap gap-2">
                {featured.points.map((p) => (
                  <li key={p} className="rounded-full bg-white/12 px-3 py-1 text-sm font-medium">{p}</li>
                ))}
              </ul>
              <a href="#match" className="group mt-2 inline-flex items-center gap-2 self-start border-b-2 border-gold pb-0.5 font-semibold text-white">
                Get matched <Icon name="arrow" size={18} className="nudge" />
              </a>
            </div>
          </article>

          {rest.map((s, i) => (
            <article id={s.id} key={s.id} className={`lift reveal flex flex-col gap-4 rounded-[28px] border border-line bg-white p-8 ${i === rest.length - 1 ? "md:col-span-2 lg:col-span-1" : ""}`}>
              <span className="flex h-13 w-13 items-center justify-center rounded-2xl bg-ice text-brand"><Icon name={s.icon} size={26} /></span>
              <div className="flex flex-1 flex-col gap-2">
                <span className="text-[13px] font-bold text-muted">0{i + 1}</span>
                <h3 className="text-[22px] font-bold text-navy">{s.title}</h3>
                <p className="text-base text-muted">{s.summary}</p>
              </div>
              {i === rest.length - 1 && (
                <a href="#match" className="group inline-flex min-h-12 items-center gap-2 self-start rounded-full bg-brand px-5 py-3 text-[15px] font-semibold text-white hover:bg-brand-dark">
                  Talk to us <Icon name="arrow" size={18} className="nudge" />
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
