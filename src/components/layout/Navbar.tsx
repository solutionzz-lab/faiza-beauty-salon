"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import WhatsAppButton from "../ui/WhatsAppButton";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggle = () => setMobileOpen(!mobileOpen);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/bridal", label: "Bridal" },
    { href: "/gallery", label: "Gallery" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className="bg-ivory sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">
        {/* Logo */}
        <Link href="/" className="text-2xl font-serif text-chocolate tracking-wide">
          Faiza Beauty Salon
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex space-x-6 items-center">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-chocolate hover:text-champagne transition text-sm"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/book"
            className="bg-chocolate text-ivory px-4 py-2 rounded text-sm hover:bg-champagne hover:text-chocolate transition"
          >
            Book Appointment
          </Link>
        </nav>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2 text-chocolate"
          onClick={toggle}
          aria-label="Toggle navigation"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile drawer — plain div, no framer-motion to avoid type issues */}
      <div
        className={`md:hidden overflow-hidden bg-ivory transition-all duration-300 ${
          mobileOpen ? "max-h-96" : "max-h-0"
        }`}
      >
        <nav className="flex flex-col space-y-2 px-4 py-3">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-chocolate hover:text-champagne transition py-1"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/book"
            className="bg-chocolate text-ivory px-4 py-2 rounded text-sm hover:bg-champagne hover:text-chocolate transition text-center"
            onClick={() => setMobileOpen(false)}
          >
            Book Appointment
          </Link>
        </nav>
      </div>

      <WhatsAppButton />
    </header>
  );
};

export default Navbar;
