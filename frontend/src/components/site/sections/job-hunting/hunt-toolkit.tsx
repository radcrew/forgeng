import { PanelHeading, PanelSection, panelStyles } from "@components/site/ui";
import { HUNT_TOOLKIT } from "@constants/site";

/** Everything else in the job hunt, as six cards on one colored panel. */
export function HuntToolkit() {
  return (
    <PanelSection id="toolkit">
      <div className={panelStyles("sky")}>
        <PanelHeading eyebrow="4 · To the offer" title="
          Everything else, from your profile to the offer.
        " className="max-w-2xl" />
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {HUNT_TOOLKIT.map(({ title, text, icon: Icon }) => (
            <li key={title} className="rounded-[1.75rem] bg-white/85 p-6 ring-1 ring-white sm:p-7">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-ink text-paper">
                <Icon aria-hidden="true" className="h-5 w-5" />
              </span>
              <h3 className="u-title mt-6 text-xl text-ink">{title}</h3>
              <p className="mt-2 leading-relaxed text-graphite">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </PanelSection>
  );
}
