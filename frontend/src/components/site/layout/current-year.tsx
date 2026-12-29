"use client";

/**
 * The current year, read in the visitor's browser. The page is built ahead
 * of time, so a year set at build time would go stale on New Year's Day. The
 * built year and the live year can differ, so that mismatch is allowed here.
 */
export function CurrentYear() {
  return <span suppressHydrationWarning>{new Date().getFullYear()}</span>;
}
