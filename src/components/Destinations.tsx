import { destinations } from "@/lib/content";

export function Destinations() {
  const loop = [...destinations, ...destinations];
  return (
    <section aria-labelledby="destinations-title" className="overflow-hidden border-y border-line bg-white py-5">
      <div className="flex items-center gap-6">
        <h2 id="destinations-title" className="shrink-0 pl-6 font-display text-sm font-bold uppercase tracking-[0.08em] text-muted">
          We place students in
        </h2>
        {/* Screen readers and crawlers get a plain list; the marquee is decorative. */}
        <ul className="sr-only">
          {destinations.map((d) => <li key={d.code}>{d.name}</li>)}
        </ul>
        <div aria-hidden className="min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
          <div className="flex w-max animate-marquee gap-3.5 hover:[animation-play-state:paused]">
            {loop.map((d, i) => (
              <span key={`${d.code}-${i}`} className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-full border border-line bg-mist py-2 pl-2 pr-4">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand font-display text-[11px] font-bold text-white">{d.code}</span>
                <span className="text-[15px] font-semibold text-navy">{d.name}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
