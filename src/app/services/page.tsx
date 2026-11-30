import type { Metadata } from "next";
import PageHeader from "../../components/ui/PageHeader";
import ServicesGrid from "../../components/sections/ServicesGrid";
import OffersSection from "../../components/sections/OffersSection";
import FinalCTA from "../../components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Bridal Makeup, Party Makeup, Hair Styling, Hair Coloring, Facials, Manicure & Pedicure, and Mehndi at Faiza Beauty Salon (Demo Pricing).",
};

export default function ServicesPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Bespoke Treatments"
        title="Our Services Menu"
        subtitle="From luxury bridal transformations to restorative hair and skin rituals. All prices shown are illustrative demo rates."
      />
      <ServicesGrid showAll />
      <OffersSection />
      <FinalCTA />
    </main>
  );
}
