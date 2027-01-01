import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";

import { NavigationLoader } from "@components/common";
import { siteFontClass } from "@components/site/fonts";
import { Toaster } from "@components/ui/sonner";
import { AppProviders } from "@providers";

import "./globals.css";

// Anything the system asserts — verdicts, counts, dates, ids, section labels.
const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Forgeng: a software engineering apprenticeship",
    template: "%s | Forgeng",
  },
  description:
    "A fully funded, mentor-led apprenticeship for people anywhere, working with US and Canadian teams. Complete real projects with a monthly stipend while you learn, get code reviews from working engineers, and grow into a professional engineer. No CS degree required.",
  keywords: [
    "software engineering apprenticeship",
    "learn software engineering",
    "mentorship for developers",
    "coding apprenticeship",
    "stipend while you learn programming",
    "software engineering cohort",
    "developer training program",
    "no CS degree required",
    "real projects new developers",
  ],
  authors: [{ name: "Forgeng" }],
  creator: "Forgeng",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [{ url: "/icon.png", sizes: "256x256", type: "image/png" }],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  // No title, description, or address here: every page shares these settings,
  // and Next.js fills the share title and description from each page's own
  // metadata only when they are left out.
  openGraph: {
    siteName: "Forgeng",
    images: [{ url: "/logo.png", alt: "Forgeng" }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    images: ["/logo.png"],
  },
};

// Browser extensions such as Grammarly add attributes to <html> and <body>
// before React loads. suppressHydrationWarning ignores attribute differences
// on these two tags only; mismatches inside the page still warn.
const RootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => (
  <html
    lang="en"
    className={`${siteFontClass} ${jetbrainsMono.variable} h-full antialiased`}
    suppressHydrationWarning
  >
    <body className="min-h-full" suppressHydrationWarning>
      <AppProviders>
        {children}
        <NavigationLoader />
      </AppProviders>
      <Toaster position="top-right" richColors closeButton />
    </body>
  </html>
);

export default RootLayout;
