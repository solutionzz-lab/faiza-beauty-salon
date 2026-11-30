"use client"

import Image from "next/image"
import Link from "next/link"

const HeroSection = () => {
  return (
    <section className="relative h-[80vh] md:h-[90vh] overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1519750168275-c9c4b0be1e4e?auto=format&fit=crop&w=1600&q=80"
        alt="Luxury beauty salon interior"
        fill
        className="object-cover brightness-75"
        priority
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-4xl md:text-6xl font-serif text-ivory mb-4 animate-fade-in">
          Your Beauty, Our Passion.
        </h1>
        <p className="text-lg md:text-xl text-ivory mb-8 max-w-2xl">
          Experience the art of beauty, elegance and confidence at Faiza Beauty Salon.
        </p>
        <div className="flex flex-col md:flex-row gap-4">
          <Link
            href="/book"
            className="inline-block px-6 py-3 bg-champagne text-chocolate rounded hover:bg-chocolate hover:text-ivory transition"
          >
            Book Your Appointment
          </Link>
          <Link
            href="/services"
            className="inline-block px-6 py-3 bg-ivory text-chocolate border border-chocolate rounded hover:bg-chocolate hover:text-ivory transition"
          >
            Explore Our Services
          </Link>
        </div>
      </div>
    </section>
  )
}

export default HeroSection;
