import { PHOTOS, type SitePhoto } from "./photos";

// Text for the About page.

export interface AboutStory {
  eyebrow: string;
  title: string;
  text: string;
  photo: SitePhoto;
  /** Which bottom corner of the photo the glass card sits in. */
  side: "left" | "right";
  /** Where the photo is centered, so the people stay in view. */
  focus: string;
}

/** What we believe and what we do about it, each over a large photo. */
export const ABOUT_STORIES: AboutStory[] = [
  {
    eyebrow: "What we believe",
    title: "Talent is everywhere. The chance to learn is not.",
    text: "Many graduates have the drive to become great engineers, but they cannot pay for training or find a first role. We think that is a waste of talent, for them and for the industry.",
    photo: PHOTOS.whiteboardSession,
    side: "left",
    focus: "object-[50%_40%]",
  },
  {
    eyebrow: "Our mission",
    title: "We forge job-ready engineers, at no cost to them.",
    text: "We choose graduates with potential, cover their training and give them a monthly stipend, and give them real work reviewed by working engineers, until they are ready for their first job.",
    photo: PHOTOS.chalkboardPlanning,
    side: "right",
    focus: "object-[50%_35%]",
  },
];

export interface AboutPrinciple {
  title: string;
  text: string;
}

/** The three ideas behind how the program runs. */
export const ABOUT_PRINCIPLES: AboutPrinciple[] = [
  {
    title: "Fully funded",
    text: "No tuition fees, and a monthly stipend, so students can focus on learning.",
  },
  {
    title: "Real work",
    text: "Students learn on real product tasks, with reviews from working engineers.",
  },
  {
    title: "Passed forward",
    text: "Graduates support the next cohort, so the program keeps running.",
  },
];
