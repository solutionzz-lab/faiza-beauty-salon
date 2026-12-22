"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import {
  galleryCategories,
  galleryItems,
  GalleryCategory,
} from "../../lib/data/gallery";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

type GalleryMasonryProps = {
  initialCategory?: GalleryCategory;
  limit?: number;
};

const GalleryMasonry = ({
  initialCategory = "All",
  limit,
}: GalleryMasonryProps) => {
  const [selectedCategory, setSelectedCategory] =
    useState<GalleryCategory>(initialCategory);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const lightboxOpen = lightboxIndex !== null;

  const filtered =
    selectedCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === selectedCategory);

  const visibleItems = limit ? filtered.slice(0, limit) : filtered;

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
    );
  }, [visibleItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % visibleItems.length
    );
  }, [visibleItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  // While the lightbox is open: lock page scroll, keep Tab inside it,
  // and return focus to the clicked photo when it closes.
  useEffect(() => {
    if (!lightboxOpen) return;
    const opener = document.activeElement as HTMLElement | null;
    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    dialogRef.current?.querySelector("button")?.focus();

    const onTab = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const buttons = dialogRef.current?.querySelectorAll("button");
      if (!buttons || buttons.length === 0) return;
      const first = buttons[0];
      const last = buttons[buttons.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onTab);

    return () => {
      window.removeEventListener("keydown", onTab);
      document.documentElement.style.overflow = previousOverflow;
      opener?.focus({ preventScroll: true });
    };
  }, [lightboxOpen]);

  const activeItem =
    lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  return (
    <section className="py-20 md:py-24 bg-ivory" id="gallery">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Portfolio"
          title="Transformations &amp; Studio Moments"
          subtitle="Explore our editorial bridal looks, luminous makeup, dimensional hair color, and serene salon interiors (Demo Portfolio)."
        />

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {galleryCategories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setLightboxIndex(null);
                }}
                className={`px-4 py-2 text-xs uppercase tracking-[0.18em] border transition-colors ${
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

        {/* Responsive Masonry-style Columns */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {visibleItems.map((item, idx) => (
            <Reveal key={item.id} delayMs={(idx % 3) * 70}>
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group relative w-full block break-inside-avoid overflow-hidden border border-champagne/30 text-left focus:outline-none focus:ring-2 focus:ring-champagne"
              >
                <div
                  className={`relative w-full ${
                    item.aspect === "tall"
                      ? "aspect-[3/4]"
                      : item.aspect === "wide"
                      ? "aspect-[4/3]"
                      : "aspect-square"
                  }`}
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-chocolate/0 group-hover:bg-chocolate/55 transition-colors duration-300 flex flex-col justify-between p-5 opacity-0 group-hover:opacity-100">
                    <div className="flex justify-end">
                      <span className="w-9 h-9 rounded-full bg-ivory/90 text-chocolate flex items-center justify-center">
                        <ZoomIn size={16} />
                      </span>
                    </div>
                    <div className="text-ivory">
                      <p className="text-[10px] uppercase tracking-[0.22em] text-champagne">
                        {item.category}
                      </p>
                      <h3 className="text-lg font-serif mt-1">{item.title}</h3>
                    </div>
                  </div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {activeItem && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-chocolate/95 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <div
            className="relative max-w-4xl w-full bg-ivory text-chocolate overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close lightbox"
              className="absolute top-3 right-3 z-20 w-10 h-10 rounded-full bg-chocolate text-ivory flex items-center justify-center hover:bg-champagne hover:text-chocolate transition"
            >
              <X size={20} />
            </button>

            <div className="relative h-[60vh] sm:h-[70vh] w-full bg-chocolate">
              <Image
                src={activeItem.image}
                alt={activeItem.title}
                fill
                sizes="90vw"
                className="object-contain"
              />
              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-ivory/90 text-chocolate flex items-center justify-center hover:bg-champagne transition"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-ivory/90 text-chocolate flex items-center justify-center hover:bg-champagne transition"
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-champagne/30">
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-champagne font-medium">
                  {activeItem.category}
                </p>
                <h3 className="text-xl font-serif text-chocolate">{activeItem.title}</h3>
                <p className="text-sm text-chocolate-light mt-0.5">{activeItem.caption}</p>
              </div>
              <span className="text-xs text-chocolate-light shrink-0">
                {(lightboxIndex ?? 0) + 1} / {visibleItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default GalleryMasonry;
