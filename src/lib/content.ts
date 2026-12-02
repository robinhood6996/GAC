export type IconName =
  | "cap" | "passport" | "bank" | "file" | "card" | "target" | "users" | "wallet"
  | "shield" | "globe" | "clock" | "check" | "arrow" | "phone" | "mail" | "pin"
  | "plane" | "quote" | "chat" | "chevron" | "left" | "right" | "menu" | "close" | "spark"
  | "userCheck" | "fileSearch" | "layers" | "bolt" | "calendar" | "receipt" | "message" | "pen"
  | "grid" | "inbox" | "cog" | "image" | "trash" | "plus" | "logout" | "external" | "up" | "down" | "search" | "download" | "eye";

export const destinations = [
  { code: "GB", name: "United Kingdom" },
  { code: "US", name: "United States" },
  { code: "CA", name: "Canada" },
  { code: "AU", name: "Australia" },
  { code: "DE", name: "Germany" },
  { code: "IE", name: "Ireland" },
  { code: "NZ", name: "New Zealand" },
  { code: "MY", name: "Malaysia" },
  { code: "FI", name: "Finland" },
  { code: "SE", name: "Sweden" },
  { code: "NL", name: "Netherlands" },
  { code: "FR", name: "France" },
  { code: "IT", name: "Italy" },
  { code: "HU", name: "Hungary" },
  { code: "JP", name: "Japan" },
  { code: "KR", name: "South Korea" },
  { code: "NO", name: "Norway" },
  { code: "CY", name: "Cyprus" },
];

export const stats = [
  { value: "5,000+", label: "Students guided", demo: true },
  { value: "98%", label: "Visa success rate", demo: true },
  { value: "18+", label: "Study destinations" },
];

export const services: {
  id: string; icon: IconName; title: string; summary: string; points: string[]; pointIcons: IconName[]; featured?: boolean;
  /** The illustration's front card for this service (decorative, aria-hidden). */
  visual: { label: string; title: string; status: string; chip: string };
}[] = [
  {
    id: "university-matchmaking",
    icon: "cap",
    title: "University matchmaking & admission",
    summary:
      "We compare your academics, English test scores, budget and career goals against universities worldwide, shortlist your best fits, then prepare and submit every application until the offer letter arrives.",
    points: ["Profile assessment", "Personal shortlist", "Applications & offers"],
    pointIcons: ["userCheck", "fileSearch", "layers"],
    visual: { label: "Offer letter", title: "MSc Data Science", status: "Unconditional offer", chip: "3 strong fits" },
    featured: true,
  },
  {
    id: "student-visa",
    icon: "passport",
    title: "Student visa processing",
    summary:
      "Complete visa file preparation, form filling, appointment booking and interview practice for your destination country.",
    points: ["Visa file & forms", "Appointment booking", "Mock interviews"],
    pointIcons: ["file", "calendar", "message"],
    visual: { label: "Student visa", title: "Visa file complete", status: "Visa approved", chip: "Interview ready" },
  },
  {
    id: "bank-support",
    icon: "bank",
    title: "Bank support",
    summary:
      "Help arranging fixed deposits (FD), bank statements and solvency certificates from Bangladeshi banks in the format embassies and universities expect.",
    points: ["FD & statements", "Sponsor documents", "Solvency certificates"],
    pointIcons: ["bank", "users", "shield"],
    visual: { label: "Fixed deposit", title: "Solvency certificate", status: "Embassy format", chip: "Bank ready" },
  },
  {
    id: "documents-support",
    icon: "file",
    title: "Documents support",
    summary:
      "SOPs, CVs, recommendation letters, translations and attestations, checked line by line before anything is submitted.",
    points: ["SOP & CV", "Recommendation letters", "Attestation & translation"],
    pointIcons: ["pen", "mail", "fileSearch"],
    visual: { label: "Statement of purpose", title: "SOP & CV reviewed", status: "Checked line by line", chip: "Ready to submit" },
  },
  {
    id: "visa-fee-payment",
    icon: "card",
    title: "Visa fee payment",
    summary:
      "No international card? We pay your visa and related fees, such as the UK IHS or US SEVIS fee, through official channels and hand you the receipt.",
    points: ["Visa fees", "IHS / SEVIS", "Official receipts"],
    pointIcons: ["card", "globe", "receipt"],
    visual: { label: "Payment receipt", title: "IHS fee paid", status: "Official channel", chip: "No card needed" },
  },
];

/** The trust strip under the services switcher. */
export const serviceTrust: { icon: IconName; label: string }[] = [
  { icon: "cap", label: "From application to admission" },
  { icon: "globe", label: "Eighteen destinations" },
  { icon: "shield", label: "Transparent process" },
  { icon: "users", label: "One counsellor throughout" },
  { icon: "bolt", label: "Fast, hassle-free files" },
];

/**
 * Each step shows as a card in the Process deck: `icon` sits in the card header, `spot` in the body illustration.
 * `image` is optional: a path in /public (e.g. "/images/steps/consultation.jpg") that replaces the body illustration.
 */
export const steps: { title: string; icon: IconName; spot: IconName; image?: string; body: string; items: string[] }[] = [
  {
    title: "Consultation",
    icon: "chat",
    spot: "users",
    body: "A one-to-one session to understand your academic background, goals, budget and preferred intake.",
    items: ["Career and study goal discussion", "Budget and funding review", "Intake and timeline planning"],
  },
  {
    title: "Profile & matchmaking",
    icon: "target",
    spot: "fileSearch",
    body: "We assess your SSC, HSC or degree results and test scores, then shortlist the universities where you fit best.",
    items: ["Academic and English test assessment", "University and course comparison", "Personal shortlist with entry chances"],
  },
  {
    title: "Applications & offers",
    icon: "file",
    spot: "layers",
    body: "We prepare and submit your applications, follow up with universities and help you choose the best offer.",
    items: ["Application forms and submission", "SOP and CV guidance", "Offer comparison and acceptance"],
  },
  {
    title: "Bank & documents",
    icon: "bank",
    spot: "wallet",
    body: "Your financial and supporting documents are arranged and checked against embassy requirements.",
    items: ["Fixed deposit (FD) and bank statements", "Sponsor and solvency papers", "Translations, attestations and checks"],
  },
  {
    title: "Visa & fee payment",
    icon: "passport",
    spot: "calendar",
    body: "We build your complete visa file, pay the visa fee on your behalf and prepare you for the interview.",
    items: ["Visa application and appointment", "Visa fee payment through official channels", "Mock interview and final file review"],
  },
  {
    title: "Ready to fly",
    icon: "plane",
    spot: "globe",
    body: "Visa in hand, we make sure you leave Dhaka prepared and confident for your new campus.",
    items: ["Pre-departure briefing", "Travel and arrival checklist", "Support contact while you settle in"],
  },
];

export const benefits: { icon: IconName; title: string; body: string }[] = [
  { icon: "target", title: "Shortlists built around you", body: "Universities chosen for your profile and budget." },
  { icon: "users", title: "One dedicated counsellor", body: "One person knows your file, first meeting to visa." },
  { icon: "wallet", title: "Financial paperwork sorted", body: "FD, statements and fees handled in-house." },
  { icon: "shield", title: "Files checked before submission", body: "Every document checked against the latest embassy checklist." },
  { icon: "globe", title: "Global choice", body: "Compare universities across 18+ destinations, not one country." },
  { icon: "clock", title: "Updates at every stage", body: "Always know what is submitted, pending and next." },
];

export const stories = [
  { initials: "AB", name: "[Student name]", program: "MSc Data Science", uni: "[University name]", dest: "United Kingdom", intake: "[Intake]", services: ["Matchmaking", "Bank support", "Visa processing"] },
  { initials: "CD", name: "[Student name]", program: "BBA, Business Management", uni: "[University name]", dest: "Canada", intake: "[Intake]", services: ["Admission", "Documents", "Visa fee payment"] },
  { initials: "EF", name: "[Student name]", program: "MEng Mechanical Engineering", uni: "[University name]", dest: "Germany", intake: "[Intake]", services: ["Matchmaking", "Blocked account / FD", "Visa processing"] },
  { initials: "GH", name: "[Student name]", program: "Master of Public Health", uni: "[University name]", dest: "Australia", intake: "[Intake]", services: ["Admission", "Bank statements", "Visa processing"] },
];

/**
 * FAQs are rendered as plain server HTML and as FAQPage JSON-LD.
 * Answers lead with a direct one-sentence answer so AI answer engines can quote them.
 */
export const faqs = [
  {
    q: "How does GAC match me with a university?",
    a: "We compare your academic results, English test scores, budget, preferred country and career goals with university entry requirements and costs, then give you a shortlist of universities where you have a strong chance of admission.",
  },
  {
    q: "Which countries can students from Bangladesh apply to through GAC?",
    a: "We support applications to universities in the United Kingdom, United States, Canada, Australia, Germany, Ireland, New Zealand, Malaysia, Japan, South Korea and several European countries. If you are unsure, matchmaking shows you the best options for your profile.",
  },
  {
    q: "Do I need IELTS to study abroad from Bangladesh?",
    a: "Most universities ask for an English test such as IELTS, PTE, TOEFL or Duolingo, though some accept a medium of instruction (MOI) letter. We tell you exactly what each shortlisted university requires.",
  },
  {
    q: "What does GAC's bank support include?",
    a: "We help you arrange fixed deposits (FD), bank statements, sponsor documents and solvency certificates from Bangladeshi banks in the format your embassy and university expect.",
  },
  {
    q: "Can GAC pay my visa fee for me?",
    a: "Yes. If you do not have an international card, we pay your visa fee and related charges, such as the UK IHS or US SEVIS fee, through official channels on your behalf and give you the receipt for your visa file.",
  },
  {
    q: "When should I start my study abroad application?",
    a: "Start 8 to 12 months before your intake. That leaves time for English tests, applications, offer letters, bank documents and the student visa, which together usually take several months.",
  },
  {
    q: "How much do GAC's services cost?",
    // DUMMY answer: replace with GAC's real fee structure. Kept out of FAQPage schema while demo is true.
    a: "Your first consultation is free. After that, GAC charges a one-time service fee based on the services you choose. University application fees, embassy fees and the IHS or SEVIS fee are paid separately.",
    demo: true,
  },
];

export const studyLevels = ["Foundation / Diploma", "Bachelor's", "Master's", "PhD"];
export const formDestinations = ["United Kingdom", "United States", "Canada", "Australia", "Germany", "Ireland", "Malaysia", "Italy", "Finland", "Norway", "New Zealand", "South Korea", "Cyprus", "Hungary", "Rest of Europe", "Not sure yet"];

/** Main navigation. Home-page sections use "/#id" so they work from every page; `menu` opens the services dropdown. */
export const navLinks: { href: string; label: string; menu?: "services" | "destinations" }[] = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services", menu: "services" },
  { href: "/#process", label: "Process" },
  { href: "/destinations", label: "Destinations", menu: "destinations" },
  { href: "/blog", label: "Blog" },
  { href: "/#faq", label: "FAQ" },
];

export const servicePath = (id: string) => `/services/${id}`;
