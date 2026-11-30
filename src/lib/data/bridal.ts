export type BridalPackage = {
  id: string;
  name: string;
  subtitle: string;
  price: string; // Illustrative demo price
  duration: string;
  popular?: boolean;
  includes: string[];
};

export const bridalPackages: BridalPackage[] = [
  {
    id: "nikkah-engagement",
    name: "Nikkah & Engagement Radiance",
    subtitle: "Soft, ethereal daytime or twilight bridal look",
    price: "$260 (Demo)",
    duration: "2.5 Hours",
    includes: [
      "Pre-makeup hydrating skin & lip prep",
      "Soft-glam HD editorial makeup",
      "Bespoke hairstyle with fresh floral placement",
      "Premium faux mink lashes & touch-up kit",
    ],
  },
  {
    id: "signature-barat",
    name: "Signature Barat Bridal",
    subtitle: "Our flagship luxury bridal transformation",
    price: "$420 (Demo)",
    duration: "4 Hours",
    popular: true,
    includes: [
      "Private bridal trial & color consultation",
      "Airbrush HD bridal makeup & luxury lashes",
      "Sculpted bridal updo & jewelry/dupatta pinning",
      "Pre-bridal brightening mini-facial (1 week prior)",
      "Bridal touch-up pouch for the ceremony",
    ],
  },
  {
    id: "royal-trio",
    name: "Royal 3-Event Bridal Suite",
    subtitle: "Complete care across Mehndi, Barat & Walima",
    price: "$980 (Demo)",
    duration: "3 Event Sessions",
    includes: [
      "3 bespoke hair & makeup looks (Mehndi, Barat, Walima)",
      "Signature organic bridal mehndi session",
      "Deluxe spa manicure, pedicure & hair gloss ritual",
      "Dedicated senior bridal artist & assistant",
    ],
  },
];
