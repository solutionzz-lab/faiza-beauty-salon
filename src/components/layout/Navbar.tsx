"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, Calendar } from "lucide-react";
import AnnouncementBar from "./AnnouncementBar";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/bridal", label: "Bridal" },
  { href: "/gallery", label: "Gallery" },
  { href: "/team", label: "Team" },
  { href: "/contact", label: "Contact" },
];

const Navbar = () => {
  const pathname = usePathname();
  // Remember which page the menu was opened on, so it closes on navigation
  const [menuOpenOn, setMenuOpenOn] = useState<string | null>(null);
  const mobileOpen = menuOpenOn !== null && menuOpenOn === pathname;
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full">
      <AnnouncementBar />
      <div
        className={`transition-all duration-300 border-b ${
          scrolled
            ? "bg-ivory/95 backdrop-blur-md border-champagne/30 shadow-sm"
            : "bg-ivory border-champagne/20"
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 h-16 md:h-20">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <span className="w-9 h-9 rounded-full bg-chocolate text-champagne flex items-center justify-center font-serif text-lg border border-champagne/40 group-hover:bg-champagne group-hover:text-chocolate transition-colors">
              F
            </span>
            <div className="flex flex-col leading-none">
              <span className="text-xl md:text-2xl font-serif text-chocolate tracking-wide">
                Faiza Beauty Salon
              </span>
              <span className="text-[10px] uppercase tracking-[0.25em] text-chocolate-light mt-0.5 hidden sm:block">
                Luxury Studio
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm tracking-wide transition-colors relative py-1 ${
                    isActive
                      ? "text-chocolate font-medium after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1.5px] after:bg-champagne"
                      : "text-chocolate-light hover:text-chocolate"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/book"
              className="inline-flex items-center gap-2 bg-chocolate text-ivory px-5 py-2.5 text-sm tracking-wide hover:bg-champagne hover:text-chocolate transition-colors duration-300"
            >
              <Calendar size={15} />
              Book Appointment
            </Link>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="lg:hidden p-2 text-chocolate hover:text-champagne transition"
            onClick={() => setMenuOpenOn(mobileOpen ? null : pathname)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 bg-ivory border-t border-champagne/20 ${
            mobileOpen
              ? "visible max-h-[480px] opacity-100"
              : "invisible max-h-0 opacity-0 border-t-0"
          }`}
        >
          <nav
            aria-label="Mobile Navigation"
            className="flex flex-col px-6 py-4 space-y-3"
            onClick={() => setMenuOpenOn(null)}
          >
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`py-1.5 text-base border-b border-champagne/15 transition-colors ${
                    isActive ? "text-chocolate font-medium" : "text-chocolate-light"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/book"
              className="mt-2 inline-flex items-center justify-center gap-2 bg-chocolate text-ivory px-5 py-3 text-sm tracking-wide hover:bg-champagne hover:text-chocolate transition-colors"
            >
              <Calendar size={15} />
              Book Appointment
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
