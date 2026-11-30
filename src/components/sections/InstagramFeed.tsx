import Image from "next/image";
import { Instagram } from "lucide-react";
import { salonConfig } from "../../lib/config";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

const instaPhotos = [
  {
    src: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=600&q=80",
    alt: "Bridal glow look (Demo)",
  },
  {
    src: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=600&q=80",
    alt: "Evening makeup artistry (Demo)",
  },
  {
    src: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80",
    alt: "Signature hair styling (Demo)",
  },
  {
    src: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=600&q=80",
    alt: "Skincare facial ritual (Demo)",
  },
  {
    src: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=600&q=80",
    alt: "Luxury manicure care (Demo)",
  },
  {
    src: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=600&q=80",
    alt: "Salon studio interior (Demo)",
  },
];

const InstagramFeed = () => {
  return (
    <section className="py-20 md:py-24 bg-ivory" id="instagram">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="@FaizaBeautySalon (Demo)"
          title="Follow Our Beauty Journey."
          subtitle="Daily bridal inspirations, behind-the-scenes hair rituals, and studio highlights."
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {instaPhotos.map((photo, idx) => (
            <Reveal key={photo.src} delayMs={idx * 50}>
              <a
                href={salonConfig.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-square block overflow-hidden border border-champagne/30"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-chocolate/0 group-hover:bg-chocolate/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <Instagram size={22} className="text-ivory" />
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href={salonConfig.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 border border-chocolate text-chocolate text-sm tracking-wide hover:bg-chocolate hover:text-ivory transition-colors"
          >
            <Instagram size={16} />
            Follow Us on Instagram
          </a>
        </div>
      </div>
    </section>
  );
};

export default InstagramFeed;
