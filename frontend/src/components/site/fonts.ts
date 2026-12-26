import { Inter, Outfit } from "next/font/google";

// The public site has its own type, separate from the signed-in app. Headings
// use Outfit, a light geometric sans with tight spacing. Body text uses Inter,
// which stays easy to read at small sizes.
const siteDisplay = Outfit({
  variable: "--font-site-display",
  subsets: ["latin"],
});

const siteBody = Inter({
  variable: "--font-site-body",
  subsets: ["latin"],
});

export const siteFontClass = `${siteDisplay.variable} ${siteBody.variable}`;
