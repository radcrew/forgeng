import Image from "next/image";

import type { SitePhoto } from "@constants/site";
import { cn } from "@utils";

interface PhotoFrameProps {
  photo: SitePhoto;
  /** Tailwind aspect class, for example `aspect-[4/5]`. */
  aspect?: string;
  /** The `sizes` hint for responsive images. Defaults to full width. */
  sizes?: string;
  /** Loads the photo early. Use it only for the first photo on a page. */
  preload?: boolean;
  /** Shown over the bottom of the photo, for a name or a short caption. */
  caption?: React.ReactNode;
  /** Use `top` for portraits so faces are not cut off. */
  focus?: "center" | "top";
  className?: string;
}

/** A photo with large rounded corners, cropped to a fixed shape. */
export function PhotoFrame({
  photo,
  aspect = "aspect-[16/10]",
  sizes = "100vw",
  preload,
  caption,
  focus = "center",
  className,
}: PhotoFrameProps) {
  return (
    <figure className={cn("relative overflow-hidden rounded-3xl bg-sand", aspect, className)}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        preload={preload}
        className={cn("object-cover", focus === "top" && "object-[50%_15%]")}
      />
      {caption && (
        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent px-6 pt-16 pb-5 text-paper">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
