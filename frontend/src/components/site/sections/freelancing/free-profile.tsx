import { BadgeCheck } from "lucide-react";

import { FREELANCE_PROFILE } from "@constants/site";

/**
 * The student's freelance profile, drawn as a card under the hero. It is
 * marked as theirs to fill in, so nobody reads it as a real person.
 */
export function FreeProfile() {
  const { title, overview, skills, facts } = FREELANCE_PROFILE;

  return (
    <figure className="mx-auto max-w-3xl rounded-[2rem] bg-white p-6 text-left shadow-[0_40px_90px_-50px_rgba(11,12,14,0.55)] ring-1 ring-line/70 sm:p-8">
      <div className="flex items-center gap-4 sm:gap-5">
        <span aria-hidden="true" className="h-14 w-14 shrink-0 rounded-full sm:h-16 sm:w-16 bg-gradient-to-br from-panel-rose to-panel-amber" />
        <div className="min-w-0 flex-1">
          <figcaption className="flex items-center gap-2 text-sm font-semibold text-graphite">
            Your profile
            <BadgeCheck aria-hidden="true" className="h-4 w-4 text-leaf-deep" />
          </figcaption>
          <p className="u-title mt-1 text-2xl leading-tight text-ink">{title}</p>
        </div>
      </div>
      <p className="mt-6 text-lg leading-relaxed text-ink">{overview}</p>
      <ul className="mt-5 flex flex-wrap gap-2">
        {skills.map((skill) => (
          <li key={skill} className="rounded-full bg-sand px-3 py-1.5 text-sm font-semibold text-ink">
            {skill}
          </li>
        ))}
      </ul>
      <dl className="mt-7 grid gap-3 border-t border-line pt-6 sm:grid-cols-3">
        {facts.map((fact) => (
          <div key={fact.label}>
            <dt className="text-sm text-graphite">{fact.label}</dt>
            <dd className="mt-1 font-semibold text-ink">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}
