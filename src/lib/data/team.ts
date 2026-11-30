export type TeamMember = {
  id: string;
  name: string;
  role: string;
  specialty: string;
  bio: string;
  image: string;
};

export const teamMembers: TeamMember[] = [
  {
    id: "t1",
    name: "Faiza Khan (Demo)",
    role: "Founder & Creative Director",
    specialty: "Signature Bridal Artistry",
    bio: "Over 12 years of editorial and luxury bridal artistry, known for timeless, skin-first transformations.",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "t2",
    name: "Ayesha Malik (Demo)",
    role: "Lead Bridal & Glam Artist",
    specialty: "HD Airbrush & Evening Glam",
    bio: "Specializes in soft-sculpted eyes, luminous complexions, and camera-ready engagement & reception looks.",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "t3",
    name: "Zara Siddiqui (Demo)",
    role: "Master Hair Stylist & Colorist",
    specialty: "Balayage, Updos & Keratin",
    bio: "Trained in modern dimensional coloring, precision cutting, and intricate bridal hair architecture.",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "t4",
    name: "Sana Tariq (Demo)",
    role: "Senior Aesthetician",
    specialty: "Bridal Facials & Skin Prep",
    bio: "Crafts calm, results-driven facial rituals that restore hydration and natural radiance before big events.",
    image:
      "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=800&q=80",
  },
];
