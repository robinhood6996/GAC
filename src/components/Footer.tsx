import Image from "next/image";
import { services } from "@/lib/content";
import { hasValue, site } from "@/lib/site";
import { Icon } from "./Icon";
import { ButtonLink } from "./ui";
import { buildDate } from "@/lib/build-time";

export function CtaBand() {
  const wa = hasValue(site.whatsapp) ? `https://wa.me/${site.whatsapp}` : "#match";
  return (
    <section aria-labelledby="cta-title" className="px-6 pb-28">
      <div className="reveal relative mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-8 overflow-hidden rounded-[36px] bg-navy px-8 py-16 sm:px-14">
        <div aria-hidden className="absolute -right-30 -top-40 h-[420px] w-[420px] animate-spin-slow rounded-full border-[1.5px] border-dashed border-[#3E66B8]">
          <span className="absolute -bottom-[7px] left-1/2 h-3.5 w-3.5 rounded-full bg-gold" />
        </div>
        <div className="relative flex max-w-[640px] flex-col gap-3">
          <h2 id="cta-title" className="text-[clamp(30px,3.4vw,44px)] font-extrabold leading-[1.1] text-white">
            Your university is out there. Let&rsquo;s find it together.
          </h2>
          <p className="text-lg text-[#C6D3EE]">Book a free one-to-one session with a GAC counsellor in Dhaka or online.</p>
        </div>
        <div className="relative flex flex-wrap gap-3.5">
          <ButtonLink href="#match" variant="gold">Book a consultation</ButtonLink>
          <a href={wa} className="inline-flex min-h-12 items-center gap-2.5 rounded-full border border-[#3E66B8] px-6 py-3.5 font-semibold text-white transition hover:bg-white/10">
            <Icon name="chat" size={18} /> Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

export async function Footer() {
  const year = (await buildDate()).slice(0, 4);
  const link = "text-[15px] text-[#C6D3EE] transition hover:text-white";
  return (
    <footer id="contact" className="bg-night px-6 pb-8 pt-18 text-[#C6D3EE]">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-4">
            <span className="self-start rounded-[18px] bg-white p-2">
              <Image src="/gac-logo.jpg" alt={`${site.shortName} logo`} width={88} height={88} className="h-22 w-22 object-contain" />
            </span>
            <p className="text-[15px]">{site.name} matches students in Bangladesh with the right universities worldwide and guides them through admission and visa.</p>
          </div>
          <nav aria-label="Services" className="flex flex-col gap-3">
            <h2 className="font-display text-base font-bold text-white">Services</h2>
            {services.map((s) => <a key={s.id} href={`#${s.id}`} className={link}>{s.title}</a>)}
          </nav>
          <nav aria-label="Company" className="flex flex-col gap-3">
            <h2 className="font-display text-base font-bold text-white">Company</h2>
            <a href="#about" className={link}>About us</a>
            <a href="#process" className={link}>Our process</a>
            <a href="#stories" className={link}>Success stories</a>
            <a href="#faq" className={link}>FAQ</a>
            <a href="/llms.txt" className={link}>llms.txt</a>
          </nav>
          <address className="flex flex-col gap-3 not-italic">
            <h2 className="font-display text-base font-bold text-white">Get in touch</h2>
            <span className="flex gap-2.5 text-[15px]"><Icon name="pin" size={18} className="mt-0.5" />
              {[site.address.streetAddress || "[Office address]", site.address.addressLocality, "Bangladesh"].join(", ")}
            </span>
            <a href={hasValue(site.phone) ? `tel:${site.phone}` : "#match"} className={`${link} flex gap-2.5`}><Icon name="phone" size={18} />{site.phone || "[Phone number]"}</a>
            <a href={hasValue(site.email) ? `mailto:${site.email}` : "#match"} className={`${link} flex gap-2.5`}><Icon name="mail" size={18} />{site.email || "[info@yourdomain.com]"}</a>
            <span className="flex gap-2.5 text-[15px]"><Icon name="clock" size={18} />{site.openingHoursLabel}</span>
          </address>
        </div>
        <div className="flex flex-wrap justify-between gap-3 border-t border-[#1B3466] pt-6 text-sm">
          <span>© {year} {site.shortName} — {site.name}. All rights reserved.</span>
          <span className="flex gap-5"><a href="#top" className={link}>Privacy policy</a><a href="#top" className={link}>Terms</a></span>
        </div>
      </div>
    </footer>
  );
}
