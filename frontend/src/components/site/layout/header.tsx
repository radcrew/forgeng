"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

import { Logo } from "@components/brand/logo";
import { ButtonLink } from "@components/site/ui";
import { APPLY_LINK, MAIN_NAV, orbStyle, SIGN_IN_LINK, SUPPORT_LINK } from "@constants/site";
import { cn } from "@utils";

import { NavMenu, navTabStyles } from "./nav-menu";

/**
 * A floating, rounded header that stays at the top while the page scrolls.
 * On wide screens it shows the tabs. On phones and tablets the tabs move
 * into a menu that opens below the bar.
 */
export function Header() {
  const pathname = usePathname() ?? "/";
  // The menu remembers the page it was opened on, so it closes by itself as
  // soon as any link moves to another page.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const setOpen = (value: boolean) => setOpenOn(value ? pathname : null);
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  const toggle = useRef<HTMLButtonElement>(null);

  // Escape closes the phone menu, as people expect from any menu, and sends
  // focus back to the menu button so keyboard users keep their place.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpenOn(null);
      toggle.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div className="relative mx-auto max-w-[80rem]">
        <div className="flex h-16 items-center justify-between gap-4 rounded-full border border-white/60 bg-white/40 pr-2.5 pl-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_18px_40px_-26px_rgba(11,12,14,0.35)] backdrop-blur-2xl backdrop-saturate-150">
          <Link href="/" className="flex shrink-0 items-center gap-2.5" onClick={() => setOpen(false)}>
            <Logo size={28} />
            <span className="u-display text-xl text-ink">Forgeng</span>
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {MAIN_NAV.map((link) =>
                link.menu ? (
                  <NavMenu key={link.href} item={link} active={isActive(link.href)} />
                ) : (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={isActive(link.href) ? "page" : undefined}
                      className={navTabStyles(isActive(link.href))}
                    >
                      {link.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href={SIGN_IN_LINK.href}
              className="hidden px-3 text-[0.9375rem] font-medium text-graphite transition-colors hover:text-ink xl:block"
            >
              {SIGN_IN_LINK.label}
            </Link>
            <ButtonLink href={SUPPORT_LINK.href} variant="outline" className="hidden sm:inline-flex">
              {SUPPORT_LINK.label}
            </ButtonLink>
            <ButtonLink href={APPLY_LINK.href}>{APPLY_LINK.label}</ButtonLink>
            <button
              ref={toggle}
              type="button"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="flex h-11 w-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-sand lg:hidden"
            >
              {open ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open && (
          <nav
            id="site-menu"
            aria-label="Main"
            className="absolute inset-x-0 top-full mt-2 max-h-[calc(100svh-6rem)] overflow-y-auto overscroll-contain rounded-3xl border border-white/60 bg-white/70 p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_24px_48px_-24px_rgba(11,12,14,0.4)] backdrop-blur-2xl backdrop-saturate-150 lg:hidden"
          >
            <ul>
              {MAIN_NAV.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className={cn(
                      "block rounded-2xl px-4 py-3.5 text-lg font-semibold transition-colors",
                      isActive(link.href) ? "bg-sand text-ink" : "text-ink hover:bg-sand/70",
                    )}
                  >
                    {link.label}
                  </Link>
                  {link.menu && (
                    <ul className="mb-2 grid gap-0.5 pl-3 sm:grid-cols-2">
                      {link.menu.map(({ name, href, icon: Icon, glow }) => (
                        <li key={href}>
                          <Link
                            href={href}
                            onClick={() => setOpen(false)}
                            className="flex items-center gap-3 rounded-2xl px-3 py-2.5 font-medium text-graphite transition-colors hover:bg-sand/70 hover:text-ink"
                          >
                            <span className="flex h-8 w-8 items-center justify-center rounded-lg text-white" style={orbStyle(glow)}>
                              <Icon aria-hidden="true" className="h-4 w-4" />
                            </span>
                            {name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
            <div className="mt-3 grid gap-2 border-t border-line pt-3 sm:hidden">
              <ButtonLink href={SUPPORT_LINK.href} variant="outline" size="lg">
                {SUPPORT_LINK.label}
              </ButtonLink>
            </div>
            <Link
              href={SIGN_IN_LINK.href}
              onClick={() => setOpen(false)}
              className="mt-2 block rounded-2xl px-4 py-3 text-center font-medium text-graphite hover:bg-sand/70"
            >
              {SIGN_IN_LINK.label}
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
