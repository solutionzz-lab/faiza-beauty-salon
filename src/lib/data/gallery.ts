export type GalleryCategory = "All" | "Bridal" | "Makeup" | "Hair" | "Skincare" | "Salon";

export type GalleryItem = {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, "All">;
  caption: string;
  image: string;
  aspect?: "tall" | "wide" | "square";
};

export const galleryCategories: GalleryCategory[] = [
  "All",
  "Bridal",
  "Makeup",
  "Hair",
  "Skincare",
  "Salon",
];

export const galleryItems: GalleryItem[] = [
  {
    id: "g1",
    title: "Royal Champagne Bridal Look",
    category: "Bridal",
    caption: "Luminous airbrush finish with soft champagne shimmer and sculpted updo (Demo)",
    image:
      "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=900&q=80",
    aspect: "tall",
  },
  {
    id: "g2",
    title: "Velvet Evening Glam",
    category: "Makeup",
    caption: "Warm espresso smokey eye paired with a satin nude lip (Demo)",
    image:
      "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=900&q=80",
    aspect: "square",
  },
  {
    id: "g3",
    title: "Silk Waves & Dimensional Gloss",
    category: "Hair",
    caption: "Warm caramel balayage finished with signature Hollywood waves (Demo)",
    image:
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=80",
    aspect: "tall",
  },
  {
    id: "g4",
    title: "Glass-Skin Hydration Ritual",
    category: "Skincare",
    caption: "Botanical enzyme facial for calm, radiant pre-event skin (Demo)",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80",
    aspect: "square",
  },
  {
    id: "g5",
    title: "The Ivory Styling Sanctuary",
    category: "Salon",
    caption: "Warm ivory arches, brass mirrors, and serene private suites (Demo)",
    image:
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=80",
    aspect: "wide",
  },
  {
    id: "g6",
    title: "Nikkah Dewy Portrait",
    category: "Bridal",
    caption: "Soft blush tones and delicate pearl hair accessories (Demo)",
    image:
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=900&q=80",
    aspect: "square",
  },
  {
    id: "g7",
    title: "Precision Layer & Blowout",
    category: "Hair",
    caption: "Effortless movement and mirror-shine keratin finish (Demo)",
    image:
      "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=900&q=80",
    aspect: "tall",
  },
  {
    id: "g8",
    title: "Editorial Rose-Gold Palette",
    category: "Makeup",
    caption: "Custom-blended complexion and luminous champagne highlight (Demo)",
    image:
      "https://images.unsplash.com/photo-1526045478516-99145907023c?auto=format&fit=crop&w=900&q=80",
    aspect: "square",
  },
  {
    id: "g9",
    title: "Private Bridal Lounge",
    category: "Salon",
    caption: "Calm lighting and dedicated hospitality for brides and family (Demo)",
    image:
      "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=900&q=80",
    aspect: "wide",
  },
];
