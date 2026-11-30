import type { Metadata } from "next";
import PageHeader from "../../components/ui/PageHeader";
import TeamGrid from "../../components/sections/TeamGrid";
import WhyChooseUs from "../../components/sections/WhyChooseUs";
import FinalCTA from "../../components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet the senior makeup artists, master hair stylists, and skincare aestheticians at Faiza Beauty Salon (Demo Profiles).",
};

export default function TeamPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Artisans"
        title="Our Beauty Team"
        subtitle="Passionate specialists dedicated to personalized consultations and refined execution (Illustrative Demo Profiles)."
      />
      <TeamGrid />
      <WhyChooseUs />
      <FinalCTA />
    </main>
  );
}
