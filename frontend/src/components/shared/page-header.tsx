import type { ReactNode } from "react";

interface PageHeaderProps {
  title: string;
  description?: ReactNode;
  /** Primary actions (e.g. "New Cohort" button) aligned to the right on md+. */
  actions?: ReactNode;
}

export function PageHeader({ title, description, actions }: PageHeaderProps) {
  return (
    <div className="flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <h1 className="u-display text-[2rem] leading-[1.08] break-words sm:text-4xl">
          {title}
        </h1>
        {description && (
          <p className="mt-2.5 leading-relaxed text-balance text-graphite">
            {description}
          </p>
        )}
      </div>
      {actions && <div className="shrink-0">{actions}</div>}
    </div>
  );
}
