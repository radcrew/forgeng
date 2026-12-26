import { Bricolage_Grotesque, Inter } from "next/font/google";

// The public site has its own type, separate from the signed-in app. Headings
// use Bricolage Grotesque, a modern grotesque with a crafted, slightly warm
// feel. Its optical size axis keeps large headlines tight and small titles
// open. Body text uses Inter, which stays easy to read at small sizes.
const siteDisplay = Bricolage_Grotesque({
  variable: "--font-site-display",
  subsets: ["latin"],
  axes: ["opsz"],
});

const siteBody = Inter({
  variable: "--font-site-body",
  subsets: ["latin"],
});

export const siteFontClass = `${siteDisplay.variable} ${siteBody.variable}`;
