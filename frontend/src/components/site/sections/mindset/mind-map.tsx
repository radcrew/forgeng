import { CURIOUS_QUESTIONS, CURIOUS_TASK } from "@constants/site";

/** One question chip, with a short line that ties it to the task in the middle. */
function Question({ text, side }: { text: string; side: "left" | "right" }) {
  return (
    <li className="relative">
      <span
        aria-hidden="true"
        className={`absolute top-1/2 hidden h-px w-8 bg-ink/20 lg:block ${side === "left" ? "-right-8" : "-left-8"}`}
      />
      <p className="rounded-2xl bg-white/85 px-5 py-4 font-medium text-ink ring-1 ring-white">{text}</p>
    </li>
  );
}

/**
 * Curiosity, drawn under the hero: one small task in the middle, and the
 * questions a curious engineer asks about it before writing any code.
 */
export function MindMap() {
  const left = CURIOUS_QUESTIONS.slice(0, 3);
  const right = CURIOUS_QUESTIONS.slice(3);

  return (
    <figure className="mx-auto grid max-w-6xl gap-4 text-left lg:grid-cols-[1fr_20rem_1fr] lg:items-center lg:gap-16">
      <ul className="order-2 grid gap-3 lg:order-1">
        {left.map((question) => (
          <Question key={question} text={question} side="left" />
        ))}
      </ul>
      <div className="order-1 rounded-[2rem] bg-ink p-7 text-paper shadow-[0_40px_80px_-40px_rgba(11,12,14,0.6)] lg:order-2">
        <figcaption className="s-eyebrow text-white/55">The task</figcaption>
        <p className="u-title mt-4 text-2xl leading-snug">{CURIOUS_TASK}</p>
        <p className="mt-6 text-sm text-forge">Six questions before the first line of code.</p>
      </div>
      <ul className="order-3 grid gap-3">
        {right.map((question) => (
          <Question key={question} text={question} side="right" />
        ))}
      </ul>
    </figure>
  );
}
