import Image from "next/image";

import type { SitePhoto } from "@constants/site";
import { cn } from "@utils";

interface BrowserFrameProps {
  image: SitePhoto;
  /** The address shown in the bar, for example "radcrew.org". */
  domain: string;
  sizes?: string;
  preload?: boolean;
  className?: string;
}

/** A screenshot of a real website, framed as a browser window. */
export function BrowserFrame({ image, domain, sizes = "100vw", preload, className }: BrowserFrameProps) {
  return (
    <figure
      className={cn(
        "overflow-hidden rounded-2xl border border-line bg-white shadow-[0_32px_64px_-32px_rgba(11,12,14,0.45)]",
        className,
      )}
    >
      <div className="flex items-center gap-3 border-b border-line bg-sand/60 px-4 py-2.5">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
        </span>
        <span className="min-w-0 flex-1 truncate rounded-full bg-white px-3 py-1 text-center text-xs text-steel">
          {domain}
        </span>
      </div>
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes={sizes}
        preload={preload}
        className="block h-auto w-full"
      />
    </figure>
  );
}
