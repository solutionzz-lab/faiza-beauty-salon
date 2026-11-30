import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "../ui/Reveal";

type AboutSectionProps = {
  expanded?: boolean;
};

const AboutSection = ({ expanded = false }: AboutSectionProps) => {
  return (
    <section className="py-20 md:py-24 bg-ivory" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial Photo */}
          <Reveal className="lg:col-span-6">
            <div className="relative">
              <div className="relative aspect-[4/5] w-full overflow-hidden border border-champagne/30">
                <Image
                  src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1000&q=85"
                  alt="Luxury beauty artistry at Faiza Beauty Salon"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="hidden sm:block absolute -bottom-6 -right-6 bg-blush/90 backdrop-blur-sm border border-champagne/40 p-6 max-w-xs shadow-sm">
                <p className="font-serif text-xl text-chocolate">
                  &ldquo;Confidence begins when you feel effortlessly yourself.&rdquo;
                </p>
                <p className="text-xs uppercase tracking-[0.2em] text-chocolate-light mt-2">
                  Faiza Beauty Philosophy (Demo)
                </p>
              </div>
            </div>
          </Reveal>

          {/* Editorial Story */}
          <Reveal className="lg:col-span-6 space-y-6" delayMs={120}>
            <p className="text-xs uppercase tracking-[0.28em] text-champagne font-medium">
              Our Philosophy
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-chocolate leading-tight">
              Where Beauty Meets Elegance.
            </h2>
            <p className="text-base text-chocolate-light leading-relaxed">
              At Faiza Beauty Salon, every appointment is crafted as a calm, restorative
              ritual. From intricate bridal transformations to precision hair artistry and
              skin-first facials, we combine international techniques with deeply
              personalized care.
            </p>
            <p className="text-base text-chocolate-light leading-relaxed">
              We believe true luxury lies in thoughtful details: hygienic private suites,
              dermatologist-loved luxury formulations, and artists who listen attentively
              to your vision so you leave feeling radiant and confident.
            </p>

            {expanded && (
              <p className="text-base text-chocolate-light leading-relaxed">
                Whether you are preparing for your wedding day, refreshing your signature
                hair color, or simply taking an unhurried afternoon for self-care, our
                studio is designed to be your serene sanctuary.
              </p>
            )}

            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-champagne/30">
              <div>
                <p className="font-serif text-2xl sm:text-3xl text-chocolate">10+</p>
                <p className="text-xs uppercase tracking-wider text-chocolate-light mt-1">
                  Signature Rituals
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl text-chocolate">100%</p>
                <p className="text-xs uppercase tracking-wider text-chocolate-light mt-1">
                  Hygienic Care
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl text-chocolate">Bespoke</p>
                <p className="text-xs uppercase tracking-wider text-chocolate-light mt-1">
                  Bridal Suites
                </p>
              </div>
            </div>

            {!expanded && (
              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2.5 px-6 py-3 border border-chocolate text-chocolate text-sm tracking-wide hover:bg-chocolate hover:text-ivory transition-colors duration-300"
                >
                  Explore More
                  <ArrowRight size={16} />
                </Link>
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
