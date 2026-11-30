import HeroSection from "../components/sections/HeroSection";
import AboutSection from "../components/sections/AboutSection";
import ServicesGrid from "../components/sections/ServicesGrid";
import BridalSection from "../components/sections/BridalSection";
import GalleryMasonry from "../components/sections/GalleryMasonry";
import WhyChooseUs from "../components/sections/WhyChooseUs";
import TestimonialsCarousel from "../components/sections/TestimonialsCarousel";
import OffersSection from "../components/sections/OffersSection";
import InstagramFeed from "../components/sections/InstagramFeed";
import FinalCTA from "../components/sections/FinalCTA";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <ServicesGrid showAll={false} />
      <BridalSection />
      <GalleryMasonry limit={6} />
      <WhyChooseUs />
      <TestimonialsCarousel />
      <OffersSection />
      <InstagramFeed />
      <FinalCTA />
    </main>
  );
}
