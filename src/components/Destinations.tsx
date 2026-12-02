import Link from "next/link";
import { destinations } from "@/lib/content";
import { getCountries } from "@/lib/data";
import { countryPath } from "@/lib/destinations";
import { Flag } from "./Flag";

/* The eighteen destinations as an index, each with its flag. */
export async function Destinations() {
  const countries = await getCountries();
  const pages = new Map(countries.map((c) => [c.code, countryPath(c.slug)]));
  return (
    <ul className="dest__index" aria-label="Study destinations">
      {destinations.map((d) => (
        <li key={d.code}>
          <span className="dest__flag"><Flag code={d.code} height={20} /></span>
          {pages.get(d.code) ? <Link href={pages.get(d.code)!} className="dest__link">{d.name}</Link> : d.name}
        </li>
      ))}
    </ul>
  );
}
