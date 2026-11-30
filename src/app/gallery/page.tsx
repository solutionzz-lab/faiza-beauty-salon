import type { Metadata } from "next";
import PageHeader from "../../components/ui/PageHeader";
import GalleryMasonry from "../../components/sections/GalleryMasonry";
import FinalCTA from "../../components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse Faiza Beauty Salon transformations across Bridal, Makeup, Hair, Skincare, and Salon Interiors (Demo Portfolio).",
};

export default function GalleryPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Lookbook"
        title="Our Beauty Gallery"
        subtitle="Filter by category and click any portrait to inspect details in our interactive lightbox."
      />
      <GalleryMasonry />
      <FinalCTA />
    </main>
  );
}
