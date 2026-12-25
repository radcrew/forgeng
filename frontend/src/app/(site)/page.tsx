import {
  Achievements,
  Help,
  Hero,
  Journey,
  People,
  Problem,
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
    <Achievements />
    <TopStudents />
    <People />
    <Help />
    <TopQuestions />
  </>
);

export default Page;
