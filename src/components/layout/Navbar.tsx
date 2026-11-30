"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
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
    { href: "/book", label: "Book Appointment" },
  ];

  return (
    <header className="bg-ivory sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-2">
        {/* Logo */}
        <Link href="/" className="text-2xl font-serif text-chocolate">
          Faiza Beauty Salon
        </Link>
        {/* Desktop nav */}
        <nav className="hidden md:flex space-x-6 items-center">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-chocolate hover:text-champagne transition"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/book"
            className="bg-champagne text-chocolate px-4 py-2 rounded hover:bg-chocolate hover:text-ivory transition"
          >
            Book Appointment
          </Link>
        </nav>
        {/* Mobile menu button */}
        <button
          className="md:hidden p-2"
          onClick={toggle}
          aria-label="Toggle navigation"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {/* Mobile drawer */}
      <motion.div
        initial={{ height: 0 }}
        animate={{ height: mobileOpen ? "auto" : 0 }}
        className="md:hidden overflow-hidden bg-ivory"
      >
        <nav className="flex flex-col space-y-2 px-4 py-2">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-chocolate hover:text-champagne transition"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </motion.div>
      <WhatsAppButton />
    </header>
  );
};

export default Navbar;
