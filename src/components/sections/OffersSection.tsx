import Link from "next/link";
import { ArrowRight, Tag } from "lucide-react";
import { specialOffers } from "../../lib/data/offers";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

const OffersSection = () => {
  return (
    <section className="py-20 md:py-24 bg-nude/45" id="offers">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Seasonal Indulgence"
          title="Curated Bridal &amp; Beauty Packages"
          subtitle="All package prices shown below are illustrative demo rates prepared for presentation."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {specialOffers.map((offer, idx) => (
            <Reveal key={offer.id} delayMs={idx * 90}>
              <div className="bg-ivory border border-champagne/40 p-7 flex flex-col justify-between h-full hover:shadow-md transition-shadow">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] bg-blush text-chocolate px-3 py-1 mb-4">
                    <Tag size={11} />
                    {offer.badge}
                  </span>
                  <h3 className="text-2xl font-serif text-chocolate mb-3">
                    {offer.title}
                  </h3>
                  <p className="text-sm text-chocolate-light leading-relaxed mb-6">
                    {offer.description}
                  </p>
                </div>

                <div className="pt-5 border-t border-champagne/30 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-chocolate-light line-through">
                      {offer.originalPrice}
                    </p>
                    <p className="text-xl font-serif text-chocolate font-semibold">
                      {offer.offerPrice}
                    </p>
                  </div>
                  <Link
                    href={`/book?service=${offer.serviceId}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-chocolate text-ivory text-xs uppercase tracking-[0.16em] hover:bg-champagne hover:text-chocolate transition-colors"
                  >
                    Book Offer
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OffersSection;
