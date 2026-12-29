import { Logo } from "@components/brand/logo";

/** The logo and name, set like the public site's header. */
export const Brand = () => (
  <span className="flex items-center gap-2.5">
    <Logo size={28} priority />
    <span className="u-display text-xl text-ink">Forgeng</span>
  </span>
);
