import type { Logo } from "@constants/site";
import { cn } from "@utils";

interface LogoStripProps {
  /** A short line above the strip, for example "The tools students ship with". */
  label?: string;
  items: Logo[];
  className?: string;
}

/**
 * Logos that scroll past in an endless loop, each in its brand color with its
 * name beside it. The list is drawn twice for the loop; the copy is hidden
 * from screen readers so each name is read once. With reduced motion the
 * strip stands still.
 */
export function LogoStrip({ label, items, className }: LogoStripProps) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-12 pr-12 sm:gap-16 sm:pr-16">
      {items.map((logo) => (
        <li key={logo.name} className="flex items-center gap-3 whitespace-nowrap">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="h-7 w-7 shrink-0 sm:h-8 sm:w-8">
            <path d={logo.path} fill={logo.color} />
          </svg>
          <span className="u-title text-lg text-ink sm:text-xl">{logo.name}</span>
        </li>
      ))}
    </ul>
  );

  return (
    <div className={className}>
      {label && (
        <p className="text-center text-xs font-semibold tracking-[0.18em] text-steel uppercase">{label}</p>
      )}
      <div className={cn("s-marquee-mask overflow-hidden", label && "mt-8")}>
        <div className="s-marquee flex w-max">
          {row(false)}
          {row(true)}
        </div>
      </div>
    </div>
  );
}
