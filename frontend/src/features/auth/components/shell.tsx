import Link from "next/link";

import { siteFontClass } from "@components/site/fonts";
import { MeshGradient } from "@components/site/ui";
import { cn } from "@utils";

import { Brand } from "./brand";

/**
 * The frame of every sign-in screen, in the public site's look: the cream
 * ground with the flowing silk behind it, the logo back to the site, and the
 * card in the middle. The site palette reaches the shared components through
 * the `s-theme` tokens.
 */
export const AuthShell = ({ children }: { children: React.ReactNode }) => (
  <div
    className={cn(
      siteFontClass,
      "s-site s-theme relative isolate flex min-h-svh flex-col overflow-hidden bg-background text-foreground",
    )}
  >
    <MeshGradient className="inset-0 h-full w-full" />
    <header className="px-5 pt-5 sm:px-8 sm:pt-7">
      <Link
        href="/"
        className="inline-flex rounded-full py-1 pr-2 transition-opacity hover:opacity-80"
      >
        <Brand />
      </Link>
    </header>
    {/* `main` so these screens expose a landmark, and screen readers can jump
        past the logo straight to the form. */}
    <main className="flex flex-1 items-center justify-center px-4 pt-8 pb-16 sm:pt-10 sm:pb-24">
      {children}
    </main>
  </div>
);
