import { PHOTOS, type SitePhoto } from "./photos";

// Text and sample data for the home page. Numbers and names marked as samples
// on the page are placeholders until the program has real ones.

/** The three ways to become an engineer, compared in the problem section. */
export const PATHS = ["Learning alone", "Forgeng", "Paid bootcamp"] as const;

export interface PathRow {
  label: string;
  /** Whether each path in PATHS gives you this, in the same order. */
  has: [boolean, boolean, boolean];
}

export const PATH_ROWS: PathRow[] = [
  { label: "No tuition to pay", has: [true, true, false] },
  { label: "A monthly stipend while you learn", has: [false, true, false] },
  { label: "Real product work, not practice projects", has: [false, true, false] },
  { label: "Senior review on every task", has: [false, true, false] },
  { label: "A team and a mentor beside you", has: [false, true, true] },
  { label: "A track record employers trust", has: [false, true, false] },
  { label: "Introductions to hiring teams", has: [false, true, true] },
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
  /** The picture shown beside the number. */
  visual: "toptal" | "seniors" | "certifications" | "hired";
}

/**
 * Where graduates go. These are placeholder numbers: replace them with the
 * program's real numbers before launch.
 */
export const OUTCOMES: Achievement[] = [
  { value: "12", label: "Toptal-vetted engineers, in the top 3% worldwide", visual: "toptal" },
  { value: "34", label: "senior engineers at product companies", visual: "seniors" },
  { value: "140+", label: "professional certifications earned", visual: "certifications" },
  { value: "78%", label: "hired within six months of graduating", visual: "hired" },
];

export interface Credential {
  name: string;
  issuer: string;
  /** The official badge image, from the issuer's Credly page. */
  image: string;
}

/** Certifications our graduates go after, shown with their official badges. */
export const CREDENTIALS: Credential[] = [
  { issuer: "AWS", name: "Solutions Architect Associate", image: "/site/badges/aws-solutions-architect.png" },
  { issuer: "AWS", name: "Developer Associate", image: "/site/badges/aws-developer.png" },
  { issuer: "Google Cloud", name: "Professional Cloud Architect", image: "/site/badges/gcp-cloud-architect.png" },
  { issuer: "Google Cloud", name: "Professional Cloud Developer", image: "/site/badges/gcp-cloud-developer.png" },
  { issuer: "CNCF", name: "Certified Kubernetes Administrator", image: "/site/badges/cka.png" },
  { issuer: "CNCF", name: "Certified Kubernetes Application Developer", image: "/site/badges/ckad.png" },
  { issuer: "GitHub", name: "GitHub Actions", image: "/site/badges/github-actions.png" },
  { issuer: "MongoDB", name: "Associate Developer", image: "/site/badges/mongodb-developer.png" },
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

/** The cohort supporters are funding now. Placeholder numbers until launch. */
export interface ForgeStep {
  name: string;
  text: string;
}

/**
 * The four moments of the forge in the home page hero. Each one stands for a
 * stage of the program, and the 3D mark changes as each one is reached.
 */
export const FORGE_STEPS: ForgeStep[] = [
  { name: "Heat", text: "Apply and get selected" },
  { name: "Hammer", text: "Train on real work, reviewed line by line" },
  { name: "Quench", text: "Get hired, with the team behind you" },
  { name: "Temper", text: "Give back and forge the next one" },
];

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
