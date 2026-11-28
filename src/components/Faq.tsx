import { faqs } from "@/lib/content";
import { Icon } from "./Icon";
import { ButtonLink } from "./ui";

// Native <details> keeps every answer in server-rendered HTML (good for AEO) with zero JS.
export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="px-6 py-28">
      <div className="mx-auto grid max-w-[1240px] items-start gap-14 grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <div className="reveal flex flex-col gap-4.5 lg:sticky lg:top-28">
          <span className="eyebrow">FAQ</span>
          <h2 id="faq-title" className="text-[clamp(32px,3.6vw,48px)] font-extrabold leading-[1.1] text-navy">
            Studying abroad from Bangladesh: your questions answered.
          </h2>
          <p className="text-[17px] text-muted">Can&rsquo;t find your answer? Talk to a counsellor directly.</p>
          <ButtonLink href="#match" className="self-start">Ask a counsellor</ButtonLink>
        </div>
        <div className="reveal flex flex-col gap-3">
          {faqs.map((f, i) => (
            <details key={f.q} open={i === 0} className="group rounded-[20px] border border-line bg-white transition-colors open:border-[#B9CDF2] open:bg-mist">
              <summary className="flex cursor-pointer items-center justify-between gap-4 px-6 py-5.5 text-navy">
                <h3 className="text-[17px] font-bold">{f.q}</h3>
                <span className="faq-chevron flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ice text-brand transition">
                  <Icon name="chevron" size={18} />
                </span>
              </summary>
              <p className="px-6 pb-5.5 text-body">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
