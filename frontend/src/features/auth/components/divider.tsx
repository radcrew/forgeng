/** A line with a word in the middle. The lines stop short of the word, so it reads on glass. */
export const Divider = ({ label = "or" }: { label?: string }) => (
  <div className="my-1 flex items-center gap-3 text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase">
    <span className="h-px flex-1 bg-border" />
    {label}
    <span className="h-px flex-1 bg-border" />
  </div>
);
