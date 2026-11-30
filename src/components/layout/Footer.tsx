import Link from "next/link";
import { Facebook, Instagram, MapPin, Phone, Mail, Clock } from "lucide-react";
import { salonConfig } from "../../lib/config";

const Footer = () => {
  return (
    <footer className="bg-chocolate text-ivory pt-16 pb-8 border-t border-champagne/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-ivory/15">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-full bg-champagne text-chocolate flex items-center justify-center font-serif text-lg">
                F
              </span>
              <h3 className="text-2xl font-serif text-ivory tracking-wide">
                {salonConfig.name}
              </h3>
            </div>
            <p className="text-sm text-ivory/80 leading-relaxed">
              Where timeless artistry meets serene luxury. Dedicated to bespoke bridal,
              makeup, hair, and skincare experiences that celebrate your natural confidence.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={salonConfig.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full border border-ivory/25 flex items-center justify-center hover:bg-champagne hover:text-chocolate hover:border-champagne transition"
              >
                <Instagram size={16} />
              </a>
              <a
                href={salonConfig.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full border border-ivory/25 flex items-center justify-center hover:bg-champagne hover:text-chocolate hover:border-champagne transition"
              >
                <Facebook size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm uppercase tracking-[0.2em] text-champagne mb-4 font-medium">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm text-ivory/80">
              <li><Link href="/" className="hover:text-champagne transition">Home</Link></li>
              <li><Link href="/about" className="hover:text-champagne transition">About Us</Link></li>
              <li><Link href="/services" className="hover:text-champagne transition">Services Menu</Link></li>
              <li><Link href="/bridal" className="hover:text-champagne transition">Bridal Makeup</Link></li>
              <li><Link href="/gallery" className="hover:text-champagne transition">Gallery</Link></li>
              <li><Link href="/team" className="hover:text-champagne transition">Our Team</Link></li>
              <li><Link href="/book" className="hover:text-champagne transition">Book Appointment</Link></li>
            </ul>
          </div>

          {/* Signature Services */}
          <div>
            <h4 className="text-sm uppercase tracking-[0.2em] text-champagne mb-4 font-medium">
              Signature Services
            </h4>
            <ul className="space-y-2.5 text-sm text-ivory/80">
              <li><Link href="/book?service=bridal-makeup" className="hover:text-champagne transition">Bridal Makeup</Link></li>
              <li><Link href="/book?service=party-makeup" className="hover:text-champagne transition">Party & Evening Glam</Link></li>
              <li><Link href="/book?service=hair-coloring" className="hover:text-champagne transition">Balayage & Hair Coloring</Link></li>
              <li><Link href="/book?service=facial-skincare" className="hover:text-champagne transition">Facial & Skincare</Link></li>
              <li><Link href="/book?service=hair-treatments" className="hover:text-champagne transition">Silk Hair Treatments</Link></li>
              <li><Link href="/book?service=mehndi" className="hover:text-champagne transition">Bridal Mehndi</Link></li>
            </ul>
          </div>

          {/* Demo Contact & Hours */}
          <div className="space-y-3">
            <h4 className="text-sm uppercase tracking-[0.2em] text-champagne mb-4 font-medium">
              Salon Info (Demo)
            </h4>
            <p className="text-sm text-ivory/80 flex items-start gap-2.5">
              <MapPin size={16} className="text-champagne shrink-0 mt-0.5" />
              <span>{salonConfig.contact.address}</span>
            </p>
            <p className="text-sm text-ivory/80 flex items-center gap-2.5">
              <Phone size={16} className="text-champagne shrink-0" />
              <span>{salonConfig.contact.phone}</span>
            </p>
            <p className="text-sm text-ivory/80 flex items-center gap-2.5">
              <Mail size={16} className="text-champagne shrink-0" />
              <span>{salonConfig.contact.email}</span>
            </p>
            <div className="pt-2 space-y-1">
              <p className="text-xs uppercase tracking-wider text-champagne flex items-center gap-1.5">
                <Clock size={13} /> Opening Hours (Demo)
              </p>
              {salonConfig.openingHours.map((slot) => (
                <p key={slot.days} className="text-xs text-ivory/75">
                  <span className="text-ivory/95">{slot.days}:</span> {slot.hours}
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-ivory/70 text-center md:text-left">
          <p>
            © {new Date().getFullYear()} {salonConfig.name}. All rights reserved. (Illustrative Demo Website)
          </p>
          <p className="text-champagne/90 tracking-wide">
            Crafted with care by 100Solutionz
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
