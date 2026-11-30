"use client"

import Image from "next/image"
import { motion } from "framer-motion"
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
        <motion.h1
          className="text-4xl md:text-6xl font-serif text-ivory mb-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Your Beauty, Our Passion.
        </motion.h1>
        <motion.p
          className="text-lg md:text-xl text-ivory mb-8 max-w-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Experience the art of beauty, elegance and confidence at Faiza Beauty Salon.
        </motion.p>
        <motion.div
          className="flex flex-col md:flex-row gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <Link href="/book" className="inline-block">
            <button className="px-6 py-3 bg-champagne text-chocolate rounded hover:bg-chocolate hover:text-ivory transition">
              Book Your Appointment
            </button>
          </Link>
          <Link href="/services" className="inline-block">
            <button className="px-6 py-3 bg-ivory text-chocolate border border-chocolate rounded hover:bg-chocolate hover:text-ivory transition">
              Explore Our Services
            </button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default HeroSection;
