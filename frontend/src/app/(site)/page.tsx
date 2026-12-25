import {
  Achievements,
  Help,
  Hero,
  Journey,
  Problem,
  Projects,
  Team,
  TopQuestions,
  TopStudents,
} from "@components/site/sections/home";

// The home page is a short tour. Each section gives the main idea and links
// to the page that tells the full story. The footer carries the final call to
// action, so the page does not repeat it.
const Page = () => (
  <>
    <Hero />
    <Problem />
    <Journey />
    <Team />
    <Projects />
    <Achievements />
    <TopStudents />
    <Help />
    <TopQuestions />
  </>
);

export default Page;
