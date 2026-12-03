import Link from "next/link";
import { getContent, getFaqs } from "@/lib/data";
import { Icon } from "./Icon";

// Native <details> keeps every answer in server-rendered HTML (good for AEO) with zero JS.
export async function Faq() {
  const [faqs, sec] = await Promise.all([getFaqs(), getContent("homeSections")]);
  return (
    <section id="faq" aria-labelledby="faq-title" className="section section--l">
      <div className="container grid12 faq">
        <div className="faq__head">
          <h2 id="faq-title">{sec.faqTitle}</h2>
          <div>
            <p className="lead">{sec.faqLead}</p>
            <Link href="/#match" data-consult="" className="btn btn--quiet">{sec.faqButton}</Link>
          </div>
        </div>
        <div className="faq__list">
          {faqs.map((f) => (
            <details key={f.q}>
              <summary>
                <h3>{f.q}</h3>
                <Icon name="chevron" size={20} />
              </summary>
              <p>{renderAnswer(f.a)}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* A bracketed note in an answer is a fact the owner has not written yet: show it as a fill-in slot. */
function renderAnswer(a: string) {
  const m = a.match(/^(.*?)\[(.+)\](.*)$/);
  if (!m) return a;
  return (
    <>
      {m[1]}
      <span className="fill" data-fill="faq">{m[2]}</span>
      {m[3]}
    </>
  );
}
