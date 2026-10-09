"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import {
  isActivePath,
  NAV_LINKS,
  PRIMARY_ACTION,
  SECONDARY_ACTION,
  SITE_NAME,
} from "@/lib/site";

const FOCUSABLE = "a[href], button:not([disabled])";

const Navbar = () => {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu whenever the page changes.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // The menu is only shown below the lg breakpoint, so close it (and release
  // the scroll lock) if the window grows past that.
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setOpen(false);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  // While the menu is open: stop the page behind it from scrolling and move
  // keyboard focus into the menu.
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    cardRef.current?.querySelector<HTMLElement>("#mobile-menu a")?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  // Escape closes the menu. Tab and Shift+Tab loop inside the navbar so focus
  // cannot wander to the page that is dimmed behind the menu.
  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!open) return;
    if (e.key === "Escape") {
      setOpen(false);
      toggleRef.current?.focus();
      return;
    }
    if (e.key !== "Tab") return;
    const items = Array.from(
      cardRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []
    ).filter((el) => el.offsetParent !== null);
    if (items.length === 0) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  if (pathname.startsWith("/admin")) return null;

  return (
    <>
      {/* Dimmed backdrop behind the open menu. Tapping it closes the menu. */}
      {open && (
        <div
          className="fixed inset-0 z-[490] bg-black/60 lg:hidden"
          aria-hidden="true"
          onClick={() => setOpen(false)}
        />
      )}

      {/* pointer-events-none on the wrapper so the transparent area above the card
          doesn't block clicks on the hero content behind it */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-[500] flex justify-center px-3 pt-3 sm:px-5 sm:pt-4">
        <div
          ref={cardRef}
          onKeyDown={onKeyDown}
          className={cn(
            "on-dark pointer-events-auto w-full max-w-[1280px] rounded-2xl border text-white transition-colors duration-300",
            scrolled
              ? "border-white/15 bg-secondary-light/95 shadow-2xl shadow-black/40 backdrop-blur-xl"
              : "border-white/10 bg-secondary-light/70 backdrop-blur-md"
          )}
        >
          {/* ── Main bar ── */}
          <nav
            aria-label="Main"
            className="font-system flex h-14 items-center justify-between px-4 sm:px-6"
          >
            <Link
              href="/"
              className="flex min-h-11 shrink-0 items-center gap-2.5"
            >
              <Image
                src="/logo.png"
                alt=""
                width={28}
                height={28}
                className="rounded-sm object-contain"
              />
              <span className="whitespace-nowrap text-sm font-bold tracking-tight sm:text-[15px]">
                {SITE_NAME}
              </span>
            </Link>

            {/* Desktop links */}
            <div className="hidden items-center gap-0.5 lg:flex">
              {NAV_LINKS.map((link) => {
                const active = isActivePath(pathname, link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "inline-flex min-h-11 items-center rounded-lg px-3.5 text-sm font-medium transition-colors duration-150",
                      active
                        ? "bg-white/15 text-white"
                        : "text-white/85 hover:bg-white/10 hover:text-white"
                    )}
                  >
                    {link.text}
                  </Link>
                );
              })}
            </div>

            {/* Right side. Below sm the two actions live in the menu instead. */}
            <div className="flex items-center gap-2">
              <div className="hidden items-center gap-2 sm:flex">
                <Button href={PRIMARY_ACTION.href} size="sm">
                  {PRIMARY_ACTION.text}
                </Button>
                <Button
                  href={SECONDARY_ACTION.href}
                  size="sm"
                  variant="outline-light"
                >
                  {SECONDARY_ACTION.text}
                </Button>
              </div>

              <button
                ref={toggleRef}
                type="button"
                className="flex h-11 w-11 items-center justify-center rounded-lg text-white/85 transition-colors hover:bg-white/10 hover:text-white lg:hidden"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "Close menu" : "Open menu"}
              >
                {open ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </nav>

          {/* ── Mobile menu ── */}
          {open && (
            <div
              id="mobile-menu"
              className="menu-in font-system flex flex-col gap-1 border-t border-white/10 px-3 pb-3 pt-2 lg:hidden"
            >
              {NAV_LINKS.map((link) => {
                const active = isActivePath(pathname, link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex min-h-12 items-center rounded-xl px-4 text-base font-medium transition-colors duration-150",
                      active
                        ? "bg-white/15 text-white"
                        : "text-white/90 hover:bg-white/10 hover:text-white"
                    )}
                  >
                    {link.text}
                  </Link>
                );
              })}
              {/* Shown once, and only where the bar has no room for them. */}
              <div className="mt-2 grid gap-2 sm:hidden">
                <Button href={PRIMARY_ACTION.href} fullWidth>
                  {PRIMARY_ACTION.text}
                </Button>
                <Button
                  href={SECONDARY_ACTION.href}
                  variant="outline-light"
                  fullWidth
                >
                  {SECONDARY_ACTION.text}
                </Button>
              </div>
            </div>
          )}
        </div>
      </header>
    </>
  );
};

export default Navbar;
