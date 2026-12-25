import Link from "next/link";

import { cn } from "@utils";

interface CardProps {
  /** Makes the whole card a link, with a lift on hover. */
  href?: string;
  className?: string;
  children: React.ReactNode;
}

/** A white rounded panel. Used for subjects, steps, people, and guides. */
export function Card({ href, className, children }: CardProps) {
  const classes = cn(
    "flex flex-col overflow-hidden rounded-3xl border border-line bg-white",
    href &&
      "transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-28px_rgba(11,12,14,0.35)] motion-reduce:transition-none motion-reduce:hover:translate-y-0",
    className,
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return <div className={classes}>{children}</div>;
}
