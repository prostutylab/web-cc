// app/admin/components/AdminSidebar.tsx
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Briefcase,
  Building2,
  FileText,
  Globe,
  LayoutDashboard,
  LogOut,
  Menu,
  Mic,
  Tag,
  Ticket,
  TrainFront,
  UserPlus,
  Users,
  X,
} from "lucide-react";
import { createClient } from "@/utils/supabase/client";

const navItems = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "Members", href: "/admin/members", icon: Users },
  { name: "Registrations", href: "/admin/registrations", icon: Ticket },
  { name: "MIC Registrations", href: "/admin/mic-registrations", icon: Mic },
  {
    name: "Board-In 2026: Express",
    href: "/admin/boardin-express",
    icon: TrainFront,
  },
  { name: "Board-In (2025)", href: "/admin/boardin", icon: UserPlus },
  { name: "CV Bank", href: "/admin/cvbank", icon: FileText },
  { name: "Jobs", href: "/admin/jobs", icon: Briefcase },
  { name: "Coupons", href: "/admin/coupons", icon: Tag },
  { name: "Affiliations", href: "/admin/affiliations", icon: Building2 },
];

// Fixed sidebar from `lg` up. Below that, a top bar with a menu button opens
// the same links in a slide-in drawer (backdrop, Escape, closes on navigation).
export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  // Close the drawer after every navigation.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleLogout = async () => {
    await createClient().auth.signOut();
    router.push("/");
    router.refresh();
  };

  const links = (
    <>
      <nav aria-label="Admin" className="flex-1 space-y-1 overflow-y-auto p-3">
        {navItems.map(({ name, href, icon: Icon }) => {
          const isActive =
            pathname === href ||
            (href !== "/admin" && pathname?.startsWith(`${href}/`));
          return (
            <Link
              key={href}
              href={href}
              aria-current={isActive ? "page" : undefined}
              className="a-nav-link"
            >
              <Icon size={18} aria-hidden="true" />
              {name}
            </Link>
          );
        })}
      </nav>
      <div className="space-y-1 border-t border-white/10 p-3">
        <Link href="/" className="a-nav-link">
          <Globe size={18} aria-hidden="true" />
          View website
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="a-nav-link w-full text-left"
        >
          <LogOut size={18} aria-hidden="true" />
          Log out
        </button>
      </div>
    </>
  );

  const brand = (
    <div className="flex items-center gap-3 px-4 py-5">
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-sm font-bold text-white">
        CC
      </span>
      <div className="leading-tight">
        <p className="text-sm font-bold text-white">BUP Career Club</p>
        <p className="text-micro text-on-dark-muted">Admin panel</p>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col bg-ink lg:flex">
        {brand}
        {links}
      </aside>

      {/* Mobile top bar */}
      <header className="sticky top-0 z-30 flex items-center justify-between bg-ink px-2 lg:hidden">
        <button
          type="button"
          className="a-icon-btn"
          aria-label="Open menu"
          aria-expanded={open}
          aria-controls="admin-drawer"
          onClick={() => setOpen(true)}
        >
          <Menu size={22} />
        </button>
        <p className="text-sm font-bold text-white">Admin panel</p>
        <span className="w-11" aria-hidden="true" />
      </header>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-40 lg:hidden ${open ? "" : "pointer-events-none"}`}
        aria-hidden={!open}
      >
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-black/60 transition-opacity duration-200 ${open ? "opacity-100" : "opacity-0"}`}
        />
        <aside
          id="admin-drawer"
          className={`absolute inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col bg-ink shadow-xl transition-transform duration-200 ${open ? "translate-x-0" : "-translate-x-full"}`}
        >
          <div className="flex items-center justify-between pr-2">
            {brand}
            <button
              type="button"
              className="a-icon-btn"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              tabIndex={open ? 0 : -1}
            >
              <X size={22} />
            </button>
          </div>
          {open && links}
        </aside>
      </div>
    </>
  );
}
