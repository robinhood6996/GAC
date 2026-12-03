import { getContent } from "@/lib/data";

/* Benefits: rows beside a held head. */
export async function Benefits() {
  const b = await getContent("benefits");
  return (
    <section aria-labelledby="benefits-title" className="section">
      <div className="container grid12 benefits">
        <div className="benefits__head head-block">
          <h2 id="benefits-title">{b.title}</h2>
        </div>
        <ul className="benefits__rows">
          {b.items.map((x, i) => (
            <li key={i}>
              <h3>{x.title}</h3>
              <p>{x.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
