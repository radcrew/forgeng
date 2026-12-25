import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { ArrowRight } from "lucide-react";

import { cn } from "@utils";

export const buttonStyles = cva(
  "group m-press inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-colors focus-visible:outline-offset-4",
  {
    variants: {
      variant: {
        /** The main action on light grounds. */
        primary: "bg-ink text-paper hover:bg-forge hover:text-ink",
        /** The fire color. Ink text, because white on ember fails contrast. */
        forge: "bg-forge text-ink hover:bg-ink hover:text-paper",
        /** A quieter second choice next to a primary button. */
        outline: "border border-ink/20 bg-white/60 text-ink hover:border-ink hover:bg-white",
        /** The main action on ink grounds. */
        light: "bg-paper text-ink hover:bg-forge",
        /** The second choice on ink grounds. */
        "outline-light": "border border-white/25 text-paper hover:border-paper",
      },
      size: {
        md: "h-11 px-5 text-sm",
        lg: "h-14 px-7 text-base",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

interface ButtonLinkProps extends VariantProps<typeof buttonStyles> {
  href: string;
  /** Adds an arrow that nudges right on hover. */
  arrow?: boolean;
  className?: string;
  children: React.ReactNode;
}

/**
 * Every call to action on the site is a link, so this renders a link styled
 * as a button. Links that leave the site open in a new tab.
 */
export function ButtonLink({ href, arrow, variant, size, className, children }: ButtonLinkProps) {
  const classes = cn(buttonStyles({ variant, size }), className);
  const content = (
    <>
      {children}
      {arrow && (
        <ArrowRight
          aria-hidden="true"
          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
        />
      )}
    </>
  );

  if (href.startsWith("http")) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
