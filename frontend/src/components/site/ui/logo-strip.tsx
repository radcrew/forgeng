import { cn } from "@utils";

interface LogoStripProps {
  /** A short line above the strip, for example "Our graduates now work at". */
  label?: string;
  items: string[];
  className?: string;
}

/**
 * Names that scroll past in an endless loop. The list is drawn twice for the
 * loop; the copy is hidden from screen readers so each name is read once.
 * With reduced motion the strip stands still.
 */
export function LogoStrip({ label, items, className }: LogoStripProps) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-14 pr-14">
      {items.map((item) => (
        <li key={item} className="text-xl font-extrabold tracking-tight whitespace-nowrap text-steel sm:text-2xl">
          {item}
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
