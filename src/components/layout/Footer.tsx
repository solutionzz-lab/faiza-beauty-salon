"use client";

import Link from "next/link";
import { Facebook, Instagram, Twitter } from "lucide-react";

const Footer = () => (
  <footer className="bg-chocolate text-ivory py-8">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
      <div>
        <h3 className="text-2xl font-serif mb-2">Faiza Beauty Salon</h3>
        <p className="text-sm">Premium beauty salon offering bespoke services for every occasion.</p>
      </div>
      <div>
        <h4 className="font-semibold mb-2">Quick Links</h4>
        <ul className="space-y-1">
          <li><Link href="/" className="hover:underline">Home</Link></li>
          <li><Link href="/about" className="hover:underline">About Us</Link></li>
          <li><Link href="/services" className="hover:underline">Services</Link></li>
          <li><Link href="/gallery" className="hover:underline">Gallery</Link></li>
          <li><Link href="/contact" className="hover:underline">Contact</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="font-semibold mb-2">Contact</h4>
        <p className="text-sm">Phone: +1 (555) 123‑4567 (demo)</p>
        <p className="text-sm">Email: info@faizabeauty.demo</p>
        <p className="text-sm">Address: 123 Luxury Ave, Glamour City (demo)</p>
        <div className="flex space-x-3 mt-2">
          <a href="#" aria-label="Facebook" className="hover:text-champagne"><Facebook size={20} /></a>
          <a href="#" aria-label="Instagram" className="hover:text-champagne"><Instagram size={20} /></a>
          <a href="#" aria-label="Twitter" className="hover:text-champagne"><Twitter size={20} /></a>
        </div>
      </div>
    </div>
    <div className="border-t border-ivory mt-6 pt-4 text-center text-xs">
      © {new Date().getFullYear()} Faiza Beauty Salon. All rights reserved.<br />
      Crafted with care by 100Solutionz.
    </div>
  </footer>
);

export default Footer;
