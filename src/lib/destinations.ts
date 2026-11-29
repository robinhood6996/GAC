import type { IconName } from "./content";

/**
 * Country pages (/destinations/<slug>) and the destinations hub.
 * Facts are kept to things that change slowly (intakes, degree lengths, visa names).
 * Fees, funds amounts and post-study work durations are deliberately not stated: they change,
 * so each page tells students to confirm the current rule with a counsellor.
 * Review with the GAC team before launch.
 */
export type Country = {
  slug: string;
  code: string; // flag file in /public/flags
  name: string;
  formName: string; // matches formDestinations in content.ts, so the form can preselect it
  tagline: string;
  intro: string;
  image: { src: string; alt: string; position?: string; credit: { author: string; url: string; license: string } };
  facts: { icon: IconName; label: string; value: string }[];
  why: { title: string; body: string }[];
  cities: string[];
  subjects: string[];
  universities: string[];
  budget: string[];
  visa: { name: string; steps: string[] };
  work: string;
  faqs: { q: string; a: string }[];
};

export const countries: Country[] = [
  {
    slug: "study-in-uk",
    code: "GB",
    name: "United Kingdom",
    formName: "United Kingdom",
    tagline: "Short degrees, old universities, a global name.",
    intro:
      "The UK suits students who want a respected degree in less time. Most master's courses take one year, and universities from London to Edinburgh accept applicants from Bangladesh every intake.",
    image: { src: "/images/destinations/uk.jpg", alt: "The Elizabeth Tower clock at the Palace of Westminster in London", position: "50% 30%", credit: { author: "Diliff", url: "https://commons.wikimedia.org/wiki/File:Clock_Tower_-_Palace_of_Westminster,_London_-_September_2006-2.jpg", license: "CC BY 3.0" } },
    facts: [
      { icon: "calendar", label: "Main intakes", value: "September and January" },
      { icon: "cap", label: "Bachelor's", value: "3 years (4 in Scotland)" },
      { icon: "clock", label: "Master's", value: "Usually 1 year" },
      { icon: "passport", label: "Student visa", value: "UK Student visa, with a CAS" },
    ],
    why: [
      { title: "Finish sooner", body: "One-year master's courses save a year of fees and living costs." },
      { title: "Recognised everywhere", body: "UK degrees are known to employers in Bangladesh and abroad." },
      { title: "Choice of city", body: "Study in London, a northern city or Scotland, each with its own cost of living." },
      { title: "Work after study", body: "The Graduate Route lets eligible graduates stay on and work for a period after their degree." },
    ],
    cities: ["London", "Manchester", "Birmingham", "Leeds", "Glasgow", "Edinburgh"],
    subjects: ["Business and management", "Computer science", "Engineering", "Public health", "Law", "Finance"],
    universities: ["University of Oxford", "University of Cambridge", "Imperial College London", "University of Manchester", "University of Edinburgh", "King's College London"],
    budget: ["Tuition, which varies by university and course", "Living costs, higher in London", "The Immigration Health Surcharge (IHS)", "Visa application fee", "Flights and first-month setup"],
    visa: { name: "UK Student visa", steps: ["Accept an unconditional offer", "Receive your CAS from the university", "Show funds held for the required period", "Pay the IHS and visa fee", "Attend biometrics in Dhaka"] },
    work: "Eligible graduates can apply for the Graduate Route to stay and work after their degree. The length and rules are set by the Home Office and change from time to time, so check the current rules with us.",
    faqs: [
      { q: "Can I study in the UK without IELTS?", a: "Some UK universities accept other tests such as PTE or an English-medium (MOI) letter, but the visa has its own English rules. We check both for every university on your shortlist." },
      { q: "When should I apply for a September intake?", a: "Start in the autumn of the year before, so offers, your CAS, funds and the visa all fit before September." },
    ],
  },
  {
    slug: "study-in-usa",
    code: "US",
    name: "United States",
    formName: "United States",
    tagline: "The widest choice of universities and courses.",
    intro:
      "The USA has thousands of accredited universities and colleges, flexible degree structures and strong research. It rewards early planning: tests, applications and the F-1 visa all run on fixed calendars.",
    image: { src: "/images/destinations/usa.jpg", alt: "The Lower Manhattan skyline in New York seen across the river", position: "50% 50%", credit: { author: "King of Hearts", url: "https://commons.wikimedia.org/wiki/File:Lower_Manhattan_from_Jersey_City_November_2014_panorama_2.jpg", license: "CC BY-SA 3.0" } },
    facts: [
      { icon: "calendar", label: "Main intakes", value: "Fall (August) and Spring (January)" },
      { icon: "cap", label: "Bachelor's", value: "Usually 4 years" },
      { icon: "clock", label: "Master's", value: "1 to 2 years" },
      { icon: "passport", label: "Student visa", value: "F-1, with an I-20" },
    ],
    why: [
      { title: "Unmatched choice", body: "From large research universities to small colleges, there is a fit for most profiles." },
      { title: "Flexible study", body: "Many bachelor's degrees let you explore subjects before choosing a major." },
      { title: "Research and STEM", body: "Labs, assistantships and industry links, especially in science and technology." },
      { title: "Practical training", body: "OPT gives eligible F-1 graduates time to work in their field, with an extension for many STEM degrees." },
    ],
    cities: ["New York", "Boston", "Chicago", "Dallas", "Los Angeles", "Seattle"],
    subjects: ["Computer science", "Data science", "Engineering", "Business analytics", "Public health", "Biotechnology"],
    universities: ["Massachusetts Institute of Technology", "Harvard University", "Stanford University", "University of California, Berkeley", "Columbia University", "University of Michigan"],
    budget: ["Tuition, which ranges widely between public and private universities", "Living costs and health insurance", "The SEVIS fee", "Visa application fee", "Flights and first-month setup"],
    visa: { name: "F-1 student visa", steps: ["Accept an offer and receive your I-20", "Pay the SEVIS fee", "Complete the DS-160 form", "Book your interview at the US Embassy in Dhaka", "Attend the interview with your file"] },
    work: "F-1 students can usually work on campus during study, and eligible graduates can apply for OPT, with a longer extension for many STEM degrees. Rules change, so confirm the current position with us.",
    faqs: [
      { q: "Do I need the SAT or GRE?", a: "Many universities have made these tests optional, but some courses and scholarships still ask for them. We check each university on your list." },
      { q: "Is funding available for international students?", a: "Some universities offer scholarships or assistantships, especially for research degrees. We look for them when we build your shortlist." },
    ],
  },
  {
    slug: "study-in-canada",
    code: "CA",
    name: "Canada",
    formName: "Canada",
    tagline: "Universities and colleges with a clear path to work.",
    intro:
      "Canada combines well-ranked universities with practical college programmes, and a welcoming, multicultural student life. Study permit rules have tightened, so a careful file matters more than ever.",
    image: { src: "/images/destinations/canada.jpg", alt: "The CN Tower in Toronto against a clear sky", position: "50% 40%", credit: { author: "Scott Webb", url: "https://commons.wikimedia.org/wiki/File:CN_Tower,_Toronto,_Canada_(Unsplash_DJ_kOgH5u0o).jpg", license: "CC0" } },
    facts: [
      { icon: "calendar", label: "Main intakes", value: "September, January and May" },
      { icon: "cap", label: "Bachelor's", value: "Usually 4 years" },
      { icon: "clock", label: "Master's", value: "1 to 2 years" },
      { icon: "passport", label: "Student visa", value: "Study permit, usually with a PAL" },
    ],
    why: [
      { title: "University or college", body: "Choose a research degree or a shorter, job-focused college diploma." },
      { title: "Quality of life", body: "Safe, diverse cities with established Bangladeshi communities." },
      { title: "Co-op options", body: "Many courses include paid work terms built into the programme." },
      { title: "Work after study", body: "Eligible graduates of eligible programmes can apply for a post-graduation work permit." },
    ],
    cities: ["Toronto", "Vancouver", "Montreal", "Ottawa", "Calgary", "Halifax"],
    subjects: ["Computer science", "Engineering", "Business", "Supply chain", "Healthcare", "Hospitality"],
    universities: ["University of Toronto", "University of British Columbia", "McGill University", "University of Waterloo", "McMaster University", "University of Alberta"],
    budget: ["Tuition, set by each institution", "Living costs, highest in Toronto and Vancouver", "Proof of funds for the study permit", "Health insurance, depending on province", "Biometrics and application fees"],
    visa: { name: "Canadian study permit", steps: ["Accept a letter of acceptance", "Obtain a provincial attestation letter (PAL) where required", "Prepare proof of funds", "Apply online and give biometrics", "Wait for the decision and port of entry letter"] },
    work: "Students can usually work part-time during study within set limits, and eligible graduates of eligible programmes can apply for a post-graduation work permit. These rules have changed recently, so check the current position with us.",
    faqs: [
      { q: "What is a PAL?", a: "A provincial attestation letter confirms your place within a province's allocation. Most new study permit applicants need one; your college or university provides it." },
      { q: "College or university: which is better?", a: "It depends on your goals and budget. Colleges are shorter and practical; universities suit research and professional degrees. We compare both for you." },
    ],
  },
  {
    slug: "study-in-australia",
    code: "AU",
    name: "Australia",
    formName: "Australia",
    tagline: "Top-ranked universities, two intakes a year.",
    intro:
      "Australia offers highly ranked universities, a strong student support system and an outdoor lifestyle. The student visa looks closely at your study plan, so we help you show why each choice makes sense.",
    image: { src: "/images/destinations/australia.jpg", alt: "The Sydney Opera House on the harbour", position: "50% 50%", credit: { author: "Dietmar Rabich", url: "https://commons.wikimedia.org/wiki/File:Sydney_(AU),_Opera_House_--_2019_--_3054.jpg", license: "CC BY-SA 4.0" } },
    facts: [
      { icon: "calendar", label: "Main intakes", value: "February and July" },
      { icon: "cap", label: "Bachelor's", value: "Usually 3 years" },
      { icon: "clock", label: "Master's", value: "1.5 to 2 years" },
      { icon: "passport", label: "Student visa", value: "Subclass 500, with a CoE" },
    ],
    why: [
      { title: "Ranked universities", body: "Several Australian universities sit among the world's best." },
      { title: "Two intakes", body: "February and July starts give you more than one chance a year." },
      { title: "Support for students", body: "Strong orientation, academic help and student rights protection." },
      { title: "Work after study", body: "Eligible graduates can apply for a Temporary Graduate visa (subclass 485)." },
    ],
    cities: ["Sydney", "Melbourne", "Brisbane", "Perth", "Adelaide", "Canberra"],
    subjects: ["Information technology", "Engineering", "Nursing", "Accounting", "Data science", "Hospitality"],
    universities: ["University of Melbourne", "University of Sydney", "Australian National University", "UNSW Sydney", "Monash University", "University of Queensland"],
    budget: ["Tuition, set by each university", "Living costs, highest in Sydney", "Overseas Student Health Cover (OSHC)", "Visa application charge", "Flights and first-month setup"],
    visa: { name: "Student visa (subclass 500)", steps: ["Accept your offer and pay the deposit", "Receive your Confirmation of Enrolment (CoE)", "Arrange OSHC health cover", "Prepare your genuine student statement and funds", "Apply online and give biometrics"] },
    work: "Student visa holders can usually work limited hours during study, and eligible graduates can apply for a Temporary Graduate visa. Conditions change, so confirm the current rules with us.",
    faqs: [
      { q: "What is the genuine student requirement?", a: "Your application must show you genuinely intend to study. We help you explain your course choice, background and plans clearly and honestly." },
      { q: "Can I bring my family?", a: "Some students can include family members, depending on the course and visa rules. Ask us early, because it changes the funds you need to show." },
    ],
  },
  {
    slug: "study-in-germany",
    code: "DE",
    name: "Germany",
    formName: "Germany",
    tagline: "Low tuition at public universities, strong engineering.",
    intro:
      "Germany draws students with public universities that charge little or no tuition, English-taught master's courses and a strong industry base. Applications reward a close match between your degree and the course.",
    image: { src: "/images/destinations/germany.jpg", alt: "The Brandenburg Gate in Berlin in the morning", position: "50% 50%", credit: { author: "Thomas Wolf", url: "https://commons.wikimedia.org/wiki/File:Brandenburger_Tor_morgens.jpg", license: "CC BY-SA 3.0" } },
    facts: [
      { icon: "calendar", label: "Main intakes", value: "Winter (October) and Summer (April)" },
      { icon: "cap", label: "Bachelor's", value: "Usually 3 years" },
      { icon: "clock", label: "Master's", value: "Usually 2 years" },
      { icon: "passport", label: "Student visa", value: "National visa for study" },
    ],
    why: [
      { title: "Low tuition", body: "Most public universities charge little or no tuition; you pay a semester contribution." },
      { title: "Engineering and tech", body: "World-class technical universities with links to German industry." },
      { title: "English-taught master's", body: "Hundreds of master's courses are taught fully in English." },
      { title: "Stay to work", body: "Graduates can apply for a residence permit to look for work after their degree." },
    ],
    cities: ["Berlin", "Munich", "Hamburg", "Frankfurt", "Aachen", "Stuttgart"],
    subjects: ["Mechanical engineering", "Computer science", "Electrical engineering", "Data science", "Renewable energy", "Management"],
    universities: ["Technical University of Munich", "LMU Munich", "Heidelberg University", "Humboldt University of Berlin", "RWTH Aachen University", "Technical University of Berlin"],
    budget: ["The semester contribution, and tuition at some universities and states", "Funds in a blocked account for living costs", "Health insurance", "Visa fee", "Flights and first-month setup"],
    visa: { name: "German national visa for study", steps: ["Receive your admission letter", "Open a blocked account and deposit the required funds", "Arrange health insurance", "Book your appointment with the German mission", "Attend with your complete file"] },
    work: "International students can usually work a limited number of days a year, and graduates can apply for a residence permit to look for a job. Check the current limits with us.",
    faqs: [
      { q: "Do I need to speak German?", a: "Not for English-taught courses, but basic German helps daily life and part-time work. Some bachelor's courses are only taught in German." },
      { q: "What is uni-assist?", a: "Many universities ask international applicants to apply through uni-assist, which checks your documents first. We tell you which route each course uses." },
    ],
  },
  {
    slug: "study-in-ireland",
    code: "IE",
    name: "Ireland",
    formName: "Ireland",
    tagline: "An English-speaking European base for tech and pharma.",
    intro:
      "Ireland is home to the European offices of many global tech and pharmaceutical companies. One-year master's courses and an English-speaking setting make it a popular alternative to the UK.",
    image: { src: "/images/destinations/ireland.jpg", alt: "The Long Room library at Trinity College Dublin", position: "50% 50%", credit: { author: "Diliff", url: "https://commons.wikimedia.org/wiki/File:Long_Room_Interior,_Trinity_College_Dublin,_Ireland_-_Diliff.jpg", license: "CC BY-SA 4.0" } },
    facts: [
      { icon: "calendar", label: "Main intakes", value: "September, some in January" },
      { icon: "cap", label: "Bachelor's", value: "3 to 4 years" },
      { icon: "clock", label: "Master's", value: "Usually 1 year" },
      { icon: "passport", label: "Student visa", value: "Study visa, then Stamp 2" },
    ],
    why: [
      { title: "Industry on the doorstep", body: "Global tech, pharma and finance firms have major offices in Ireland." },
      { title: "One-year master's", body: "Finish a postgraduate degree in about twelve months." },
      { title: "English-speaking EU", body: "Study in English inside the European Union." },
      { title: "Stay to work", body: "Eligible graduates can apply to stay under the Third Level Graduate Programme." },
    ],
    cities: ["Dublin", "Cork", "Galway", "Limerick", "Maynooth"],
    subjects: ["Computer science", "Data analytics", "Pharmaceutical science", "Finance", "Business", "Engineering"],
    universities: ["Trinity College Dublin", "University College Dublin", "University of Galway", "University College Cork", "Dublin City University", "University of Limerick"],
    budget: ["Tuition, set by each university", "Living costs, highest in Dublin", "Private medical insurance", "Visa and registration fees", "Flights and first-month setup"],
    visa: { name: "Irish study visa", steps: ["Accept your offer and pay the deposit", "Prepare evidence of funds and insurance", "Apply online and submit your documents", "Receive your visa", "Register for your Stamp 2 permission after arrival"] },
    work: "Students with Stamp 2 can usually work limited hours, and eligible graduates can apply under the Third Level Graduate Programme. Confirm the current rules with us.",
    faqs: [
      { q: "Is Ireland cheaper than the UK?", a: "It depends on the city and course. Dublin rents are high; other cities cost less. We compare the full cost for your shortlist." },
      { q: "Can I apply for January?", a: "Some courses offer January starts, but most begin in September. We tell you which courses on your list have both." },
    ],
  },
  {
    slug: "study-in-malaysia",
    code: "MY",
    name: "Malaysia",
    formName: "Malaysia",
    tagline: "International degrees closer to home, at lower cost.",
    intro:
      "Malaysia offers branch campuses of UK and Australian universities alongside strong local universities, at a lower overall cost and only a short flight from Dhaka.",
    image: { src: "/images/destinations/malaysia.jpg", alt: "The Petronas Twin Towers in Kuala Lumpur at sunset", position: "50% 50%", credit: { author: "James Kerwin", url: "https://commons.wikimedia.org/wiki/File:The_Twins_SE_Asia_2019_(49171985716).jpg", license: "CC BY 2.0" } },
    facts: [
      { icon: "calendar", label: "Main intakes", value: "Several a year, often Feb, Jul and Sep" },
      { icon: "cap", label: "Bachelor's", value: "Usually 3 years" },
      { icon: "clock", label: "Master's", value: "1 to 2 years" },
      { icon: "passport", label: "Student visa", value: "Student Pass, via EMGS" },
    ],
    why: [
      { title: "Lower total cost", body: "Tuition and living costs are generally lower than in the UK or Australia." },
      { title: "Branch campuses", body: "Earn a degree from a UK or Australian university on its Malaysian campus." },
      { title: "Close to home", body: "A short flight from Dhaka and a familiar climate and food." },
      { title: "Transfer options", body: "Some programmes let you finish your degree at a partner campus abroad." },
    ],
    cities: ["Kuala Lumpur", "Selangor", "Penang", "Johor Bahru", "Cyberjaya"],
    subjects: ["Computer science", "Business", "Engineering", "Accounting", "Hospitality", "Media"],
    universities: ["Universiti Malaya", "Monash University Malaysia", "University of Nottingham Malaysia", "Taylor's University", "Sunway University", "Heriot-Watt University Malaysia"],
    budget: ["Tuition, set by each university", "Living costs, modest outside Kuala Lumpur", "EMGS processing and insurance fees", "Visa fee", "Flights and first-month setup"],
    visa: { name: "Malaysian Student Pass", steps: ["Accept your offer", "The university applies to EMGS for your approval letter", "Receive your visa approval letter", "Travel and complete the medical check", "Collect your Student Pass"] },
    work: "Student Pass holders have limited permission to work part-time, usually during breaks. Check the current conditions with us.",
    faqs: [
      { q: "Is a Malaysian branch campus degree the same as the home campus?", a: "Branch campus degrees are typically awarded by the home university. We confirm how each university issues its degrees." },
      { q: "How long does the Student Pass take?", a: "Processing times vary through the year. Apply as soon as you accept your offer, and we track the application with you." },
    ],
  },
];

export const countryBySlug = (slug: string) => countries.find((c) => c.slug === slug);
export const countryPath = (slug: string) => `/destinations/${slug}`;

/** Hub-page content: reasons, factors and steps, written for GAC. */
export const reasons: { icon: IconName; title: string; body: string }[] = [
  { icon: "cap", title: "A stronger education", body: "Reach universities, courses and research that may not exist at home." },
  { icon: "target", title: "A career edge", body: "Employers value the adaptability, communication and independence you build abroad." },
  { icon: "globe", title: "A wider world", body: "Live with new languages, ideas and cultures every day, not just on holiday." },
  { icon: "userCheck", title: "Personal growth", body: "Managing life in a new country builds confidence and problem-solving skills." },
  { icon: "users", title: "A global network", body: "Classmates, lecturers and alumni become contacts for the rest of your career." },
];

export const factors: { icon: IconName; title: string; body: string }[] = [
  { icon: "globe", title: "The right country for you", body: "Match the destination to your goals, budget and where you want to work later." },
  { icon: "wallet", title: "The full cost", body: "Add up tuition, living costs, insurance, travel and visa fees, not just tuition." },
  { icon: "cap", title: "University and course", body: "Look at the course content, teaching quality and graduate outcomes, not only rankings." },
  { icon: "spark", title: "Scholarships", body: "Check merit and need-based awards early; many close months before the intake." },
  { icon: "passport", title: "Visa process", body: "Know the student visa rules, funds and timelines for your destination." },
  { icon: "clock", title: "Work during and after study", body: "Understand part-time work limits and post-study work options." },
];

export const hubSteps: { icon: IconName; title: string; body: string }[] = [
  { icon: "chat", title: "One-to-one counselling", body: "We learn your goals and build a shortlist around your profile." },
  { icon: "file", title: "Document preparation", body: "Transcripts, SOP, references and test results, checked and organised." },
  { icon: "layers", title: "Applications", body: "We submit, track and follow up every application to its deadline." },
  { icon: "message", title: "Interview coaching", body: "Practice for university and visa interviews until you feel ready." },
  { icon: "plane", title: "Offer and visa", body: "We help you accept the right offer, file the visa and prepare to fly." },
];
