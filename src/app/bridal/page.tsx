import type { Metadata } from "next";
import PageHeader from "../../components/ui/PageHeader";
import BridalSection from "../../components/sections/BridalSection";
import GalleryMasonry from "../../components/sections/GalleryMasonry";
import TestimonialsCarousel from "../../components/sections/TestimonialsCarousel";
import FinalCTA from "../../components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "Bridal Makeup",
  description:
    "Signature bridal makeup, engagement looks, and multi-event luxury bridal packages at Faiza Beauty Salon (Demo).",
};

export default function BridalPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Bridal Atelier"
        title="Bridal Makeup &amp; Packages"
        subtitle="Timeless, camera-ready bridal artistry designed in private luxury suites for your Nikkah, Mehndi, Barat, and Walima."
      />
      <BridalSection detailed />
      <GalleryMasonry initialCategory="Bridal" />
      <TestimonialsCarousel />
      <FinalCTA />
    </main>
  );
}
