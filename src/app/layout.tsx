import "./globals.css";
import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import WhatsAppButton from "../components/ui/WhatsAppButton";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://faiza-beauty-salon.vercel.app"),
  title: {
    default: "Faiza Beauty Salon | Luxury Bridal, Makeup, Hair & Skincare Studio",
    template: "%s | Faiza Beauty Salon",
  },
  description:
    "Experience the art of beauty, elegance, and confidence at Faiza Beauty Salon. Bespoke bridal makeup, party glam, hair styling, and skincare rituals. Demo website crafted by 100Solutionz.",
  openGraph: {
    title: "Faiza Beauty Salon | Your Beauty, Our Passion.",
    description:
      "Luxury bridal, makeup, hair, and skincare salon demo website developed by 100Solutionz.",
    type: "website",
    images: [
      {
        url: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Faiza Beauty Salon luxury interior",
      },
    ],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${playfair.variable} ${jakarta.variable} scroll-smooth`}
    >
      <body className="bg-ivory text-chocolate font-sans antialiased flex flex-col min-h-screen">
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
