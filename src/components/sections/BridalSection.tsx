import Image from "next/image";
import Link from "next/link";
import { Check, Sparkles, ArrowRight } from "lucide-react";
import { bridalPackages } from "../../lib/data/bridal";
import Reveal from "../ui/Reveal";

type BridalSectionProps = {
  detailed?: boolean;
};

const BridalSection = ({ detailed = false }: BridalSectionProps) => {
  return (
    <section className="py-20 md:py-24 bg-chocolate text-ivory" id="bridal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          <Reveal className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 text-champagne text-xs uppercase tracking-[0.28em]">
              <Sparkles size={14} />
              <span>The Bridal Atelier</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif leading-tight">
              Your Dream Look, <br />
              <span className="italic text-champagne font-normal">
                Our Signature Touch.
              </span>
            </h2>
            <p className="text-ivory/80 leading-relaxed text-base">
              Your wedding look should feel timeless in person and breathtaking on camera.
              Inside our private bridal suites, our senior artists tailor every detail—from
              skin hydration and airbrush complexion to intricate hair architecture and
              dupatta draping.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/book?service=bridal-makeup"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-champagne text-chocolate text-sm font-medium tracking-wide hover:bg-ivory transition-colors"
              >
                Book Bridal Consultation
                <ArrowRight size={16} />
              </Link>
              {!detailed && (
                <Link
                  href="/bridal"
                  className="inline-flex items-center gap-2 px-6 py-3.5 border border-ivory/40 text-ivory text-sm tracking-wide hover:bg-ivory hover:text-chocolate transition-colors"
                >
                  Explore Bridal Packages
                </Link>
              )}
            </div>
          </Reveal>

          <Reveal className="lg:col-span-6" delayMs={120}>
            <div className="grid grid-cols-2 gap-4">
              <div className="relative aspect-[3/4] overflow-hidden border border-champagne/30">
                <Image
                  src="https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=800&q=85"
                  alt="Signature bridal makeup artistry"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="relative aspect-[3/4] overflow-hidden border border-champagne/30 mt-8">
                <Image
                  src="https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=85"
                  alt="Engagement and nikkah soft-glam makeup"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
          </Reveal>
        </div>

        {/* Bridal Packages */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {bridalPackages.map((pkg, idx) => (
            <Reveal key={pkg.id} delayMs={idx * 100}>
              <div
                className={`h-full flex flex-col justify-between p-7 border transition-colors ${
                  pkg.popular
                    ? "bg-ivory text-chocolate border-champagne"
                    : "bg-chocolate-light/40 text-ivory border-ivory/20"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`text-[10px] uppercase tracking-[0.22em] px-2.5 py-1 ${
                        pkg.popular
                          ? "bg-blush text-chocolate"
                          : "bg-ivory/10 text-champagne"
                      }`}
                    >
                      {pkg.popular ? "Most Requested (Demo)" : pkg.duration}
                    </span>
                    <span className="font-serif text-xl text-champagne font-semibold">
                      {pkg.price}
                    </span>
                  </div>

                  <h3 className="text-2xl font-serif mb-2">{pkg.name}</h3>
                  <p
                    className={`text-sm mb-6 ${
                      pkg.popular ? "text-chocolate-light" : "text-ivory/75"
                    }`}
                  >
                    {pkg.subtitle}
                  </p>

                  <ul className="space-y-2.5 mb-8">
                    {pkg.includes.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm">
                        <Check size={16} className="text-champagne shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/book?service=bridal-makeup"
                  className={`block text-center py-3 text-xs uppercase tracking-[0.2em] font-medium transition-colors ${
                    pkg.popular
                      ? "bg-chocolate text-ivory hover:bg-champagne hover:text-chocolate"
                      : "bg-champagne text-chocolate hover:bg-ivory"
                  }`}
                >
                  Request Demo Booking
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BridalSection;
