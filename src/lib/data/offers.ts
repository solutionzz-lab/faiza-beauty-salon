export type SpecialOffer = {
  id: string;
  badge: string;
  title: string;
  description: string;
  originalPrice: string;
  offerPrice: string;
  serviceId: string;
};

export const specialOffers: SpecialOffer[] = [
  {
    id: "offer-bridal-glow",
    badge: "Bridal Season (Demo)",
    title: "Pre-Bridal Glow & Hair Ritual",
    description:
      "Includes our signature Hydra-Glow Facial, Botanical Hair Spa, and Spa Manicure & Pedicure to prep you before the big day.",
    originalPrice: "$315 (Demo)",
    offerPrice: "$249 (Demo)",
    serviceId: "facial-skincare",
  },
  {
    id: "offer-party-duo",
    badge: "Event Ready (Demo)",
    title: "Soft-Glam Makeup + Blowout",
    description:
      "Pair our signature Party Makeup with a voluminous Hollywood Wave blowout for weddings, dinners, and festive evenings.",
    originalPrice: "$225 (Demo)",
    offerPrice: "$185 (Demo)",
    serviceId: "party-makeup",
  },
  {
    id: "offer-hair-revival",
    badge: "Limited Demo Offer",
    title: "Balayage & Silk Keratin Gloss",
    description:
      "Refresh your color with dimensional highlights and seal in mirror shine with a bond-protecting keratin gloss treatment.",
    originalPrice: "$260 (Demo)",
    offerPrice: "$215 (Demo)",
    serviceId: "hair-coloring",
  },
];
