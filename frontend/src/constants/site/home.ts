import { PHOTOS, type SitePhoto } from "./photos";

// Text and sample data for the home page. Numbers and names marked as samples
// on the page are placeholders until the program has real ones.

export interface Contrast {
  title: string;
  text: string;
}

/** What stops talented graduates when they climb alone. */
export const ALONE: Contrast[] = [
  {
    title: "No funding",
    text: "Training is expensive, and so is daily life. Most people take any job they can find, and learning stops.",
  },
  {
    title: "No experience",
    text: "Junior roles ask for experience, but experience needs a first role. Talented people get stuck in that loop.",
  },
  {
    title: "No track record",
    text: "Clients and platforms trust history and reviews. A new profile with no record rarely wins a first chance.",
  },
];

/** The same three walls, and how the forge removes each one. */
export const FORGED: Contrast[] = [
  {
    title: "Fully funded",
    text: "No tuition, and a monthly stipend while you train, so learning is your only job.",
  },
  {
    title: "Real experience",
    text: "You ship real product work in a remote team, reviewed line by line by working engineers.",
  },
  {
    title: "A record people trust",
    text: "You leave with shipped work, mentor references, and credentials that open doors.",
  },
];

export interface JourneyStep {
  title: string;
  text: string;
  /** Three short facts about what happens in the step. */
  details: string[];
  /** What the student has at the end of the step. */
  outcome: string;
  photo: SitePhoto;
}

/** The path from a first application to a first job. */
export const JOURNEY: JourneyStep[] = [
  {
    title: "Apply",
    text: "Tell us who you are, what you have built, and why you want this.",
    details: ["No degree or CV required", "Free, about ten minutes", "Apply from anywhere"],
    outcome: "Your application is read by an engineer",
    photo: PHOTOS.stepApply,
  },
  {
    title: "Get selected",
    text: "A short task, then a video conversation with a RadCrew engineer.",
    details: ["Chosen for potential and drive", "An answer within a week", "Honest feedback either way"],
    outcome: "A funded place in the next cohort",
    photo: PHOTOS.stepInterview,
  },
  {
    title: "Train on real work",
    text: "Work remotely on real product tasks with your cohort, as a real team does.",
    details: ["Line-by-line code reviews", "Weekly mentor sessions", "A monthly stipend while you train"],
    outcome: "Shipped work and real experience",
    photo: PHOTOS.stepTrain,
  },
  {
    title: "Get hired",
    text: "Turn your shipped work into a first role, with the team behind you.",
    details: ["Portfolio and references", "Interview preparation", "Introductions to hiring teams"],
    outcome: "A first job as an engineer",
    photo: PHOTOS.stepHired,
  },
];

export interface Achievement {
  value: string;
  label: string;
}

/** Where graduates go. Sample numbers until the program has real ones. */
export const OUTCOMES: Achievement[] = [
  { value: "12", label: "Toptal-vetted engineers, in the top 3% worldwide" },
  { value: "34", label: "senior engineers at product companies" },
  { value: "140+", label: "professional certifications earned" },
  { value: "78%", label: "hired within six months of graduating" },
];

export type BadgeShape = "hex" | "shield" | "medal" | "seal";
export type BadgeTone = "navy" | "gold" | "teal" | "ember" | "violet" | "silver";

export interface Credential {
  issuer: string;
  name: string;
  shape: BadgeShape;
  tone: BadgeTone;
}

/**
 * Credentials our graduates work toward. They are drawn as our own badges
 * with the names only, never with official logos.
 */
export const CREDENTIALS: Credential[] = [
  { issuer: "Toptal", name: "Top 3% Talent", shape: "hex", tone: "navy" },
  { issuer: "AWS", name: "Solutions Architect", shape: "shield", tone: "gold" },
  { issuer: "Google Cloud", name: "Cloud Developer", shape: "medal", tone: "teal" },
  { issuer: "Microsoft", name: "Azure Developer", shape: "seal", tone: "violet" },
  { issuer: "CNCF", name: "Kubernetes Administrator", shape: "hex", tone: "teal" },
  { issuer: "HashiCorp", name: "Terraform Associate", shape: "medal", tone: "silver" },
  { issuer: "MongoDB", name: "Associate Developer", shape: "shield", tone: "ember" },
  { issuer: "Scrum.org", name: "Scrum Developer", shape: "seal", tone: "gold" },
];

export interface Graduate {
  name: string;
  role: string;
  /** The verified badge the graduate holds. */
  badge: string;
  portfolio: string;
  /** The graduate's verified Toptal resume. */
  verified: string;
}

/** Real graduates who now help run the forge. */
export const GRADUATES: Graduate[] = [
  {
    name: "Christopher Da Silva",
    role: "Senior Full-Stack and AI Engineer",
    badge: "Toptal verified, top 3%",
    portfolio: "https://cdsai.dev/",
    verified: "https://www.toptal.com/developers/resume/christopher-da-silva",
  },
  {
    name: "Surya Kant Swain",
    role: "AI and Senior Python Engineer",
    badge: "Toptal verified, top 3%",
    portfolio: "https://suryan.me/",
    verified: "https://www.toptal.com/developers/resume/surya-kant-swain",
  },
];

/** The circle that keeps the forge running, from one cohort to the next. */
export const GIVE_BACK_LOOP = [
  { title: "Forged", text: "Trained on real work" },
  { title: "Hired", text: "A first role, then senior" },
  { title: "Give back", text: "Fund a seat or mentor" },
  { title: "Forge the next", text: "Choose and review a new cohort" },
];

export interface Voice {
  name: string;
  /** What the person does now, shown under the name. */
  role: string;
  quote: string;
  photo: SitePhoto;
}

/**
 * Graduates and supporters in their own words. Sample people until real ones
 * agree to be featured.
 */
export const VOICES: Voice[] = [
  {
    name: "Amara O.",
    role: "Backend engineer, former retail shift lead",
    quote: "The stipend let me leave my night shifts and train full time.",
    photo: PHOTOS.womanBlazer,
  },
  {
    name: "Martin H.",
    role: "Staff engineer and monthly donor",
    quote: "Someone gave me a first chance. Now I fund one every month.",
    photo: PHOTOS.engineerOffice,
  },
  {
    name: "Daniel C.",
    role: "Frontend engineer, former self-taught learner",
    quote: "Real tasks taught me more in a month than a year of videos.",
    photo: PHOTOS.manSmiling,
  },
  {
    name: "Lena M.",
    role: "QA automation engineer, former call center agent",
    quote: "Every review showed me exactly what a senior engineer would do.",
    photo: PHOTOS.womanWhiteShirt,
  },
  {
    name: "Sofia R.",
    role: "Startup founder, hired two graduates",
    quote: "They shipped in their first week. They had done it all before.",
    photo: PHOTOS.womanLaptop,
  },
  {
    name: "Grace M.",
    role: "Data engineer, former biology graduate",
    quote: "No computer science degree, and nobody cared. They cared that I kept going.",
    photo: PHOTOS.womanBraids,
  },
];

/** Sample company and fund names for the supporter strip. */
export const SUPPORTERS = [
  "Northwind",
  "Halcyon Labs",
  "Brightpath Fund",
  "Copperline",
  "Meridian Ventures",
  "Tessellate",
  "Open Door Foundation",
];

/** The cohort that supporters are funding now. Sample numbers. */
export const OPEN_COHORT = { name: "Cohort 4", seats: 20, funded: 12 };

export interface HelpWay {
  title: string;
  text: string;
  action: string;
}

/** The four ways anyone can keep the forge running. */
export const HELP_WAYS: HelpWay[] = [
  {
    title: "Sponsor a seat",
    text: "Fund one student from their first task to their first job, with a progress update every month.",
    action: "Sponsor a seat",
  },
  {
    title: "Give monthly",
    text: "A monthly gift keeps stipends steady, so no student has to stop halfway.",
    action: "Give monthly",
  },
  {
    title: "Mentor",
    text: "Review code and answer questions a few hours a week. Your experience is the training.",
    action: "Become a mentor",
  },
  {
    title: "Hire a graduate",
    text: "Meet engineers who have already shipped real work and passed senior reviews.",
    action: "Meet our graduates",
  },
];

export interface Question {
  question: string;
  answer: string;
}

/** The questions people ask most before they apply. The full list is on /faq. */
export const TOP_QUESTIONS: Question[] = [
  {
    question: "Is it really fully funded?",
    answer: "Yes. There is no tuition. Selected students also receive a monthly stipend for as long as they keep pace with the program.",
  },
  {
    question: "Do I need experience or a computer science degree?",
    answer: "No. We choose people for their potential, their positive mind, and their drive. Many of our students start with almost no coding experience.",
  },
  {
    question: "How do you choose students?",
    answer: "A RadCrew engineer reads every application. If yours stands out, we send a short task and then have a conversation with you. You hear back within a week.",
  },
  {
    question: "Is the program remote?",
    answer: "Yes, fully. You train from home with a cohort and with RadCrew engineers, using the same tools a remote team uses at work.",
  },
];
