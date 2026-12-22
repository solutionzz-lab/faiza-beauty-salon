"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { services, ServiceCategory } from "../../lib/data/services";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

type ServicesGridProps = {
  showAll?: boolean;
};

const categories: ("All" | ServiceCategory)[] = [
  "All",
  "Makeup",
  "Hair",
  "Skincare",
  "Nails & Mehndi",
];

const ServicesGrid = ({ showAll = true }: ServicesGridProps) => {
  const [activeCategory, setActiveCategory] = useState<"All" | ServiceCategory>("All");

  // Filter first, then limit, so every category tab has results on the home page
  const matching =
    activeCategory === "All"
      ? services
      : services.filter((item) => item.category === activeCategory);
  const filteredServices = showAll ? matching : matching.slice(0, 6);

  return (
    <section className="py-20 md:py-24 bg-ivory-dark/60" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Curated Menu"
          title="Signature Beauty &amp; Salon Services"
          subtitle="Thoughtfully crafted treatments using luxury formulations. All listed starting prices are illustrative demo rates."
        />

        {/* Category Filter */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {categories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 text-xs uppercase tracking-[0.18em] border transition-colors duration-200 ${
                  active
                    ? "bg-chocolate text-ivory border-chocolate"
                    : "bg-ivory text-chocolate border-champagne/40 hover:border-chocolate"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service, idx) => (
            <Reveal key={service.id} delayMs={(idx % 3) * 80}>
              <article className="group bg-ivory border border-champagne/30 flex flex-col h-full overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="relative h-64 w-full overflow-hidden">
                  <Image
                    src={service.image}
                    alt={`${service.name} at Faiza Beauty Salon`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <span className="absolute top-3 left-3 bg-ivory/95 text-chocolate text-[10px] uppercase tracking-[0.2em] px-3 py-1 border border-champagne/30">
                    {service.category}
                  </span>
                </div>

                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex items-baseline justify-between gap-2 mb-2">
                      <h3 className="text-xl font-serif text-chocolate">
                        {service.name}
                      </h3>
                      <span className="text-xs font-medium text-champagne shrink-0">
                        {service.price}
                      </span>
                    </div>
                    <p className="text-sm text-chocolate-light leading-relaxed mb-4">
                      {service.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-champagne/25 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs text-chocolate-light">
                      <Clock size={13} className="text-champagne" />
                      {service.duration}
                    </span>
                    <Link
                      href={`/book?service=${service.id}`}
                      className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] font-medium text-chocolate hover:text-champagne transition-colors"
                    >
                      Book Now
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {!showAll && (
          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-chocolate text-ivory text-sm tracking-wide hover:bg-champagne hover:text-chocolate transition-colors"
            >
              View All {services.length} Services
              <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default ServicesGrid;
