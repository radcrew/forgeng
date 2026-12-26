import { MapPin } from "lucide-react";

import type { Role } from "@constants/site";
import { cn } from "@utils";

// The dot color of each family, matching its first panel.
const FAMILY_DOT = { engineering: "bg-panel-amber", data: "bg-panel-sky", design: "bg-panel-rose" } as const;

/**
 * A role drawn as a job post: the job a student trains for. The Roles page
 * uses it as a card, and each role page shows it large and tilted.
 */
export function JobCard({ role, className }: { role: Role; className?: string }) {
  return (
    <div
      className={cn(
        "flex h-full flex-col rounded-[1.75rem] bg-white p-6 shadow-[0_30px_70px_-50px_rgba(11,12,14,0.5)] ring-1 ring-line/70",
        className,
      )}
    >
      <p className="flex items-center justify-between gap-3 text-xs font-semibold text-graphite">
        <span className="flex items-center gap-2">
          <span aria-hidden="true" className={cn("h-2.5 w-2.5 rounded-full", FAMILY_DOT[role.family])} />
          Junior role
        </span>
        <span className="flex items-center gap-1">
          <MapPin aria-hidden="true" className="h-3.5 w-3.5" />
          Remote
        </span>
      </p>
      <p className="u-title mt-6 text-2xl leading-tight text-ink">{role.name}</p>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-graphite">{role.short}</p>
      <ul className="mt-6 flex flex-wrap gap-1.5">
        {role.tools.slice(0, 3).map((tool) => (
          <li key={tool} className="rounded-full bg-sand px-2.5 py-1 text-xs font-semibold text-ink">
            {tool}
          </li>
        ))}
      </ul>
    </div>
  );
}
