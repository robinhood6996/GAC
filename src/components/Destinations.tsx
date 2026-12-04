import Link from "next/link";
import { getDestinationIndex } from "@/lib/data";
import { Flag } from "./Flag";

/* Every destination as an index, each with its flag: country pages link to their guide. */
export async function Destinations() {
  const index = await getDestinationIndex();
  return (
    <ul className="dest__index" aria-label="Study destinations">
      {index.map((d) => (
        <li key={`${d.code}-${d.name}`}>
          <span className="dest__flag"><Flag code={d.code} height={20} /></span>
          {d.href ? <Link href={d.href} className="dest__link">{d.name}</Link> : d.name}
        </li>
      ))}
    </ul>
  );
}
