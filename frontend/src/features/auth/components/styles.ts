/**
 * The site's controls, for the shared app components on the sign-in and apply screens:
 * pill buttons and soft, roomy fields.
 */
// A thick focus ring with a gap, like the site's buttons, so it reads around a black pill.
const pill =
  "h-12 w-full rounded-full text-[0.95rem] font-semibold shadow-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-white";

export const authButton = {
  primary: pill,
  outline: `${pill} border-ink/15 bg-white/70 hover:border-ink/40 hover:bg-white`,
};

// Glass, like the site's header menu: a light white wash that lets the silk
// behind it show through, a bright top edge, and a soft shadow.
export const authSurface =
  "rounded-[2rem] border-white/70 bg-white/75 shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_30px_70px_-40px_rgba(11,12,14,0.45)] backdrop-blur-xl";

export const authInput =
  "h-12 rounded-xl bg-white/85 px-4 text-[0.95rem] shadow-none focus-visible:ring-2 md:text-[0.95rem]";
