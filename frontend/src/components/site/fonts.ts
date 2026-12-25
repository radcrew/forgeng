import { Newsreader } from "next/font/google";

// The italic serif for one accent word per headline, as in "They're forged."
// The root layout loads Newsreader upright only, for the signed-in app, so the
// public site loads its italic here and adds it to its own wrapper.
const siteSerif = Newsreader({
  variable: "--font-site-serif",
  subsets: ["latin"],
  style: "italic",
});

export const siteFontClass = siteSerif.variable;
