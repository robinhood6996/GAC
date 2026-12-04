import Image from "next/image";
import { getContent } from "@/lib/data";

/* About: a split. The text on six columns, the office on five. */
export async function About() {
  const a = await getContent("about");
  return (
    <section id="about" aria-labelledby="about-title" className="section pt-14 lg:pt-20">
      <div className="container grid12 about">
        <div className="about__text">
          <h2 id="about-title">{a.title}</h2>
          <p className="lead">{a.lead}</p>
          {a.quote && <blockquote className="about__quote">&ldquo;{a.quote}&rdquo;</blockquote>}
          <dl className="about__dl">
            <div>
              <dt>Our mission</dt>
              <dd>{a.mission}</dd>
            </div>
            <div>
              <dt>Our promise</dt>
              <dd>{a.promise}</dd>
            </div>
          </dl>
        </div>

        {a.photo && (
          <figure className="photo about__photo" data-slot="office">
            <Image src={a.photo} alt={a.photoAlt} fill sizes="(min-width: 64rem) 40vw, 100vw" style={{ objectFit: "cover", objectPosition: "50% 50%" }} />
          </figure>
        )}
      </div>
    </section>
  );
}
