/**
 * The site's controls, for the shared app components on the sign-in screens:
 * pill buttons and soft, roomy fields. Colors come from the `s-theme` tokens.
 */
// A thick focus ring with a gap, like the site's buttons, so it reads around a black pill.
const pill =
  "h-12 w-full rounded-full text-[0.95rem] font-semibold shadow-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-white";

export const authButton = {
  primary: pill,
  outline: `${pill} border-ink/15 bg-white/70 hover:border-ink/40 hover:bg-white`,
};

export const authInput =
  "h-12 rounded-xl bg-white/85 px-4 text-[0.95rem] shadow-none focus-visible:ring-2 md:text-[0.95rem]";
