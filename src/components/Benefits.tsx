import { benefits } from "@/lib/content";
import { Icon } from "./Icon";
import { SectionHeading } from "./ui";

export function Benefits() {
  return (
    <section aria-labelledby="benefits-title" className="bg-mist px-6 py-28">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-12">
        <SectionHeading dark id="benefits-title" eyebrow="Why GAC" title="The benefits of one team, start to finish." />
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b) => (
            <li key={b.title} className="lift reveal flex items-start gap-4.5 rounded-3xl bg-white p-7.5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] bg-brand text-white"><Icon name={b.icon} size={24} /></span>
              <div className="flex flex-col gap-1.5">
                <h3 className="text-[19px] font-bold text-navy">{b.title}</h3>
                <p className="text-[15px] text-muted">{b.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
