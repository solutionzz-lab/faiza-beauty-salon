"use client"

import Image from "next/image"

const BridalSection = () => (
  <section className="py-20 bg-ivory" id="bridal">
    <div className="max-w-5xl mx-auto text-center">
      <h2 className="text-3xl font-serif text-chocolate mb-4">Bridal Experience</h2>
      <p className="text-chocolate mb-4">(Demo content – showcase bridal makeup photography and packages.)</p>
      <Image
        src="https://images.unsplash.com/photo-1508490840865-489f2e5f2e26?auto=format&fit=crop&w=800&q=80"
        alt="Bridal makeup"
        width={800}
        height={500}
        className="rounded-lg mx-auto"
      />
    </div>
  </section>
)

export default BridalSection
