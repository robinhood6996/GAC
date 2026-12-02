import { getStats } from "@/lib/data";
import Link from "next/link";
import { Destinations } from "./Destinations";

/*
 * Where students go: the destination index and the outcome figures.
 * The figures are DUMMY values from content.ts (demo: true) until GAC supplies real ones.
 * Student stories return here once there are real ones, with names and permission.
 */
export async function Stories() {
  const stats = await getStats();
  const figures = stats.filter((s) => s.label !== "Study destinations");
  return (
    <section id="stories" aria-labelledby="stories-title" className="section band">
      <div className="container grid12 dest">
        <div className="dest__head">
          <h2 id="stories-title">We place students in 18 countries.</h2>
          <p className="lead">Compare universities across all of them, not just the one a consultant prefers.</p>
          <Link href="/destinations" className="btn btn--quiet">Explore destinations</Link>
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
