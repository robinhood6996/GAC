import { getContent, getFormOptions } from "@/lib/data";
import { Icon } from "./Icon";
import { LeadForm } from "./LeadForm";

/* Match: the booking. Head and promises held beside the form, on the navy field. */
/* `destination` preselects a country (its form name); `source` tags the lead with the page it came from. */
export async function Match({ destination, source = "page", title }: { destination?: string; source?: string; title?: string }) {
  const [form, options] = await Promise.all([getContent("leadForm"), getFormOptions()]);
  return (
    <section id="match" aria-labelledby="match-title" className="section band">
      <div className="container grid12 match">
        <div className="match__text">
          <h2 id="match-title">{title ?? form.matchTitle}</h2>
          <p className="lead">{form.matchLead}</p>
          <ul className="ticks">
            {form.matchTicks.map((t) => (
              <li key={t}><Icon name="check" size={20} />{t}</li>
            ))}
          </ul>
        </div>
        <div className="match__form">
          <LeadForm options={options} source={source} initialDestinations={destination ? [destination] : undefined} />
        </div>
      </div>
    </section>
  );
}
