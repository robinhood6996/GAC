import { Icon } from "./Icon";
import { LeadForm } from "./LeadForm";

/* Match: the booking. Head and promises held beside the form, on the navy field. */
/* `destination` preselects a country (its form name); `source` tags the lead with the page it came from. */
export function Match({ destination, source = "page", title = "Get your university shortlist." }: { destination?: string; source?: string; title?: string }) {
  return (
    <section id="match" aria-labelledby="match-title" className="section band">
      <div className="container grid12 match">
        <div className="match__text">
          <h2 id="match-title">{title}</h2>
          <p className="lead">
            Answer three quick questions and a GAC counsellor will send you a personal university shortlist within one working day.
          </p>
          <ul className="ticks">
            {["No obligation to sign up", "Shortlist based on your real profile", "Visa, bank and document advice included"].map((t) => (
              <li key={t}><Icon name="check" size={20} />{t}</li>
            ))}
          </ul>
        </div>
        <div className="match__form">
          <LeadForm source={source} initialDestinations={destination ? [destination] : undefined} />
        </div>
      </div>
    </section>
  );
}
