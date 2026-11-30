export type Testimonial = {
  id: string;
  name: string;
  service: string;
  quote: string;
};

// Illustrative placeholder testimonials for demo presentation
export const testimonials: Testimonial[] = [
  {
    id: "rev1",
    name: "Hira S. (Demo Client)",
    service: "Signature Barat Bridal",
    quote:
      "From the calm bridal suite to the weightless airbrush finish, I felt completely myself—only elevated. My makeup stayed flawless past midnight.",
  },
  {
    id: "rev2",
    name: "Mariam A. (Demo Client)",
    service: "Hair Coloring & Styling",
    quote:
      "The dimensional balayage and silk blowout transformed my hair without any dryness. The attention to detail and hygiene is unmatched.",
  },
  {
    id: "rev3",
    name: "Nadia K. (Demo Client)",
    service: "Facial & Skincare",
    quote:
      "Every step of the hydra-glow facial felt unhurried and deeply restorative. My skin looked luminous for my sister's engagement.",
  },
  {
    id: "rev4",
    name: "Zoya R. (Demo Client)",
    service: "Party Makeup & Hair",
    quote:
      "They listened carefully to what I wanted and delivered effortless, modern soft-glam that photographed beautifully.",
  },
  {
    id: "rev5",
    name: "Amna T. (Demo Client)",
    service: "Engagement Makeup",
    quote:
      "Warm hospitality, luxury products, and artists who genuinely care about making you feel confident and radiant.",
  },
];
