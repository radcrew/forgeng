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
    title: "Financial barriers",
    text: "Training is expensive, and so is daily life. Many graduates have to take any job they can find, and learning stops.",
  },
  {
    title: "The experience gap",
    text: "Junior roles ask for experience, but experience needs a first role. Talented people get stuck in that loop.",
  },
  {
    title: "Platforms favor track records",
    text: "Freelance marketplaces reward reviews and history. A new profile with no record rarely wins a first project.",
  },
];

export interface JourneyStep {
  title: string;
  text: string;
  /** What the student has at the end of the step. */
  outcome: string;
  photo: SitePhoto;
}

/** The path from a first application to a job, and then giving back. */
export const JOURNEY: JourneyStep[] = [
  {
    title: "Apply",
    text: "Tell us who you are and why you want this. It takes about ten minutes, and it is free.",
    outcome: "Your application is read by a person",
    photo: PHOTOS.hackathon,
  },
  {
    title: "Get selected",
    text: "We look for potential, a positive mind, and drive. Not for a degree or a long CV.",
    outcome: "A place in the next cohort",
    photo: PHOTOS.whiteboardSession,
  },
  {
    title: "Train on real work",
    text: "Work remotely on real product tasks with your cohort. RadCrew engineers review every submission, line by line.",
    outcome: "Real experience, with a monthly stipend",
    photo: PHOTOS.pairCoding,
  },
  {
    title: "Get hired",
    text: "Graduate with shipped work, mentor references, and help with interviews.",
    outcome: "A first job as an engineer",
    photo: PHOTOS.developersAtDesks,
  },
];

export interface Achievement {
  value: string;
  label: string;
}

/** Sample numbers until the program has real ones. */
export const ACHIEVEMENTS: Achievement[] = [
  { value: "64", label: "graduates forged across three cohorts" },
  { value: "0", label: "tuition fees, for every student" },
  { value: "2,900", label: "code reviews by working engineers" },
  { value: "78%", label: "of graduates hired within six months" },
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

export interface HelpWay {
  title: string;
  text: string;
  action: string;
}

/** The four ways anyone can keep the forge running. */
export const HELP_WAYS: HelpWay[] = [
  {
    title: "Donate",
    text: "Your gift funds a student's stipend, so they can learn instead of taking any job they can find.",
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
