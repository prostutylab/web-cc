"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";
import Navlink from "./Navlinks";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", text: "Home" },
  { href: "/about", text: "About Us" },
  { href: "/members", text: "Members" },
  { href: "/events", text: "Events" },
  { href: "/jobs", text: "Jobs" },
];

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <nav className="bg-white fixed top-0 shadow-sm py-2 border-b border-gray-200 w-full z-[500]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo and Brand */}
            <div className="flex items-center space-x-2">
              <img
                src="/favicon.svg"
                alt="BUP Career Club Logo"
                className="w-8 h-8 sm:w-10 sm:h-10"
              />
              <Link
                href={"/"}
                className="text-lg sm:text-xl font-bold text-gray-900"
              >
                BUP Career Club
              </Link>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden  lg:flex items-center space-x-6 xl:space-x-8">
              {links.map((link) => (
                <Navlink
                  path={pathname}
                  key={link.href}
                  href={link.href}
                  text={link.text}
                />
              ))}
              <Link
                href={"/events/education-fest"}
                className=" bg-secondary font-semibold text-white px-3 py-2 xl:px-4 xl:py-2 rounded-full text-xs xl:text-sm cursor-pointer
             hover:opacity-95 transition-all whitespace-nowrap"
              >
                BUP Career & Education Fest
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-gray-700 hover:text-blue-600 p-2"
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Navigation Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden absolute top-16 left-0 right-0 bg-white border-b border-gray-200 shadow-lg">
              <div className="px-4 py-4 space-y-3 flex flex-col items-center">
                {links.map((link) => (
                  <div
                    className="w-full justify-center sm:justify-start flex "
                    key={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <Navlink
                      path={pathname}
                      key={link.href}
                      href={link.href}
                      text={link.text}
                    />
                  </div>
                ))}
                <Link
                  href={"/events/education-fest"}
                  className="w-full text-center  text-white bg-secondary px-4 py-3 rounded-full text-sm font-medium hover:bg-secondary/90 transition-colors mt-2"
                >
                  BUP Career & Education Fest
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>
      <div className="h-20"></div>
    </>
  );
};

export default Navbar;
