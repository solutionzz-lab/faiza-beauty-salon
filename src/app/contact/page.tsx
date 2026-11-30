import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Phone, Mail, Clock, MessageCircle, Calendar } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import { salonConfig, buildWhatsAppUrl } from "../../lib/config";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Faiza Beauty Salon. View illustrative demo location, opening hours, and WhatsApp concierge.",
};

export default function ContactPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Concierge"
        title="Contact Us"
        subtitle="All contact details, hours, and address below are illustrative placeholder data for this client presentation demo."
      />

      <section className="py-20 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-6 bg-ivory-dark/60 border border-champagne/35 p-8">
            <h2 className="text-2xl font-serif text-chocolate">
              Salon Information (Demo)
            </h2>

            <div className="space-y-4 text-sm text-chocolate-light">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-champagne shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-chocolate">Address</p>
                  <p>{salonConfig.contact.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone size={18} className="text-champagne shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-chocolate">Phone</p>
                  <p>{salonConfig.contact.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail size={18} className="text-champagne shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-chocolate">Email</p>
                  <p>{salonConfig.contact.email}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-2 border-t border-champagne/25">
                <Clock size={18} className="text-champagne shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="font-medium text-chocolate">Opening Hours (Demo)</p>
                  {salonConfig.openingHours.map((slot) => (
                    <p key={slot.days}>
                      <span className="text-chocolate font-medium">{slot.days}:</span>{" "}
                      {slot.hours}
                    </p>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row gap-3">
              <Link
                href="/book"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-chocolate text-ivory text-xs uppercase tracking-[0.18em] hover:bg-champagne hover:text-chocolate transition"
              >
                <Calendar size={14} />
                Book Appointment
              </Link>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 border border-chocolate text-chocolate text-xs uppercase tracking-[0.18em] hover:bg-chocolate hover:text-ivory transition"
              >
                <MessageCircle size={14} />
                WhatsApp Us
              </a>
            </div>
          </div>

          {/* Map & Studio Card */}
          <div className="lg:col-span-7 bg-blush/30 border border-champagne/35 p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-champagne font-medium mb-2">
                Studio Location (Demo)
              </p>
              <h3 className="text-3xl font-serif text-chocolate mb-4">
                Visit Our Luxury Sanctuary
              </h3>
              <p className="text-sm text-chocolate-light leading-relaxed mb-6">
                {salonConfig.contact.mapNote} Complimentary valet parking and private
                bridal lounges can be highlighted here once connected to your real
                Google Maps embed.
              </p>
            </div>

            <div className="border border-champagne/40 bg-ivory p-8 text-center space-y-3">
              <MapPin size={32} className="text-champagne mx-auto" />
              <p className="font-serif text-xl text-chocolate">
                {salonConfig.name}
              </p>
              <p className="text-sm text-chocolate-light">
                {salonConfig.contact.address}
              </p>
              <p className="text-xs text-champagne uppercase tracking-widest pt-2">
                Interactive Map Placeholder (Demo)
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
