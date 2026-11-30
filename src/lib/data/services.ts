export type ServiceCategory = "Makeup" | "Hair" | "Skincare" | "Nails & Mehndi";

export type Service = {
  id: string;
  name: string;
  category: ServiceCategory;
  description: string;
  duration: string;
  price: string; // Illustrative demo price
  image: string;
  featured?: boolean;
};

export const services: Service[] = [
  {
    id: "bridal-makeup",
    name: "Bridal Makeup",
    category: "Makeup",
    description:
      "Bespoke, luminous bridal artistry with HD airbrush finish, luxury lash styling, and dupatta setting tailored to your ceremony.",
    duration: "3 – 4 Hours",
    price: "From $380 (Demo)",
    image:
      "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=900&q=80",
    featured: true,
  },
  {
    id: "party-makeup",
    name: "Party Makeup",
    category: "Makeup",
    description:
      "Soft-glam or statement evening makeup designed for weddings, galas, and milestone celebrations with long-wear radiance.",
    duration: "90 Mins",
    price: "From $140 (Demo)",
    image:
      "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=900&q=80",
    featured: true,
  },
  {
    id: "engagement-makeup",
    name: "Engagement Makeup",
    category: "Makeup",
    description:
      "Romantic, camera-ready glow with soft sculpted eyes, dewy skin prep, and signature floral hairpins.",
    duration: "2 Hours",
    price: "From $210 (Demo)",
    image:
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=900&q=80",
    featured: true,
  },
  {
    id: "hair-styling",
    name: "Hair Styling",
    category: "Hair",
    description:
      "Editorial blowouts, Hollywood waves, sleek chignons, and textured bridal updos crafted for effortless hold.",
    duration: "60 – 90 Mins",
    price: "From $85 (Demo)",
    image:
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=80",
    featured: true,
  },
  {
    id: "hair-cutting",
    name: "Hair Cutting",
    category: "Hair",
    description:
      "Precision consultation-led cuts, face-framing layers, and luxury wash & blow-dry tailored to your natural texture.",
    duration: "60 Mins",
    price: "From $65 (Demo)",
    image:
      "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=900&q=80",
    featured: false,
  },
  {
    id: "hair-coloring",
    name: "Hair Coloring",
    category: "Hair",
    description:
      "Dimensional balayage, rich espresso glosses, champagne highlights, and bond-protecting color formulations.",
    duration: "2.5 – 3.5 Hours",
    price: "From $150 (Demo)",
    image:
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=80",
    featured: true,
  },
  {
    id: "facial-skincare",
    name: "Facial & Skincare",
    category: "Skincare",
    description:
      "Hydra-glow facials, gentle enzyme resurfacing, and lymphatic sculpting massage for glass-skin luminosity.",
    duration: "75 Mins",
    price: "From $130 (Demo)",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80",
    featured: true,
  },
  {
    id: "manicure-pedicure",
    name: "Manicure & Pedicure",
    category: "Nails & Mehndi",
    description:
      "Spa exfoliation, cuticle care, warm paraffin hydration, and refined French or sheer neutral gel finishes.",
    duration: "75 Mins",
    price: "From $75 (Demo)",
    image:
      "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=80",
    featured: false,
  },
  {
    id: "hair-treatments",
    name: "Hair Treatments",
    category: "Hair",
    description:
      "Silk keratin smoothing, deep botanical hair spa rituals, and intense moisture restoration for glossy, resilient hair.",
    duration: "90 Mins",
    price: "From $110 (Demo)",
    image:
      "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=900&q=80",
    featured: false,
  },
  {
    id: "mehndi",
    name: "Mehndi",
    category: "Nails & Mehndi",
    description:
      "Intricate bridal and festive organic henna artistry blending traditional motifs with delicate contemporary patterns.",
    duration: "1 – 3 Hours",
    price: "From $95 (Demo)",
    image:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=80",
    featured: false,
  },
];
