export type Service = {
  id: string;
  name: string;
  description: string;
  price: string; // demo price
  image: string; // Unsplash URL
};

export const services: Service[] = [
  {
    id: 'bridal-makeup',
    name: 'Bridal Makeup',
    description: 'Elegant bridal makeup tailored to your special day.',
    price: '$350 (demo)',
    image: 'https://images.unsplash.com/photo-1586425936165-82eb5dbd81c2?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'party-makeup',
    name: 'Party Makeup',
    description: 'Glamorous party looks for any celebration.',
    price: '$150 (demo)',
    image: 'https://images.unsplash.com/photo-1581579185238-a8c8c189d4f9?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'engagement-makeup',
    name: 'Engagement Makeup',
    description: 'Romantic makeup for engagements.',
    price: '$180 (demo)',
    image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'hair-styling',
    name: 'Hair Styling',
    description: 'Professional styling for any occasion.',
    price: '$80 (demo)',
    image: 'https://images.unsplash.com/photo-1504198266285-c93b5a0dbb1d?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'hair-cutting',
    name: 'Hair Cutting',
    description: 'Sharp cuts to refresh your look.',
    price: '$60 (demo)',
    image: 'https://images.unsplash.com/photo-1500375592095-94c0e567ab20?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'hair-coloring',
    name: 'Hair Coloring',
    description: 'Vibrant colors and highlights.',
    price: '$120 (demo)',
    image: 'https://images.unsplash.com/photo-1589461619767-a1c71bd60c40?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'facial-skincare',
    name: 'Facial & Skincare',
    description: 'Rejuvenating facial treatments.',
    price: '$200 (demo)',
    image: 'https://images.unsplash.com/photo-1574680096145-d5139962436c?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'manicure-pedicure',
    name: 'Manicure & Pedicure',
    description: 'Pampering nail services.',
    price: '$90 (demo)',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a207?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'hair-treatments',
    name: 'Hair Treatments',
    description: 'Deep conditioning and repair.',
    price: '$70 (demo)',
    image: 'https://images.unsplash.com/photo-1552566626-52f9ea29b723?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'mehndi',
    name: 'Mehndi',
    description: 'Traditional henna designs for special events.',
    price: '$100 (demo)',
    image: 'https://images.unsplash.com/photo-1616628929824-84ae7dd3b44c?auto=format&fit=crop&w=800&q=80',
  },
];
