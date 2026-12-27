import Link from "next/link";

import { MeshGradient } from "@components/site/ui";

import { Brand } from "./brand";

type AuthShellProps = {
  /** Shown on the right of the header, such as the account and a sign-out. */
  aside?: React.ReactNode;
  children: React.ReactNode;
};

/**
 * The frame of every sign-in and apply screen, in the public site's look: the
 * cream ground with the flowing silk behind it, the logo back to the site, and
 * the card in the middle.
 */
export const AuthShell = ({ aside, children }: AuthShellProps) => (
  <div className="s-site relative isolate flex min-h-svh flex-col overflow-hidden bg-background text-foreground">
    <MeshGradient className="inset-0 h-full w-full" />
    <header className="flex items-center justify-between gap-4 px-5 pt-5 sm:px-8 sm:pt-7">
      <Link
        href="/"
        className="inline-flex rounded-full py-1 pr-2 transition-opacity hover:opacity-80"
      >
        <Brand />
      </Link>
      {aside}
    </header>
    {/* `main` so these screens expose a landmark, and screen readers can jump
        past the logo straight to the form. */}
    <main className="flex flex-1 items-center justify-center px-4 pt-8 pb-16 sm:pt-10 sm:pb-24">
      {children}
    </main>
  </div>
);
