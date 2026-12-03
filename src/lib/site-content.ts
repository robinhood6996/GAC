import { benefits, navLinks, serviceTrust, steps, studyLevels, type IconName } from "./content";
import { factors, hubSteps, reasons } from "./destinations";
import { site } from "./site";

/*
 * Editable site copy, grouped into sections. Each section is stored as one Setting row
 * ("content:<id>") and merged over the defaults below, so the site renders even before
 * anything is saved. The field list drives the generic editor at /admin/content/<id>.
 *
 * Text may use tokens, filled in at render time:
 *   {count}  number of destinations shown on the site (country pages + "also available")
 *   {intake} the next intake from Site settings
 */

/* ---------- Field definitions (drive the admin editor and the save action) ---------- */
export type ColumnDef = { key: string; label: string; type?: "text" | "textarea" | "icon" | "lines"; rows?: number };
export type FieldDef =
  | { key: string; label: string; type: "text" | "textarea" | "lines" | "image"; hint?: string; rows?: number }
  | { key: string; label: string; type: "rows"; columns: ColumnDef[]; hint?: string; max?: number; addLabel?: string };
export type GroupDef = { title: string; description?: string; fields: FieldDef[] };
type SectionDef<T> = { title: string; description: string; usedOn: string; groups: GroupDef[]; defaults: T };
const def = <T,>(d: SectionDef<T>) => d;

type Item = { icon: IconName; title: string; body: string };
type LinkItem = { label: string; href: string };
const ITEM_COLS: ColumnDef[] = [{ key: "icon", label: "Icon", type: "icon" }, { key: "title", label: "Title" }, { key: "body", label: "Text", type: "textarea" }];
const TOKENS = "Use {count} for the number of destinations.";

export const sections = {
  home: def({
    title: "Home hero",
    description: "The first thing visitors see: headline, summary and the two buttons.",
    usedOn: "Home page",
    groups: [
      {
        title: "Hero",
        fields: [
          { key: "badge", label: "Badge", type: "text", hint: "Use {intake} for the next intake from Site settings." },
          { key: "titleLead", label: "Headline, first line", type: "text" },
          { key: "titleAccent", label: "Headline, highlighted line", type: "text" },
          { key: "summary", label: "Summary", type: "textarea" },
          { key: "primaryCta", label: "Main button", type: "text" },
          { key: "secondaryCta", label: "Second button", type: "text" },
        ],
      },
    ],
    defaults: {
      badge: "Admissions open for {intake}",
      titleLead: "Your perfect university,",
      titleAccent: "matched to you.",
      summary:
        "GAC matches your grades, goals and budget with universities around the world, then handles admission, visa, funding and document support until you board the plane.",
      primaryCta: "Find my university",
      secondaryCta: "See how it works",
    },
  }),

  homeSections: def({
    title: "Home sections",
    description: "Headings and intros for the services, destinations, blog and FAQ sections.",
    usedOn: "Home page, About page",
    groups: [
      {
        title: "Services",
        fields: [
          { key: "servicesEyebrow", label: "Small label", type: "text" },
          { key: "servicesTitle", label: "Heading", type: "text" },
          { key: "servicesAccent", label: "Heading, highlighted end", type: "text" },
          { key: "servicesLead", label: "Intro", type: "textarea" },
          { key: "trust", label: "Trust strip", type: "rows", columns: [{ key: "icon", label: "Icon", type: "icon" }, { key: "label", label: "Label" }], hint: TOKENS, max: 6, addLabel: "Add item" },
        ],
      },
      {
        title: "Destinations",
        fields: [
          { key: "storiesTitle", label: "Heading", type: "text", hint: TOKENS },
          { key: "storiesLead", label: "Intro", type: "textarea" },
          { key: "storiesButton", label: "Button", type: "text" },
        ],
      },
      {
        title: "Blog",
        fields: [
          { key: "blogTitle", label: "Heading", type: "text" },
          { key: "blogLead", label: "Intro", type: "textarea" },
        ],
      },
      {
        title: "FAQ",
        fields: [
          { key: "faqTitle", label: "Heading", type: "text" },
          { key: "faqLead", label: "Intro", type: "textarea" },
          { key: "faqButton", label: "Button", type: "text" },
        ],
      },
    ],
    defaults: {
      servicesEyebrow: "Your global education partner",
      servicesTitle: "Admission, visa, documents",
      servicesAccent: "and fees.",
      servicesLead: "Use us end to end, or pick the help you need.",
      trust: serviceTrust.map((t) => ({ ...t, label: t.label.replace("Eighteen", "{count}") })) as { icon: IconName; label: string }[],
      storiesTitle: "We place students in {count} countries.",
      storiesLead: "Compare universities across all of them, not just the one a consultant prefers.",
      storiesButton: "Explore destinations",
      blogTitle: "Guides for studying abroad.",
      blogLead: "Practical answers on admission, visas and funding, from the GAC counselling team.",
      faqTitle: "What students in Bangladesh ask.",
      faqLead: "Can’t find your answer? Talk to a counsellor directly.",
      faqButton: "Ask a counsellor",
    },
  }),

  process: def({
    title: "Process",
    description: "The step-by-step process deck.",
    usedOn: "Home, About and Services pages; llms.txt",
    groups: [
      {
        title: "Heading",
        fields: [
          { key: "eyebrow", label: "Small label", type: "text" },
          { key: "titleLead", label: "Heading, first line", type: "text" },
          { key: "titleMiddle", label: "Heading, second line before the highlight", type: "text" },
          { key: "titleAccent", label: "Heading, highlighted end", type: "text" },
          { key: "lead", label: "Intro", type: "textarea" },
        ],
      },
      {
        title: "Steps",
        fields: [
          {
            key: "steps",
            label: "Steps",
            type: "rows",
            max: 10,
            addLabel: "Add step",
            columns: [
              { key: "title", label: "Title" },
              { key: "image", label: "Photo path (optional, replaces the illustration)" },
              { key: "icon", label: "Card icon", type: "icon" },
              { key: "spot", label: "Illustration icon", type: "icon" },
              { key: "body", label: "Text", type: "textarea", rows: 4 },
              { key: "items", label: "Checklist (one per line)", type: "lines" },
            ],
          },
        ],
      },
    ],
    defaults: {
      eyebrow: "Our process",
      titleLead: "From first chat",
      titleMiddle: "to",
      titleAccent: "campus.",
      lead: "Six steps, one counsellor, and you always know which one you are on.",
      steps: steps.map((s) => ({ ...s, image: s.image ?? "" })) as { title: string; icon: IconName; spot: IconName; body: string; items: string[]; image: string }[],
    },
  }),

  benefits: def({
    title: "Why choose GAC",
    description: "The benefits list beside the held heading.",
    usedOn: "Home and About pages",
    groups: [
      {
        title: "Benefits",
        fields: [
          { key: "title", label: "Heading", type: "text" },
          { key: "items", label: "Benefits", type: "rows", columns: ITEM_COLS, max: 10, addLabel: "Add benefit" },
        ],
      },
    ],
    defaults: { title: "One counsellor from SSC to visa.", items: benefits as Item[] },
  }),

  about: def({
    title: "About",
    description: "The About section on the home page and the About page.",
    usedOn: "Home and About pages",
    groups: [
      {
        title: "About section",
        fields: [
          { key: "title", label: "Heading", type: "text" },
          { key: "lead", label: "Intro", type: "textarea" },
          { key: "quote", label: "Quote", type: "textarea" },
          { key: "mission", label: "Our mission", type: "textarea" },
          { key: "promise", label: "Our promise", type: "textarea" },
          { key: "photo", label: "Photo", type: "image" },
          { key: "photoAlt", label: "Photo description (for screen readers)", type: "text" },
        ],
      },
      {
        title: "About page",
        fields: [
          { key: "heroTitle", label: "Heading, first part", type: "text" },
          { key: "heroAccent", label: "Heading, highlighted end", type: "text" },
          { key: "heroLead", label: "Intro", type: "textarea" },
          { key: "valuesTitle", label: "Values heading", type: "text" },
          { key: "values", label: "Values", type: "rows", columns: ITEM_COLS, max: 8, addLabel: "Add value" },
        ],
      },
    ],
    defaults: {
      title: "Matchmaking, not guesswork.",
      lead: "GAC helps students in Bangladesh find the university that genuinely fits. We compare your qualifications, goals and budget with universities worldwide, then one team carries your file to departure.",
      quote: "We don’t ask where you want to apply. We find out where you belong.",
      mission: "Put every student in the right university, with a clear and honest path to get there.",
      promise: "One counsellor who knows your file, from first meeting to departure day.",
      photo: "/images/stand-ins/office.jpg",
      photoAlt: "The GAC office in Dhaka with counsellors at work",
      heroTitle: "Study abroad,",
      heroAccent: "guided by one team.",
      heroLead: "A Dhaka consultancy that matches students with the right universities, then handles admission, funding guidance, documents and visa until you fly.",
      valuesTitle: "What we stand for.",
      values: [
        { icon: "target", title: "Fit before brand", body: "We recommend universities for your profile and budget, not for a name on a list." },
        { icon: "shield", title: "Honest advice", body: "We tell you your real chances, including when a plan needs to change." },
        { icon: "users", title: "One counsellor", body: "The person who meets you first stays with your file to the end." },
        { icon: "clock", title: "Clear updates", body: "You always know what is submitted, what is pending and what comes next." },
      ] as Item[],
    },
  }),

  destinationsHub: def({
    title: "Destinations hub",
    description: "The /destinations page, plus the extra countries listed without their own page.",
    usedOn: "Destinations page, home destinations list, lead form, search data",
    groups: [
      {
        title: "Hero",
        fields: [
          { key: "heroTitle", label: "Heading, first part", type: "text" },
          { key: "heroAccent", label: "Heading, highlighted end", type: "text" },
          { key: "heroLead", label: "Intro", type: "textarea", hint: TOKENS },
          { key: "popularTitle", label: "Country cards heading", type: "text" },
          { key: "popularLead", label: "Country cards intro", type: "textarea" },
        ],
      },
      {
        title: "Also available",
        description: "Countries GAC places students in that don't have their own page yet. They appear on the home page, the destinations page, the lead form and in search data. Add a page in Destinations to give one its own guide.",
        fields: [
          { key: "moreTitle", label: "Heading", type: "text" },
          { key: "more", label: "Countries", type: "rows", columns: [{ key: "name", label: "Country name" }, { key: "code", label: "Flag code (2 letters)" }], hint: "Flags exist for AU, CA, CY, DE, EU, FI, FR, GB, HU, IE, IT, JP, KR, MY, NL, NO, NZ, SE, US. Other codes show no flag.", max: 30, addLabel: "Add country" },
        ],
      },
      {
        title: "Reasons",
        fields: [
          { key: "reasonsTitle", label: "Heading", type: "text" },
          { key: "reasonsPhoto", label: "Photo", type: "image" },
          { key: "reasonsPhotoAlt", label: "Photo description", type: "text" },
          { key: "reasons", label: "Reasons", type: "rows", columns: ITEM_COLS, max: 8, addLabel: "Add reason" },
        ],
      },
      {
        title: "Call-to-action bands",
        fields: [
          { key: "cta1Title", label: "First band, title", type: "text" },
          { key: "cta1Body", label: "First band, text", type: "textarea" },
          { key: "cta2Title", label: "Second band, title", type: "text" },
          { key: "cta2Body", label: "Second band, text", type: "textarea" },
          { key: "cta2Label", label: "Second band, button", type: "text" },
        ],
      },
      {
        title: "What to weigh",
        fields: [
          { key: "factorsTitle", label: "Heading", type: "text" },
          { key: "factorsLead", label: "Intro", type: "textarea" },
          { key: "factors", label: "Factors", type: "rows", columns: ITEM_COLS, max: 10, addLabel: "Add factor" },
        ],
      },
      {
        title: "Steps and comparison",
        fields: [
          { key: "stepsTitle", label: "Steps heading", type: "text" },
          { key: "steps", label: "Steps", type: "rows", columns: ITEM_COLS, max: 8, addLabel: "Add step" },
          { key: "compareTitle", label: "Comparison table heading", type: "text" },
          { key: "compareNote", label: "Comparison note", type: "textarea" },
          { key: "matchTitle", label: "Form heading", type: "text" },
        ],
      },
    ],
    defaults: {
      heroTitle: "Choose where you",
      heroAccent: "study next.",
      heroLead: "{count} countries, one honest comparison. Explore the most popular destinations for students from Bangladesh, then let a counsellor match you to the right one.",
      popularTitle: "Popular destinations.",
      popularLead: "Each guide covers intakes, costs to plan for, the student visa and work after study.",
      moreTitle: "Also available through GAC",
      more: [
        { name: "Sweden", code: "SE" },
        { name: "Netherlands", code: "NL" },
        { name: "France", code: "FR" },
        { name: "Japan", code: "JP" },
      ],
      reasonsTitle: "Five reasons studying abroad is worth it.",
      reasonsPhoto: "/images/blog/library-students.jpg",
      reasonsPhotoAlt: "Students working at desks in a university reading room",
      reasons: reasons as Item[],
      cta1Title: "Start your study abroad journey today.",
      cta1Body: "Talk to a counsellor and take the first step toward a degree abroad.",
      cta2Title: "Ask which scholarships you could apply for.",
      cta2Body: "Many universities offer merit awards to international students. We check your eligibility for free.",
      cta2Label: "Check my eligibility",
      factorsTitle: "What to weigh before you choose.",
      factorsLead: "Six questions that decide whether a destination really fits you.",
      factors: factors as Item[],
      stepsTitle: "Study abroad in five steps.",
      steps: hubSteps as Item[],
      compareTitle: "Destinations at a glance.",
      compareNote: "Rules on funds, fees and post-study work change. A counsellor confirms the current position for your intake.",
      matchTitle: "Find your best-fit destination.",
    },
  }),

  leadForm: def({
    title: "Lead form",
    description: "The consultation form on every page and in the popup. Country options come from your destination pages plus the extra options here.",
    usedOn: "Every page (form and popup)",
    groups: [
      {
        title: "Form section",
        fields: [
          { key: "matchTitle", label: "Heading", type: "text" },
          { key: "matchLead", label: "Intro", type: "textarea" },
          { key: "matchTicks", label: "Promises (one per line)", type: "lines" },
          { key: "popupTitle", label: "Popup heading", type: "text" },
          { key: "popupLead", label: "Popup intro", type: "textarea" },
        ],
      },
      {
        title: "Options",
        fields: [
          { key: "levels", label: "Study levels (one per line)", type: "lines" },
          { key: "defaultLevel", label: "Preselected study level", type: "text" },
          { key: "extraOptions", label: "Extra country options", type: "rows", columns: [{ key: "name", label: "Option" }, { key: "code", label: "Flag code (optional)" }], hint: "Shown after the destination pages and the “also available” countries.", max: 6, addLabel: "Add option" },
          { key: "defaultDestinations", label: "Preselected countries (one per line)", type: "lines", hint: "Use the exact option names." },
        ],
      },
    ],
    defaults: {
      matchTitle: "Get your university shortlist.",
      matchLead: "Answer three quick questions and a GAC counsellor will send you a personal university shortlist within one working day.",
      matchTicks: ["No obligation to sign up", "Shortlist based on your real profile", "Visa, funding and document advice included"],
      popupTitle: "Book your free consultation.",
      popupLead: "Three quick questions. A GAC counsellor will call you back within one working day.",
      levels: [...studyLevels],
      defaultLevel: "Master's",
      extraOptions: [{ name: "Rest of Europe", code: "EU" }, { name: "Not sure yet", code: "" }],
      defaultDestinations: ["United Kingdom", "Canada"],
    },
  }),

  navigation: def({
    title: "Navigation and footer",
    description: "The main menu, the header button and the footer.",
    usedOn: "Every page",
    groups: [
      {
        title: "Main menu",
        fields: [
          {
            key: "links",
            label: "Menu links",
            type: "rows",
            hint: "Link to a page (/about) or a home section (/#faq). Menu type “services” or “destinations” opens that dropdown; leave empty for a plain link.",
            max: 8,
            addLabel: "Add link",
            columns: [{ key: "label", label: "Label" }, { key: "href", label: "Link" }, { key: "menu", label: "Dropdown (services / destinations / empty)" }],
          },
          { key: "headerCta", label: "Header button", type: "text" },
        ],
      },
      {
        title: "Footer",
        fields: [
          { key: "footerCtaTitle", label: "Closing heading", type: "text", hint: TOKENS },
          { key: "footerCtaLead", label: "Closing intro", type: "textarea" },
          { key: "footerCtaButton", label: "Closing button", type: "text" },
          { key: "footerWhatsapp", label: "WhatsApp button", type: "text" },
          { key: "footerBlurb", label: "About blurb", type: "textarea" },
          { key: "footerLinks", label: "Company links", type: "rows", columns: [{ key: "label", label: "Label" }, { key: "href", label: "Link" }], max: 10, addLabel: "Add link" },
          { key: "privacyUrl", label: "Privacy policy link", type: "text", hint: "Leave empty to hide." },
          { key: "termsUrl", label: "Terms link", type: "text", hint: "Leave empty to hide." },
        ],
      },
    ],
    defaults: {
      links: navLinks.map((l) => ({ label: l.label, href: l.href, menu: l.menu ?? "" })),
      headerCta: "Book a free consultation",
      footerCtaTitle: "{count} countries, one free consultation.",
      footerCtaLead: "Book a free one-to-one session with a GAC counsellor in Dhaka or online.",
      footerCtaButton: "Book a consultation",
      footerWhatsapp: "Chat on WhatsApp",
      footerBlurb: `${site.name} matches students in Bangladesh with the right universities worldwide and guides them through admission and visa.`,
      footerLinks: [
        { label: "About us", href: "/about" },
        { label: "Services", href: "/services" },
        { label: "Destinations", href: "/destinations" },
        { label: "Blog", href: "/blog" },
        { label: "Our process", href: "/#process" },
        { label: "FAQ", href: "/#faq" },
      ] as LinkItem[],
      privacyUrl: "",
      termsUrl: "",
    },
  }),

  pages: def({
    title: "Page headings",
    description: "Hero headings on the Services and Blog pages, and the not-found page.",
    usedOn: "Services, Blog and 404 pages",
    groups: [
      {
        title: "Services page",
        fields: [
          { key: "servicesTitle", label: "Heading, first part", type: "text" },
          { key: "servicesAccent", label: "Heading, highlighted end", type: "text" },
          { key: "servicesLead", label: "Intro", type: "textarea" },
        ],
      },
      {
        title: "Blog page",
        fields: [
          { key: "blogTitle", label: "Heading, first part", type: "text" },
          { key: "blogAccent", label: "Heading, highlighted end", type: "text" },
          { key: "blogLead", label: "Intro", type: "textarea" },
        ],
      },
      {
        title: "Not-found page",
        fields: [
          { key: "notFoundTitle", label: "Heading", type: "text" },
          { key: "notFoundLead", label: "Intro", type: "text" },
        ],
      },
    ],
    defaults: {
      servicesTitle: "Admission, visa, documents",
      servicesAccent: "and fees.",
      servicesLead: "Use GAC end to end, or pick only the help you need. Every service starts with a free consultation.",
      blogTitle: "Guides for studying",
      blogAccent: "abroad.",
      blogLead: "Practical answers on admission, visas and funding, written by the GAC counselling team.",
      notFoundTitle: "This page has moved or never existed.",
      notFoundLead: "Try one of these instead.",
    },
  }),

  seo: def({
    title: "Search and sharing",
    description: "Titles, descriptions and keywords for search engines, and the text on the social-share image.",
    usedOn: "Search results, link previews, llms.txt",
    groups: [
      {
        title: "Site-wide",
        fields: [
          { key: "title", label: "Home page title", type: "text", hint: "About 50–60 characters." },
          { key: "description", label: "Site description", type: "textarea", hint: "About 150–160 characters. Also used in structured data and llms.txt." },
          { key: "keywords", label: "Keywords (one per line)", type: "lines" },
          { key: "knowsAbout", label: "Topics GAC is expert in (one per line)", type: "lines", hint: "Structured data. Destinations are added automatically." },
        ],
      },
      {
        title: "Page descriptions",
        fields: [
          { key: "aboutDescription", label: "About page", type: "textarea" },
          { key: "servicesDescription", label: "Services page", type: "textarea" },
          { key: "destinationsDescription", label: "Destinations page", type: "textarea" },
          { key: "blogDescription", label: "Blog page", type: "textarea" },
        ],
      },
      {
        title: "Social-share image",
        fields: [
          { key: "ogEyebrow", label: "Small label", type: "text" },
          { key: "ogTitle", label: "Headline", type: "text" },
          { key: "ogLine", label: "Bottom line", type: "text" },
        ],
      },
    ],
    defaults: {
      title: "Study Abroad Consultancy in Bangladesh | GAC – Global Admissions Consultancy",
      description: site.description,
      keywords: [
        "study abroad consultancy Bangladesh",
        "student visa consultant Dhaka",
        "university admission consultancy Bangladesh",
        "study in UK from Bangladesh",
        "study in Canada from Bangladesh",
        "study in Australia from Bangladesh",
        "study in Germany from Bangladesh",
        "proof of funds for student visa",
        "IELTS requirement study abroad",
        "GAC Global Admissions Consultancy",
      ],
      knowsAbout: ["Study abroad from Bangladesh", "University admission", "Student visa processing", "Proof of funds guidance for student visa", "IELTS requirements"],
      aboutDescription: "GAC is a study abroad consultancy in Dhaka. One counsellor matches you with the right universities and carries your admission, documents and visa file to departure.",
      servicesDescription: "University matchmaking and admission, student visa processing, financial document review, documents support and visa fee payment for students in Bangladesh.",
      destinationsDescription:
        "Compare study destinations for students from Bangladesh: the UK, USA, Canada, Australia, Germany, Italy, New Zealand and more, with intakes, degree lengths and student visas, plus free guidance from GAC.",
      blogDescription: "Study abroad guides from GAC: choosing a university, student visa files, proof of funds, English tests and timelines for students in Bangladesh.",
      ogEyebrow: "STUDY ABROAD FROM BANGLADESH",
      ogTitle: "Your perfect university, matched to you.",
      ogLine: "Admission · Student visa · Funding guidance · Documents",
    },
  }),
};

export type SectionId = keyof typeof sections;
export type ContentOf<K extends SectionId> = (typeof sections)[K]["defaults"];
export const SECTION_IDS = Object.keys(sections) as SectionId[];
export const isSectionId = (v: string): v is SectionId => v in sections;
export const contentKey = (id: SectionId) => `content:${id}`;

/** Fill {count} and {intake} tokens. */
export function fill(text: string, vars: { count?: number; intake?: string }) {
  return text.replace(/\{count\}/g, vars.count != null ? String(vars.count) : "").replace(/\{intake\}/g, vars.intake ?? "");
}
