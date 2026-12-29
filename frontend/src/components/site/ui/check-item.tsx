import { Check } from "lucide-react";

/** One line of a checklist, with a dark round check mark in front. */
export function CheckItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3 font-medium text-ink">
      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ink/90 text-paper">
        <Check aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={3} />
      </span>
      {children}
    </li>
  );
}
