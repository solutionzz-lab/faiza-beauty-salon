import Image from "next/image";
import { teamMembers } from "../../lib/data/team";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

const TeamGrid = () => {
  return (
    <section className="py-20 md:py-24 bg-ivory" id="team">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Creative Collective"
          title="Meet Our Senior Artists"
          subtitle="Illustrative demo profiles representing the caliber of specialists at Faiza Beauty Salon."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, idx) => (
            <Reveal key={member.id} delayMs={idx * 80}>
              <article className="bg-ivory-dark/50 border border-champagne/30 overflow-hidden h-full flex flex-col">
                <div className="relative aspect-[3/4] w-full overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-champagne font-medium">
                    {member.role}
                  </p>
                  <h3 className="text-xl font-serif text-chocolate mt-1">
                    {member.name}
                  </h3>
                  <p className="text-xs text-chocolate-light italic mt-1 mb-3">
                    {member.specialty}
                  </p>
                  <p className="text-sm text-chocolate-light leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamGrid;
