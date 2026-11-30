"use client"

import Image from "next/image"
import { motion } from "framer-motion"

const AboutSection = () => (
  <section className="py-20 bg-ivory" id="about">
    <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-8 px-4">
      <div className="md:w-1/2">
        <h2 className="text-3xl font-serif text-chocolate mb-4">Where Beauty Meets Elegance</h2>
        <p className="text-chocolate mb-4">
          Faiza Beauty Salon offers personalized, luxurious beauty experiences. Our expert team crafts looks that empower confidence and celebrate individuality.
        </p>
        <p className="text-chocolate">(Demo content – replace with real copy.)</p>
      </div>
      <div className="md:w-1/2">
        <Image
          src="https://images.unsplash.com/photo-1503174971373-b1f69850bded?auto=format&fit=crop&w=800&q=80"
          alt="Salon interior"
          width={600}
          height={400}
          className="rounded-lg object-cover"
        />
      </div>
    </div>
  </section>
)

export default AboutSection
