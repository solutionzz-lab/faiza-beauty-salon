import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-[82vh] md:min-h-[88vh] flex items-center overflow-hidden bg-chocolate">
      {/* Background Editorial Image */}
      <Image
        src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1800&q=85"
        alt="Luxury salon sanctuary at Faiza Beauty Salon"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center opacity-75 scale-105 transition-transform duration-[2000ms]"
      />

      {/* Refined Editorial Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-chocolate/90 via-chocolate/65 to-chocolate/35" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="max-w-2xl animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-ivory/10 backdrop-blur-sm border border-champagne/40 text-champagne text-xs uppercase tracking-[0.25em] mb-6">
            <Sparkles size={13} />
            <span>Bespoke Beauty &amp; Bridal Studio</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif text-ivory leading-[1.08] tracking-tight">
            Your Beauty, <br />
            <span className="text-champagne italic font-normal">Our Passion.</span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-ivory/85 leading-relaxed max-w-xl">
            Experience the art of beauty, elegance and confidence at Faiza Beauty Salon.
            Personalized bridal artistry, luminous skin rituals, and signature hair
            design in a serene luxury sanctuary.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row gap-4">
            <Link
              href="/book"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-champagne text-chocolate font-medium text-sm tracking-wide hover:bg-ivory transition-colors duration-300"
            >
              Book Your Appointment
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 border border-ivory/60 text-ivory text-sm tracking-wide hover:bg-ivory hover:text-chocolate transition-colors duration-300"
            >
              Explore Our Services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
