"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";

import type { NavItem } from "@constants/site";
import { cn } from "@utils";

/**
 * The look of a header tab: plain text that darkens on hover, with no box
 * around it. The tab of the current page is dark, with a small orange dot.
 */
export const navTabStyles = (active: boolean) =>
  cn(
    "relative inline-flex items-center text-[0.95rem] font-medium transition-colors hover:text-ink",
    active
      ? "text-ink after:absolute after:-bottom-2 after:left-1/2 after:h-1 after:w-1 after:-translate-x-1/2 after:rounded-full after:bg-forge"
      : "text-ink/70",
  );

/** The small label above each column of the menu. */
const columnLabel = "s-eyebrow text-ink/60";

/**
 * A header tab that opens a large glass panel below the bar, for wide
 * screens. The tab is one button, the word and a small arrow. It opens on
 * hover or on click. It closes on Escape, on a press outside it, when the
 * keyboard moves focus away, when a link is followed, or a moment after the
 * mouse leaves. A menu opened by click stays open when the mouse moves away,
 * and Escape returns focus to the button.
 *
 * The panel lists the tracks as text, each with a one-line description, and
 * a side column of extra links. A row gets a soft white wash on hover, and
 * its title turns forge orange.
 */
export function NavMenu({ item, active }: { item: NavItem; active: boolean }) {
  const pathname = usePathname() ?? "/";
  // The panel remembers the page it was opened on, so it closes by itself
  // as soon as a link moves to another page. It also remembers whether the
  // button opened it, so moving the mouse away does not close it then.
  const [openOn, setOpenOn] = useState<{ page: string; byClick: boolean } | null>(null);
  const open = openOn?.page === pathname;
  const byClick = open && openOn?.byClick === true;
  const panelId = useId();
  const root = useRef<HTMLLIElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const cancelClose = () => clearTimeout(closeTimer.current);
  const close = () => {
    cancelClose();
    setOpenOn(null);
  };

  // Never leave a timer running after the header is gone.
  useEffect(() => cancelClose, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (panel.current?.contains(document.activeElement)) toggle.current?.focus();
      setOpenOn(null);
    };
    // A press anywhere outside the tab and its panel closes the menu.
    const onPointerDown = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpenOn(null);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <li
      ref={root}
      // As tall as the bar, so the pointer stays inside on its way down to the panel.
      className="flex h-16 items-center"
      onMouseEnter={() => {
        cancelClose();
        if (!open) setOpenOn({ page: pathname, byClick: false });
      }}
      onMouseLeave={() => {
        // A short wait, so a diagonal move across the bar still reaches the
        // panel. Coming back in before it ends cancels the close.
        if (!byClick) closeTimer.current = setTimeout(close, 300);
      }}
      onBlur={(event) => {
        // Close when the keyboard moves focus to something outside. Focus that
        // goes nowhere, as when Safari presses a link without focusing it, must
        // not close the panel, or the click on that link would be lost.
        const next = event.relatedTarget;
        if (next instanceof Node && !event.currentTarget.contains(next)) close();
      }}
    >
      <button
        ref={toggle}
        type="button"
        onClick={() => setOpenOn(byClick ? null : { page: pathname, byClick: true })}
        aria-expanded={open}
        aria-controls={panelId}
        className={cn(navTabStyles(active), "gap-1", open && "text-ink")}
      >
        {item.label}
        <ChevronDown aria-hidden="true" className={cn("h-4 w-4 transition-transform duration-200", open && "rotate-180")} />
      </button>

      {item.menu && (
        // The panel sits outside the blurred bar's own layer, so its own blur
        // works. The top padding bridges the gap below the bar, so the pointer
        // can move into the panel without closing it. It is always in the
        // page, hidden when closed, so the button always points to it.
        <div ref={panel} id={panelId} hidden={!open} className="absolute inset-x-0 top-full pt-2">
          <div className="grid gap-8 rounded-[1.75rem] border border-white/70 bg-white/60 p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_24px_60px_-24px_rgba(11,12,14,0.18)] backdrop-blur-xl grid-cols-[1fr_14rem] xl:grid-cols-[1fr_16rem] xl:p-10">
            <div>
              <p className={columnLabel}>{item.label}</p>
              <ul className="mt-5 grid grid-cols-2 gap-x-8 gap-y-1">
                {item.menu.map(({ name, href, short }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      onClick={close}
                      className="group -mx-3 block rounded-xl p-3 transition-colors hover:bg-white/40"
                    >
                      <span className="u-title block text-[1.1rem] leading-tight text-ink transition-colors group-hover:text-forge-deep">
                        {name}
                      </span>
                      <span className="mt-1 block text-[0.85rem] leading-snug text-ink/70">{short}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {item.menuLinks && (
              <div className="border-l border-ink/10 pl-8 xl:pl-10">
                <p className={columnLabel}>Start here</p>
                <ul className="mt-5 grid">
                  {item.menuLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={close}
                        className="-mx-3 block rounded-xl px-3 py-2 text-[0.95rem] text-ink/80 transition-colors hover:bg-white/40 hover:text-ink"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </li>
  );
}
