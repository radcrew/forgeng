import { PHOTOS, type SitePhoto } from "./photos";

// Text and sample data for the home page. Numbers and names marked as samples
// on the page are placeholders until the program has real ones.

export interface HomeProblem {
  title: string;
  text: string;
}

/** Why talented graduates stay stuck, in their own terms. */
export const PROBLEMS: HomeProblem[] = [
  {
    title: "No money to study",
    text: "Courses cost money, and so does rent. Most graduates have to take any outside job, and learning stops.",
  },
  {
    title: "No experience, no job",
    text: "Every junior job asks for experience. But you cannot get experience without a first job.",
  },
  {
    title: "Freelancing is closed to beginners",
    text: "Freelance sites reward reviews and history. A new account with no reviews almost never wins work.",
  },
];

export interface JourneyStep {
  title: string;
  text: string;
  /** What the student has at the end of the step. */
  outcome: string;
}

/** The path from a first application to a job, and then giving back. */
export const JOURNEY: JourneyStep[] = [
  {
    title: "Apply",
    text: "Tell us who you are and why you want this. It takes about ten minutes, and it is free.",
    outcome: "Your application is read by a person",
  },
  {
    title: "Get selected",
    text: "We look for potential, a positive mind, and drive. Not for a degree or a long CV.",
    outcome: "A place in the next cohort",
  },
  {
    title: "Get paid to learn",
    text: "Work on real tasks with a cohort. Senior engineers review every submission, line by line.",
    outcome: "A monthly stipend and real experience",
  },
  {
    title: "Get hired",
    text: "Graduate with shipped work, mentor references, and help with interviews.",
    outcome: "A first job as an engineer",
  },
];

export interface Achievement {
  value: string;
  label: string;
}

/** Sample numbers until the program has real ones. */
export const ACHIEVEMENTS: Achievement[] = [
  { value: "64", label: "graduates forged across three cohorts" },
  { value: "$0", label: "paid by any student, ever" },
  { value: "2,900", label: "code reviews by working engineers" },
  { value: "78%", label: "of graduates hired within six months" },
];

export interface TopStudent {
  name: string;
  photo: SitePhoto;
  before: string;
  now: string;
  quote: string;
}

/** Sample students until real graduates agree to be featured. */
export const TOP_STUDENTS: TopStudent[] = [
  {
    name: "Amara O.",
    photo: PHOTOS.womanBlazer,
    before: "Retail shift lead",
    now: "Backend engineer",
    quote: "The stipend let me quit my night shifts and study full time.",
  },
  {
    name: "Daniel C.",
    photo: PHOTOS.manSmiling,
    before: "Stuck on tutorials",
    now: "Frontend engineer",
    quote: "Real tasks taught me more in a month than a year of videos.",
  },
  {
    name: "Lena M.",
    photo: PHOTOS.womanWhiteShirt,
    before: "Call center agent",
    now: "QA automation engineer",
    quote: "Every review showed me exactly what a senior engineer would do.",
  },
  {
    name: "Grace M.",
    photo: PHOTOS.womanBraids,
    before: "Biology graduate",
    now: "Data engineer",
    quote: "No CS degree, and nobody cared. They cared that I kept going.",
  },
];

export interface Mentor {
  name: string;
  photo: SitePhoto;
  role: string;
}

/** Sample mentors until real ones agree to be featured. */
export const MENTORS: Mentor[] = [
  { name: "Martin H.", photo: PHOTOS.engineerOffice, role: "Staff engineer, 15 years" },
  { name: "Sofia R.", photo: PHOTOS.womanLaptop, role: "Senior frontend engineer" },
  { name: "Jonas B.", photo: PHOTOS.youngManGlasses, role: "Backend engineer and former student" },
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

export interface HelpWay {
  title: string;
  text: string;
  action: string;
}

/** The four ways anyone can keep the forge running. */
export const HELP_WAYS: HelpWay[] = [
  {
    title: "Donate",
    text: "Your gift pays a student's stipend, so they can learn instead of taking any job they can find.",
    action: "Make a donation",
  },
  {
    title: "Mentor",
    text: "Give a few hours a week to review code and answer questions. Your experience is the training.",
    action: "Become a mentor",
  },
  {
    title: "Hire a graduate",
    text: "Meet engineers who have already shipped real work and been reviewed by seniors.",
    action: "Meet our graduates",
  },
  {
    title: "Sponsor a student",
    text: "Fund one student from their first task to their first job, and follow their progress.",
    action: "Sponsor a student",
  },
];

export interface Question {
  question: string;
  answer: string;
}

/** The questions people ask most before they apply. The full list is on /faq. */
export const TOP_QUESTIONS: Question[] = [
  {
    question: "Is it really free?",
    answer: "Yes. Students never pay a fee. Selected students also get a monthly stipend for as long as they keep pace with the program.",
  },
  {
    question: "Do I need experience or a computer science degree?",
    answer: "No. We choose people for their potential, their positive mind, and their drive. Many of our students start with almost no coding experience.",
  },
  {
    question: "How do you choose students?",
    answer: "A person reads every application. If yours stands out, we send a short task and then have a conversation with you. You hear back within a week.",
  },
  {
    question: "Where does the money come from?",
    answer: "From donors, sponsors, and partner companies, and from graduates who give back once they are hired.",
  },
];
