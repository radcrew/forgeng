import { cn } from "@utils";

/** Marks sample names and numbers so nobody mistakes them for real ones. */
export function SampleNote({
  children = "Sample content",
  className,
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2 rounded-full bg-glow/60 px-3 py-1 text-xs font-semibold text-forge-deep",
        className,
      )}
    >
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-forge" />
      {children}
    </p>
  );
}
