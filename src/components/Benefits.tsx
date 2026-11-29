import { benefits } from "@/lib/content";

/* Benefits: rows beside a held head. */
export function Benefits() {
  return (
    <section aria-labelledby="benefits-title" className="section">
      <div className="container grid12 benefits">
        <div className="benefits__head head-block">
          <h2 id="benefits-title">One counsellor from SSC to visa.</h2>
        </div>
        <ul className="benefits__rows">
          {benefits.map((b) => (
            <li key={b.title}>
              <h3>{b.title}</h3>
              <p>{b.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
