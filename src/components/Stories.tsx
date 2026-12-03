import Link from "next/link";
import { getContent, getStats, getTokens } from "@/lib/data";
import { fill } from "@/lib/site-content";
import { Destinations } from "./Destinations";

/*
 * Where students go: the destination index and the outcome figures.
 * The heading already states the destination count, so a figure about destinations is left out here.
 * Student stories return here once there are real ones, with names and permission.
 */
export async function Stories() {
  const [stats, sec, tokens] = await Promise.all([getStats(), getContent("homeSections"), getTokens()]);
  const figures = stats.filter((s) => !/destination|countr/i.test(s.label));
  return (
    <section id="stories" aria-labelledby="stories-title" className="section band">
      <div className="container grid12 dest">
        <div className="dest__head">
          <h2 id="stories-title">{fill(sec.storiesTitle, tokens)}</h2>
          <p className="lead">{fill(sec.storiesLead, tokens)}</p>
          <Link href="/destinations" className="btn btn--quiet">{sec.storiesButton}</Link>
        </div>
        <dl className="dest__figures">
          {figures.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
        <Destinations />
      </div>
    </section>
  );
}
