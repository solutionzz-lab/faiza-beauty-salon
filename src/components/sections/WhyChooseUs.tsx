import {
  Award,
  HeartHandshake,
  Sparkles,
  ShieldCheck,
  Smile,
  Flower2,
} from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

const pillars = [
  {
    icon: Award,
    title: "Professional Beauty Experts",
    description:
      "Senior makeup artists, master colorists, and aestheticians trained in refined international techniques.",
  },
  {
    icon: HeartHandshake,
    title: "Personalized Beauty Services",
    description:
      "Every look and skincare ritual begins with a one-on-one consultation tailored to your skin tone, hair texture, and style.",
  },
  {
    icon: Sparkles,
    title: "Premium Products",
    description:
      "Curated luxury makeup, bond-protecting hair care, and gentle botanical skincare for long-lasting luminosity.",
  },
  {
    icon: ShieldCheck,
    title: "Hygienic Environment",
    description:
      "Hospital-grade brush sanitization, single-use applicators, and spotless private styling suites.",
  },
  {
    icon: Smile,
    title: "Customer Satisfaction",
    description:
      "Unhurried appointments with attentive care so you feel confident, heard, and radiant from start to finish.",
  },
  {
    icon: Flower2,
    title: "Relaxing Experience",
    description:
      "Soft lighting, calming aromatics, and warm hospitality designed to turn every visit into pure self-care.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-20 md:py-24 bg-blush/30 border-y border-champagne/25" id="why">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="The Faiza Standard"
          title="Why Discerning Clients Choose Us"
          subtitle="A sanctuary built on artistry, hygiene, and unhurried luxury."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delayMs={(idx % 3) * 80}>
                <div className="bg-ivory p-7 border border-champagne/30 h-full hover:border-champagne transition-colors">
                  <div className="w-11 h-11 rounded-full bg-blush/60 text-chocolate flex items-center justify-center mb-5">
                    <Icon size={20} />
                  </div>
                  <h3 className="text-xl font-serif text-chocolate mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-chocolate-light leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
