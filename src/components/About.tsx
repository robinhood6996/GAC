import Image from "next/image";

/* About: a split. The text on six columns, the office on five. */
export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section pt-14 lg:pt-20">
      <div className="container grid12 about">
        <div className="about__text">
          <h2 id="about-title">Matchmaking, not guesswork.</h2>
          <p className="lead">
            GAC helps students in Bangladesh find the university that genuinely fits. We compare your qualifications, goals and budget with
            universities worldwide, then one team carries your file to departure.
          </p>
          <blockquote className="about__quote">
            &ldquo;We don&rsquo;t ask where you want to apply. We find out where you belong.&rdquo;
          </blockquote>
          <dl className="about__dl">
            <div>
              <dt>Our mission</dt>
              <dd>Put every student in the right university, with a clear and honest path to get there.</dd>
            </div>
            <div>
              <dt>Our promise</dt>
              <dd>One counsellor who knows your file, from first meeting to departure day.</dd>
            </div>
          </dl>
        </div>

        <figure className="photo about__photo" data-slot="office" data-alt="The GAC office in Dhaka with counsellors at work">
          <Image
            src="/images/stand-ins/office.jpg"
            alt=""
            fill
            sizes="(min-width: 64rem) 40vw, 100vw"
            style={{ objectFit: "cover", objectPosition: "50% 50%" }}
          />
        </figure>
      </div>
    </section>
  );
}
