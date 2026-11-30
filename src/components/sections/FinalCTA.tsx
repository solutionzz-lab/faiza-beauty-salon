import Link from "next/link";
import { Calendar, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "../../lib/config";

const FinalCTA = () => {
  return (
    <section className="py-20 md:py-24 bg-blush/45 border-t border-champagne/30" id="cta">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-xs uppercase tracking-[0.28em] text-champagne font-medium mb-3">
          Reserve Your Moment
        </p>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-chocolate mb-5">
          Ready to Feel Beautiful?
        </h2>
        <p className="text-base text-chocolate-light max-w-xl mx-auto leading-relaxed mb-8">
          Whether it is your wedding morning or an afternoon of self-care, our artists
          are ready to craft a look that feels unmistakably yours.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/book"
            className="inline-flex items-center gap-2.5 px-8 py-4 bg-chocolate text-ivory text-sm tracking-wide hover:bg-champagne hover:text-chocolate transition-colors"
          >
            <Calendar size={16} />
            Book Your Appointment
          </Link>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-8 py-4 border border-chocolate text-chocolate text-sm tracking-wide hover:bg-chocolate hover:text-ivory transition-colors"
          >
            <MessageCircle size={16} />
            Message on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
