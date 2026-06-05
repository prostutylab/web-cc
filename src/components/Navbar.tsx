"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";

const links = [
  { href: "/", text: "Home" },
  { href: "/about", text: "About Us" },
  { href: "/members", text: "Members" },
  { href: "/alumni", text: "Alumni" },
  { href: "/affiliations", text: "Affiliations" },
  { href: "/events", text: "Events" },
];

const Navbar = () => {
  const pathname = usePathname();
  const { theme, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on navigation
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  if (pathname.startsWith("/admin")) return null;

  return (
    /* pointer-events-none on the wrapper so the transparent area above the card
       doesn't block clicks on the hero content behind it */
    <header className="fixed top-0 left-0 right-0 z-[500] flex justify-center px-3 sm:px-5 pt-3 sm:pt-4 pointer-events-none">
      <div
        className={`w-full max-w-[1280px] rounded-2xl border pointer-events-auto transition-all duration-300 ${
          scrolled
            ? "bg-[#0a1628]/95 backdrop-blur-xl border-white/[0.12] shadow-2xl shadow-black/40"
            : "bg-[#0a1628]/55 backdrop-blur-md border-white/[0.08]"
        }`}
      >
        {/* ── Main bar ── */}
        <nav className="flex items-center justify-between px-4 sm:px-6 h-14" style={{ fontFamily: "var(--font-system)" }}>
          {/* Brand */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <Image
              src="/logo.png"
              alt="BUP Career Club"
              width={28}
              height={28}
              className="object-contain rounded-sm"
            />
            <span className="text-white font-bold text-sm sm:text-[15px] tracking-tight whitespace-nowrap">
              BUP Career Club
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-0.5">
            {links.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3.5 py-1.5 rounded-lg text-[13.5px] font-medium transition-all duration-200 ${
                    isActive
                      ? "text-white bg-white/10"
                      : "text-white/55 hover:text-white hover:bg-white/[0.07]"
                  }`}
                >
                  {link.text}
                </Link>
              );
            })}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-2">
            {/* Dark mode toggle
            <button
              onClick={toggle}
              aria-label="Toggle dark mode"
              className="p-1.5 rounded-lg text-white/55 hover:text-white hover:bg-white/[0.07] transition-all"
            >
              {theme === "dark" ? (
                <Sun className="w-[17px] h-[17px]" />
              ) : (
                <Moon className="w-[17px] h-[17px]" />
              )}
            </button> */}

            <Link
              href="/cv-bank"
              className="hidden sm:inline-flex items-center text-white text-[13px] font-semibold px-5 py-[7px] rounded-full transition-all duration-200 hover:brightness-110 active:scale-95 whitespace-nowrap"
              style={{ backgroundColor: "#1e5fe0" }}
            >
              Talent Hub
            </Link>
            <Link
              href="/jobs"
              className="hidden sm:inline-flex items-center text-white text-[13px] font-semibold px-5 py-[7px] rounded-full transition-all duration-200 hover:brightness-110 active:scale-95 whitespace-nowrap"
              style={{ backgroundColor: "#1e5fe0" }}
            >
              Job Portal
            </Link>

            {/* Hamburger — visible below lg */}
            <button
              className="lg:hidden p-1.5 rounded-lg text-white/55 hover:text-white hover:bg-white/[0.07] transition-all"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? (
                <X className="w-[18px] h-[18px]" />
              ) : (
                <Menu className="w-[18px] h-[18px]" />
              )}
            </button>
          </div>
        </nav>

        {/* ── Mobile dropdown ── */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-white/[0.07] px-3 pt-2 pb-3 flex flex-col gap-0.5" style={{ fontFamily: "var(--font-system)" }}>
            {links.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "text-white bg-white/10"
                      : "text-white/60 hover:text-white hover:bg-white/[0.07]"
                  }`}
                  onClick={() => setMobileOpen(false)}
                >
                  {link.text}
                </Link>
              );
            })}
            <Link
              href="/cv-bank"
              className="mt-2 text-center text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-200 hover:brightness-110 active:scale-95"
              style={{ backgroundColor: "#1e5fe0" }}
              onClick={() => setMobileOpen(false)}
            >
              Talent Hub
            </Link>
            <Link
              href="/jobs"
              className="mt-1 text-center text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-200 hover:brightness-110 active:scale-95"
              style={{ backgroundColor: "#1e5fe0" }}
              onClick={() => setMobileOpen(false)}
            >
              Job Portal
            </Link>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
