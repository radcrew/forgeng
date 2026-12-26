import { cn } from "@utils";

interface ContainerProps {
  /**
   * `narrow` is for reading text, such as a guide or a story. `wide` lets a
   * landing section use almost the whole screen.
   */
  size?: "default" | "narrow" | "wide";
  className?: string;
  children: React.ReactNode;
}

/** Centers content and keeps the same side padding on every page. */
export function Container({ size = "default", className, children }: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-5 sm:px-8 lg:px-12",
        size === "narrow" ? "max-w-3xl" : size === "wide" ? "max-w-[120rem]" : "max-w-[80rem]",
        className,
      )}
    >
      {children}
    </div>
  );
}
