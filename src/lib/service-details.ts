import type { IconName } from "./content";

/**
 * Long-form content for each service's own page (/services/<id>).
 * Keyed by the service id in content.ts, which is also the URL slug.
 * Written as general guidance: no prices, success rates or embassy figures are stated here.
 * Review with the GAC team before launch.
 */
export type ServiceDetail = {
  headline: string;
  intro: string;
  forWho: string[];
  includes: { icon: IconName; title: string; body: string }[];
  howItWorks: { title: string; body: string }[];
  documents: string[];
  faqs: { q: string; a: string }[];
};

export const serviceDetails: Record<string, ServiceDetail> = {
  "university-matchmaking": {
    headline: "The right university, chosen around you.",
    intro:
      "Matchmaking starts with your file, not a list of partner universities. We compare your results, English score, budget and career plan with entry requirements and costs worldwide, then manage every application until the offer letter arrives.",
    forWho: [
      "SSC and HSC students planning a bachelor's degree abroad",
      "Graduates applying for a master's or PhD",
      "Students unsure which country fits their budget",
      "Anyone with a gap year, a low grade or a change of subject to explain",
    ],
    includes: [
      { icon: "userCheck", title: "Profile assessment", body: "Your grades, test scores, work experience and budget reviewed in one session." },
      { icon: "fileSearch", title: "Personal shortlist", body: "Universities grouped as ambitious, strong and safe fits, with entry chances explained." },
      { icon: "layers", title: "Applications & offers", body: "Forms, portals and follow-ups handled, and offers compared side by side." },
      { icon: "pen", title: "SOP and CV guidance", body: "Your statement and CV shaped to each course, in your own words." },
    ],
    howItWorks: [
      { title: "Free consultation", body: "We learn your goals, budget and preferred intake." },
      { title: "Shortlist", body: "You receive a written shortlist with the reasons behind every choice." },
      { title: "Apply", body: "We prepare and submit each application and track every portal." },
      { title: "Choose your offer", body: "We compare offers, scholarships and costs so you accept the right one." },
    ],
    documents: ["SSC and HSC certificates and transcripts", "Bachelor's transcript and certificate (for master's)", "English test result or MOI letter", "Passport", "CV and statement of purpose"],
    faqs: [
      { q: "Can I apply to more than one country?", a: "Yes. Many students compare two or three countries, and the shortlist shows each option side by side." },
      { q: "Do you only recommend partner universities?", a: "No. The shortlist is built from your profile and budget first; we tell you how we work with each university you consider." },
    ],
  },
  "student-visa": {
    headline: "A complete visa file, checked before it is filed.",
    intro:
      "A student visa is decided on the file you submit. We prepare it with you line by line, book your appointment and practise the interview, so nothing on the day is a surprise.",
    forWho: [
      "Students holding an offer or CAS, I-20 or admission letter",
      "Students refused before who want a stronger second file",
      "Families who want every financial document checked",
    ],
    includes: [
      { icon: "file", title: "Visa file & forms", body: "Online forms completed and every supporting document organised to the embassy checklist." },
      { icon: "calendar", title: "Appointment booking", body: "Biometrics and interview slots booked and confirmed." },
      { icon: "message", title: "Mock interviews", body: "Practice sessions on study plans, funding and ties to Bangladesh." },
      { icon: "shield", title: "Final file review", body: "A last check of names, dates and amounts across every page." },
    ],
    howItWorks: [
      { title: "Checklist", body: "We give you the exact list for your country and visa type." },
      { title: "Prepare", body: "Forms filled and documents collected, translated and attested." },
      { title: "Book and pay", body: "Appointment booked and the visa fee paid through official channels." },
      { title: "Interview ready", body: "Mock interviews until you can explain your plan with confidence." },
    ],
    documents: ["Valid passport", "Offer letter, CAS, I-20 or admission letter", "Financial documents and sponsor papers", "Academic certificates", "English test result", "Photographs to embassy specification"],
    faqs: [
      { q: "Can you guarantee a visa?", a: "No one can. The decision belongs to the embassy; we make sure your file is complete, consistent and honest." },
      { q: "I was refused before. Can you help?", a: "Yes. We read the refusal letter with you, fix what it names and rebuild the file before you apply again." },
    ],
  },
  "bank-support": {
    headline: "Financial documents in the format embassies expect.",
    intro:
      "Funding is where many visa files go wrong. We help you and your sponsor arrange fixed deposits, statements and solvency certificates from Bangladeshi banks, in the amounts and format your embassy and university ask for.",
    forWho: [
      "Students whose parents or relatives are sponsoring them",
      "Students who need a fixed deposit or blocked account",
      "Families unsure how much to show, and for how long",
    ],
    includes: [
      { icon: "bank", title: "FD & statements", body: "Fixed deposits and statements arranged with your bank in the right format." },
      { icon: "users", title: "Sponsor documents", body: "Sponsor letters, relationship proof and income papers organised." },
      { icon: "shield", title: "Solvency certificates", body: "Certificates worded and dated to match the rest of your file." },
      { icon: "wallet", title: "Funding plan", body: "A clear view of tuition, living costs and what the embassy wants to see." },
    ],
    howItWorks: [
      { title: "Funding review", body: "We work out the amount your country and course require." },
      { title: "Bank plan", body: "We tell you which documents to request and when." },
      { title: "Arrange", body: "FD, statements and certificates collected from your bank." },
      { title: "Check", body: "Every figure matched against your visa form and offer letter." },
    ],
    documents: ["Bank statements for the period your embassy asks for", "Fixed deposit receipts", "Sponsor's income and tax documents", "Relationship proof for the sponsor", "Solvency certificate"],
    faqs: [
      { q: "How much money do I need to show?", a: "It depends on the country, the course length and the city. We calculate it for your offer during the funding review." },
      { q: "Can more than one person sponsor me?", a: "Often yes, depending on the country. We tell you how each sponsor's documents must be presented." },
    ],
  },
  "documents-support": {
    headline: "Every document right before anything is submitted.",
    intro:
      "Universities and embassies read every page. We help with your statement of purpose, CV and recommendation letters, and arrange translations and attestations, then check each document against the others.",
    forWho: [
      "Students writing a statement of purpose for the first time",
      "Applicants who need translations or attestations",
      "Anyone applying to several universities with different requirements",
    ],
    includes: [
      { icon: "pen", title: "SOP & CV", body: "Structure and feedback on your statement and CV, keeping your own voice." },
      { icon: "mail", title: "Recommendation letters", body: "Guidance for your referees on what each university looks for." },
      { icon: "fileSearch", title: "Attestation & translation", body: "Certificates translated and attested where your destination requires it." },
      { icon: "check", title: "Consistency check", body: "Names, dates and grades matched across every document." },
    ],
    howItWorks: [
      { title: "Document list", body: "We list what each application needs." },
      { title: "Draft", body: "You write; we give structured feedback on every draft." },
      { title: "Translate and attest", body: "Official translations and attestations arranged." },
      { title: "Final check", body: "Every document reviewed together before submission." },
    ],
    documents: ["Academic certificates and transcripts", "Passport", "Draft statement of purpose", "CV", "Referee contact details", "Work experience letters, if any"],
    faqs: [
      { q: "Will you write my statement of purpose for me?", a: "No. Universities want your story in your words. We help you plan it and improve each draft." },
      { q: "Which documents need attestation?", a: "It depends on the country and university. We tell you exactly which ones before you spend time or money." },
    ],
  },
  "visa-fee-payment": {
    headline: "Visa and related fees paid, without an international card.",
    intro:
      "Many visa and immigration fees can only be paid online with an international card. If you do not have one, we pay your visa fee and related charges, such as the UK IHS or US SEVIS fee, through official channels and hand you the receipt for your file.",
    forWho: [
      "Students without an international credit or debit card",
      "Families who want payments made and recorded properly",
      "Students paying several fees on a deadline",
    ],
    includes: [
      { icon: "card", title: "Visa fees", body: "Your visa application fee paid on the official portal." },
      { icon: "globe", title: "IHS / SEVIS", body: "Health surcharge and SEVIS fees paid where your destination requires them." },
      { icon: "receipt", title: "Official receipts", body: "Receipts and confirmations added to your visa file." },
      { icon: "clock", title: "On time", body: "Payments made in time for your appointment and deadlines." },
    ],
    howItWorks: [
      { title: "Confirm the fees", body: "We list each fee your application needs." },
      { title: "You pay us in Taka", body: "You pay GAC locally, with a written record." },
      { title: "We pay officially", body: "Fees paid on the official government or university portal." },
      { title: "Receipts", body: "You receive every receipt for your visa file." },
    ],
    documents: ["Passport details", "Visa application reference", "Offer letter or CAS, I-20 where needed"],
    faqs: [
      { q: "Is it safe to pay through GAC?", a: "Every payment is made on the official portal and you receive the official receipt for your file." },
      { q: "Which fees can you pay?", a: "Visa application fees and related charges such as the UK IHS and US SEVIS fee. Ask us about anything else your application needs." },
    ],
  },
};
