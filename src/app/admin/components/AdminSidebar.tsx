// app/admin/components/AdminSidebar.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { createClient } from "@/utils/supabase/client";
import { useRouter } from "next/navigation";

const navItems = [
  { name: "Dashboard", href: "/admin" },
  { name: "Members", href: "/admin/members" },
  { name: "Registrations", href: "/admin/registrations" },
  { name: "MIC Registrations", href: "/admin/mic-registrations" },
  { name: "Board-In", href: "/admin/boardin" },
  { name: "CV Bank", href: "/admin/cvbank" },
  { name: "Jobs", href: "/admin/jobs" },
  { name: "Coupons", href: "/admin/coupons" },
  { name: "Affiliations", href: "/admin/affiliations" },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  };

  return (
    <aside className="w-64  text-black bg-white flex flex-col">
      <div className="p-6 border-b border-gray-700">
        <h1 className="text-2xl font-bold">Admin Panel</h1>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/admin" && pathname?.startsWith(item.href));

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-black hover:bg-primary hover:text-white"
              }`}
            >
              <span className="font-medium">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gray-700">
        <button
          onClick={handleLogout}
          className="w-full px-4 py-3 bg-red-600 hover:bg-red-700 rounded-lg font-medium transition-colors"
        >
          Logout
        </button>
      </div>
    </aside>
  );
}
