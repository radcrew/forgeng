"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown } from "lucide-react";

import { type NavItem, orbStyle } from "@constants/site";
import { cn } from "@utils";

/** The look of a header tab, shared by plain tabs and tabs with a menu. */
export const navTabStyles = (active: boolean) =>
  cn(
    "rounded-full px-4 py-2 text-[0.9375rem] font-medium transition-colors",
    active ? "bg-white/70 text-ink shadow-[0_1px_2px_rgba(11,12,14,0.06)]" : "text-graphite hover:bg-white/50 hover:text-ink",
  );

/**
 * A header tab with a large menu panel below the bar, for wide screens. It
 * opens on hover, or with the small arrow button for keyboard users, and it
 * closes on Escape, when focus leaves it, or when a link is followed. A menu
 * opened with the button stays open when the mouse moves away, and Escape
 * returns focus to the button.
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
  const toggle = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (panel.current?.contains(document.activeElement)) toggle.current?.focus();
      setOpenOn(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpenOn(null);

  return (
    <li
      onMouseEnter={() => {
        if (!open) setOpenOn({ page: pathname, byClick: false });
      }}
      onMouseLeave={() => {
        if (!byClick) close();
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) close();
      }}
    >
      <div className="flex items-center">
        <Link href={item.href} aria-current={active ? "page" : undefined} className={cn(navTabStyles(active), "pr-2")}>
          {item.label}
        </Link>
        <button
          ref={toggle}
          type="button"
          onClick={() => setOpenOn(byClick ? null : { page: pathname, byClick: true })}
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={`${item.label} menu`}
          className="-ml-1 flex h-8 w-7 items-center justify-center rounded-full text-graphite transition-colors hover:text-ink"
        >
          <ChevronDown aria-hidden="true" className={cn("h-4 w-4 transition-transform", open && "rotate-180")} />
        </button>
      </div>

      {item.menu && (
        // The top padding bridges the gap below the bar, so the pointer can
        // move into the panel without closing it. The panel is solid, because
        // a blur inside the blurred bar would not show. It is always in the
        // page, hidden when closed, so the button always points to it.
        <div ref={panel} id={panelId} hidden={!open} className="absolute inset-x-0 top-full pt-2">
          <div className="grid gap-2 rounded-[2rem] border border-white bg-paper p-3 shadow-[0_30px_60px_-30px_rgba(11,12,14,0.45)] lg:grid-cols-[1fr_17rem]">
            <ul className="grid gap-1 sm:grid-cols-2">
              {item.menu.map(({ name, href, short, icon: Icon, glow }) => (
                <li key={href}>
                  <Link href={href} onClick={close} className="flex items-center gap-4 rounded-2xl p-4 transition-colors hover:bg-white">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white shadow-[0_8px_20px_-8px_rgba(11,12,14,0.5)]" style={orbStyle(glow)}>
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block font-semibold text-ink">{name}</span>
                      <span className="block text-sm text-graphite">{short}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/learn#roles"
              onClick={close}
              className="group flex flex-col justify-between gap-8 rounded-[1.5rem] bg-ink p-6 text-paper"
            >
              <span className="s-eyebrow text-white/55">Not sure where to start?</span>
              <span>
                <span className="u-title block text-2xl leading-tight">See a working day in each role.</span>
                <span className="mt-4 flex items-center gap-2 text-sm font-semibold text-forge">
                  Explore the roles
                  <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </span>
            </Link>
          </div>
        </div>
      )}
    </li>
  );
}
