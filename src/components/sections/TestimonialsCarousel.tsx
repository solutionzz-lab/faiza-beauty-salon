"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials } from "../../lib/data/testimonials";
import SectionHeading from "../ui/SectionHeading";

const TestimonialsCarousel = () => {
  const [index, setIndex] = useState(0);

  const prev = () =>
    setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  const next = () => setIndex((i) => (i + 1) % testimonials.length);

  const current = testimonials[index];

  return (
    <section className="py-20 md:py-24 bg-ivory" id="testimonials">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Illustrative Client Stories"
          title="Words of Confidence"
          subtitle="Sample demo testimonials illustrating the client experience (placeholder content, not verified reviews)."
        />

        <div className="bg-ivory-dark/70 border border-champagne/35 p-8 sm:p-12 text-center relative">
          <Quote size={32} className="text-champagne mx-auto mb-6 opacity-80" />

          <blockquote className="font-serif text-xl sm:text-2xl text-chocolate leading-relaxed max-w-2xl mx-auto">
            &ldquo;{current.quote}&rdquo;
          </blockquote>

          <div className="mt-7">
            <p className="text-sm font-semibold text-chocolate tracking-wide">
              {current.name}
            </p>
            <p className="text-xs uppercase tracking-[0.2em] text-champagne mt-1">
              {current.service}
            </p>
          </div>

          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="w-10 h-10 rounded-full border border-champagne/50 text-chocolate flex items-center justify-center hover:bg-chocolate hover:text-ivory transition"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex items-center gap-2">
              {testimonials.map((t, i) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`View testimonial ${i + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    i === index ? "w-6 bg-chocolate" : "w-2 bg-champagne/50"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="w-10 h-10 rounded-full border border-champagne/50 text-chocolate flex items-center justify-center hover:bg-chocolate hover:text-ivory transition"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsCarousel;
