import { site } from "@/lib/site";

const facts = [
  { value: site.foundingYear || "[Year]", label: "Founded in Dhaka" },
  { value: "[XXX+]", label: "Partner universities" },
  { value: "[X,000+]", label: "Visas processed" },
  { value: "[XX]", label: "Expert counsellors" },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="px-6 py-28">
      <div className="mx-auto grid max-w-[1240px] items-center gap-16 grid-cols-[minmax(0,1fr)] lg:grid-cols-2">
        <div className="reveal flex flex-col gap-5">
          <span className="eyebrow">About GAC</span>
          <h2 id="about-title" className="text-[clamp(32px,3.6vw,48px)] font-extrabold leading-[1.1] text-navy">Matchmaking, not guesswork.</h2>
          <p className="text-lg text-body">
            Global Admissions Consultancy (GAC) helps students in Bangladesh find the university that genuinely fits them. We start with your
            qualifications, goals and budget, compare them against universities worldwide, and shortlist the places where you are most likely
            to get in and do well.
          </p>
          <p className="text-lg text-body">
            From there, one team carries your file through admission, student visa, bank support, documents and visa fee payment, so nothing
            falls between the cracks.
          </p>
          <div className="grid gap-4 pt-2 sm:grid-cols-2">
            <div className="rounded-[18px] border border-line p-5">
              <h3 className="text-[17px] font-bold text-navy">Our mission</h3>
              <p className="mt-1.5 text-[15px] text-muted">Put every student in the right university, with a clear and honest path to get there.</p>
            </div>
            <div className="rounded-[18px] border border-line p-5">
              <h3 className="text-[17px] font-bold text-navy">Our promise</h3>
              <p className="mt-1.5 text-[15px] text-muted">One counsellor who knows your file, from first meeting to departure day.</p>
            </div>
          </div>
        </div>

        <div className="reveal relative flex flex-col gap-8 overflow-hidden rounded-[32px] bg-navy p-11 text-white">
          <div aria-hidden className="absolute -right-20 -top-20 h-72 w-72 rounded-full border-[1.5px] border-dashed border-[#3E66B8]" />
          <div aria-hidden className="absolute -right-5 -top-5 h-40 w-40 rounded-full bg-brand" />
          <blockquote className="relative max-w-[420px] font-display text-[26px] font-bold leading-snug">
            &ldquo;We don&rsquo;t ask where you want to apply. We find out where you belong.&rdquo;
          </blockquote>
          <dl className="relative grid grid-cols-2 gap-px overflow-hidden rounded-[20px] bg-[#23448A]">
            {facts.map((f) => (
              <div key={f.label} className="bg-navy-2 p-5">
                <dd className="font-display text-[32px] font-extrabold text-gold">{f.value}</dd>
                <dt className="text-sm text-[#C6D3EE]">{f.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
