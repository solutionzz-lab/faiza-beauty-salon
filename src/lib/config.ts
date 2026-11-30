export const salonConfig = {
  name: "Faiza Beauty Salon",
  tagline: "Luxury Bridal, Makeup, Hair & Skincare Studio",
  announcement:
    "Seasonal Bridal Showcase: Complimentary consultation on signature bridal packages (Demo Offer)",
  // Configurable via NEXT_PUBLIC_WHATSAPP_NUMBER in .env.local
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "15551234567",
  whatsappDefaultMessage:
    "Hello Faiza Beauty Salon! I would like to know more about your services and book an appointment.",
  contact: {
    phone: "+1 (555) 123-4567 (Demo)",
    email: "concierge@faizabeauty.demo",
    address: "Suite 204, 128 Rosemont Boulevard, Luxury District (Demo Address)",
    mapNote: "Illustrative demo location — replace with your salon's real Google Maps embed.",
  },
  openingHours: [
    { days: "Monday – Thursday", hours: "10:00 AM – 7:00 PM (Demo)" },
    { days: "Friday – Saturday", hours: "10:00 AM – 9:00 PM (Demo)" },
    { days: "Sunday", hours: "12:00 PM – 6:00 PM (Demo)" },
  ],
  socials: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    pinterest: "https://pinterest.com",
  },
  demoNotice:
    "Client presentation demo crafted by 100Solutionz. All prices, contact details, team profiles, and testimonials are illustrative placeholder content.",
};

export function buildWhatsAppUrl(customMessage?: string): string {
  const cleanNumber = salonConfig.whatsappNumber.replace(/[^\d]/g, "");
  const message = encodeURIComponent(
    customMessage || salonConfig.whatsappDefaultMessage
  );
  return `https://wa.me/${cleanNumber}?text=${message}`;
}
