import { cn } from "@utils";

interface ContainerProps {
  /** `wide` is for large panels: they use almost the whole screen, with a slim margin. */
  size?: "default" | "wide";
  className?: string;
  children: React.ReactNode;
}

/** Centers content and keeps the same side padding on every page. */
export function Container({ size = "default", className, children }: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full",
        size === "wide" ? "max-w-[90rem] px-3 sm:px-4 lg:px-8" : "max-w-[80rem] px-5 sm:px-8 lg:px-12",
        className,
      )}
    >
      {children}
    </div>
  );
}
