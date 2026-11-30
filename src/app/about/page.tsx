import type { Metadata } from "next";
import PageHeader from "../../components/ui/PageHeader";
import AboutSection from "../../components/sections/AboutSection";
import WhyChooseUs from "../../components/sections/WhyChooseUs";
import TeamGrid from "../../components/sections/TeamGrid";
import FinalCTA from "../../components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover the story, philosophy, and senior beauty artists behind Faiza Beauty Salon (Demo Website).",
};

export default function AboutPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Our Heritage"
        title="About Faiza Beauty Salon"
        subtitle="A serene sanctuary dedicated to bespoke bridal artistry, restorative skincare, and modern hair design."
      />
      <AboutSection expanded />
      <WhyChooseUs />
      <TeamGrid />
      <FinalCTA />
    </main>
  );
}
