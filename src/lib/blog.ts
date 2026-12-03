import type { IconName } from "./content";

/**
 * Blog posts. SAMPLE CONTENT: six starter guides written for the design.
 * They give general advice only (no fees, deadlines or embassy figures, which change),
 * but have a GAC counsellor review every post and set real dates before launch.
 * To add a post, append an object; the list, the detail page, the sitemap and llms.txt pick it up.
 */
export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "tip"; text: string };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: "Admissions" | "Visa" | "Finance" | "Destinations" | "Preparation";
  icon: IconName;
  date: string; // ISO date, DUMMY
  readMins: number;
  author: string;
  /** Cover photo in /public. Stand-ins from Wikimedia Commons: swap for your own and update the credit (or drop it). */
  image: { src: string; alt: string; position?: string; credit?: { author: string; url: string; license: string } };
  body: Block[];
};

export const posts: Post[] = [
  {
    slug: "how-to-choose-a-university-abroad",
    title: "How to choose a university abroad",
    excerpt: "Rankings are one input. Here is how to weigh entry chances, cost, course content and career outcomes together.",
    category: "Admissions",
    icon: "target",
    date: "2026-11-12",
    readMins: 6,
    author: "GAC counselling team",
    image: { src: "/images/blog/university-reading-room.jpg", alt: "A university reading room with long tables, chandeliers and a stained glass window", position: "50% 45%", credit: { author: "Guywelch2000", url: "https://commons.wikimedia.org/wiki/File:Suzzallo_Reading_Room_University_of_Washington_restoration_Seattle_Washington_2026.jpg", license: "CC BY 4.0" } },
    body: [
      { type: "p", text: "Most students start with a ranking table. It is a fair place to begin, but it says little about whether you will get in, whether you can afford it, or whether the course leads where you want to go." },
      { type: "h2", text: "Start with your profile" },
      { type: "p", text: "Write down your grades, your English test score or plan, your budget for tuition and living costs, and the intake you are aiming for. These four facts remove more options than any ranking." },
      { type: "h2", text: "Read the course, not just the name" },
      { type: "ul", items: ["Compare the modules you will actually study", "Check whether there is a placement or project year", "Look at how the course is assessed", "See what graduates of that course go on to do"] },
      { type: "h2", text: "Build a balanced shortlist" },
      { type: "p", text: "Apply to a mix: one or two ambitious choices, a few strong fits and at least one safe option. That way an offer is likely, and you still have a chance at your first choice." },
      { type: "tip", text: "Bring your transcripts to a free GAC consultation and we will sort your options into ambitious, strong and safe for you." },
    ],
  },
  {
    slug: "student-visa-file-checklist",
    title: "Building a student visa file that holds up",
    excerpt: "Most refusals come from gaps and mismatches, not weak students. A checklist for a consistent, complete file.",
    category: "Visa",
    icon: "passport",
    date: "2026-10-28",
    readMins: 7,
    author: "GAC counselling team",
    image: { src: "/images/blog/pen-writing.jpg", alt: "A fountain pen writing on white paper", position: "50% 50%", credit: { author: "Petar Milošević", url: "https://commons.wikimedia.org/wiki/File:Fountain_pen_writing_(literacy).jpg", license: "CC BY-SA 4.0" } },
    body: [
      { type: "p", text: "A visa officer reads your file as one story: who you are, what you will study, how you will pay for it and why you will follow the rules. Every document should tell the same story." },
      { type: "h2", text: "The core documents" },
      { type: "ul", items: ["A valid passport", "Your offer letter, CAS, I-20 or admission letter", "Academic certificates and transcripts", "Your English test result", "Financial documents and sponsor papers"] },
      { type: "h2", text: "Check for consistency" },
      { type: "p", text: "Names, dates of birth, course titles and amounts must match on every page. A spelling difference between your passport and a certificate is a common, avoidable problem." },
      { type: "h2", text: "Prepare for the interview" },
      { type: "p", text: "Be ready to explain why this course, why this university, how it is funded and what you plan to do afterwards. Clear, honest answers matter more than rehearsed ones." },
      { type: "tip", text: "GAC checks every visa file against the latest embassy checklist before it is submitted." },
    ],
  },
  {
    slug: "proof-of-funds-for-student-visa",
    title: "How to show proof of funds for a student visa",
    excerpt: "What embassies mean by proof of funds, what your sponsor needs to prepare, and how to plan it early.",
    category: "Finance",
    icon: "wallet",
    date: "2026-10-09",
    readMins: 5,
    author: "GAC counselling team",
    image: { src: "/images/blog/desk-notebook-laptop.jpg", alt: "A hand holding a phone over an open planner and laptop on a desk", position: "50% 50%", credit: { author: "Shixart1985", url: "https://commons.wikimedia.org/wiki/File:Young_businesswoman_holding_her_smartphone_in_the_home_office.jpg", license: "CC BY 2.0" } },
    body: [
      { type: "p", text: "Almost every student visa asks you to show that you can pay for tuition and living costs. This is called proof of funds. The rules, amounts and accepted documents differ by country, so start by knowing exactly what your embassy expects." },
      { type: "h2", text: "Who can sponsor you" },
      { type: "p", text: "Parents are the most common sponsors. Some countries accept other relatives; each sponsor needs to show their relationship to you and the genuine source of their income." },
      { type: "h2", text: "What your sponsor usually prepares" },
      { type: "ul", items: ["Proof of income, such as salary certificates or business documents", "Income tax returns", "Proof of relationship to you", "A sponsor letter confirming their support", "The financial records your embassy asks for, obtained by your family directly from its own bank"] },
      { type: "h2", text: "Timing matters" },
      { type: "p", text: "Some embassies want funds held for a set period before you apply. Plan early so the dates on your documents line up with your visa application." },
      { type: "h2", text: "Be wary of shortcuts" },
      { type: "p", text: "Funds must be genuine and your family's own. Never accept an offer from anyone to arrange or lend funds for your visa: embassies check carefully, and false documents can lead to refusal and future bans." },
      { type: "tip", text: "Not sure how much to show? GAC works out the amount for your country and course in a study cost plan, and reviews your sponsor documents before you apply. We never arrange funds or obtain bank documents for you." },
    ],
  },
  {
    slug: "ielts-pte-or-moi",
    title: "IELTS, PTE or an MOI letter: which do you need?",
    excerpt: "English requirements vary by country, university and course. How to work out what yours needs.",
    category: "Preparation",
    icon: "file",
    date: "2026-09-18",
    readMins: 4,
    author: "GAC counselling team",
    image: { src: "/images/blog/library-students.jpg", alt: "A two-storey library reading room with students at rows of desks", position: "50% 60%", credit: { author: "Villy Fink Isaksen", url: "https://commons.wikimedia.org/wiki/File:Statsbiblioteket_l%C3%A6sesalen-2.jpg", license: "CC BY-SA 4.0" } },
    body: [
      { type: "p", text: "Most universities ask for proof of English. The accepted tests and the score you need depend on the university, the course and, for the visa, the country." },
      { type: "h2", text: "The common options" },
      { type: "ul", items: ["IELTS Academic", "PTE Academic", "TOEFL iBT", "Duolingo English Test, at some universities", "A medium of instruction (MOI) letter, at some universities"] },
      { type: "h2", text: "Check two requirements" },
      { type: "p", text: "The university sets an English requirement for admission, and the visa may set its own. Make sure the test you take satisfies both." },
      { type: "tip", text: "Your GAC shortlist lists the exact English requirement for every university on it." },
    ],
  },
  {
    slug: "study-in-germany-from-bangladesh",
    title: "Studying in Germany from Bangladesh",
    excerpt: "Public universities, English-taught master's courses and the blocked account: an overview for first-time applicants.",
    category: "Destinations",
    icon: "globe",
    date: "2026-08-30",
    readMins: 6,
    author: "GAC counselling team",
    image: { src: "/images/blog/munich-metro.jpg", alt: "A Munich metro station with large domed lamps and a passing train", position: "50% 50%", credit: { author: "Martin Falbisoner", url: "https://commons.wikimedia.org/wiki/File:Munich_subway_station_Westfriedhof.jpg", license: "CC BY-SA 3.0" } },
    body: [
      { type: "p", text: "Germany is popular with students from Bangladesh for its public universities and its range of English-taught master's courses, particularly in engineering and computer science." },
      { type: "h2", text: "Choosing a course" },
      { type: "p", text: "German universities look closely at how well your previous degree matches the course. Read the module requirements carefully before you apply." },
      { type: "h2", text: "Proof of funds" },
      { type: "p", text: "Students usually show funds through a blocked account. The required amount is set by the German authorities and can change, so always check the current figure." },
      { type: "h2", text: "Plan ahead" },
      { type: "ul", items: ["Check whether you need to apply through a central portal", "Allow time for document evaluation", "Book your visa appointment early"] },
      { type: "tip", text: "GAC helps with German applications, blocked account documents and visa files." },
    ],
  },
  {
    slug: "when-to-start-your-application",
    title: "When should you start your application?",
    excerpt: "A month-by-month view of the year before your intake, from English tests to the flight.",
    category: "Preparation",
    icon: "calendar",
    date: "2026-08-04",
    readMins: 4,
    author: "GAC counselling team",
    image: { src: "/images/blog/airport-dusk.jpg", alt: "An airport terminal and control tower at dusk", position: "50% 60%", credit: { author: "Joe Ravi", url: "https://commons.wikimedia.org/wiki/File:Washington_Dulles_International_Airport_at_Dusk.jpg", license: "CC BY-SA 3.0" } },
    body: [
      { type: "p", text: "Start eight to twelve months before your intake. Tests, applications, offers, financial documents and the visa each take time, and some steps cannot start until the one before is done." },
      { type: "h2", text: "A typical order" },
      { type: "ul", items: ["Consultation and shortlist", "English test", "Applications and statement of purpose", "Offers and acceptance", "Financial documents and visa file", "Visa appointment and decision", "Pre-departure preparation"] },
      { type: "h2", text: "Leave room for surprises" },
      { type: "p", text: "Test dates fill up, universities take time to reply and embassies get busy before each intake. Starting early keeps your options open." },
      { type: "tip", text: "Book a free consultation and GAC will build a timeline for your intake." },
    ],
  },
];

export const postBySlug = (slug: string) => posts.find((p) => p.slug === slug);

/** Newest first. */
export const latestPosts = (n = posts.length) => [...posts].sort((a, b) => b.date.localeCompare(a.date)).slice(0, n);

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** Unique photo credits across all posts, for the footer. */
export const postCredits = () => {
  const seen = new Map<string, NonNullable<Post["image"]["credit"]>>();
  for (const p of posts) if (p.image.credit) seen.set(p.image.credit.url, p.image.credit);
  return [...seen.values()];
};

/** Plain text of a post, for llms.txt and word counts. */
export const postText = (p: Post) =>
  p.body.map((b) => (b.type === "ul" ? b.items.map((i) => `- ${i}`).join("\n") : b.text)).join("\n\n");
