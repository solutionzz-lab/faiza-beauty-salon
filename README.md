# Faiza Beauty Salon – Luxury Website Demo

A premium, responsive beauty salon website demo developed by **100Solutionz** for **Faiza Beauty Salon**.

> **Demo Notice:** All prices, phone numbers, addresses, opening hours, team profiles, testimonials, and appointment slots in this repository are illustrative placeholder content created for client presentation.

## Features

- **8 Complete Pages:** Home (`/`), About Us (`/about`), Services (`/services`), Bridal Makeup (`/bridal`), Gallery (`/gallery`), Our Team (`/team`), Contact Us (`/contact`), and Book Appointment (`/book`).
- **Luxury Editorial Aesthetic:** Soft blush pink, champagne gold, warm ivory, and deep chocolate brown palette with `Playfair Display` serif headings and `Plus Jakarta Sans` body typography.
- **Interactive Appointment Booking:** Built with **React Hook Form** and **Zod** validation, pre-filled service selection via query parameters, demo time-slot picker, `localStorage` demo persistence, confirmation screen, and WhatsApp integration.
- **Filterable Masonry Gallery & Lightbox:** Category tabs (`All`, `Bridal`, `Makeup`, `Hair`, `Skincare`, `Salon`) with an accessible keyboard-navigable lightbox modal.
- **Configurable WhatsApp Concierge:** Floating WhatsApp button on every page driven by `NEXT_PUBLIC_WHATSAPP_NUMBER`.
- **SEO & Responsive Design:** Next.js Metadata API, Open Graph tags, custom SVG favicon, and mobile-first navigation.

## Technology Stack

- **Framework:** Next.js 13 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Forms & Validation:** React Hook Form + Zod

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables (optional):**
   Copy `.env.example` to `.env.local` and set your WhatsApp number:
   ```env
   NEXT_PUBLIC_WHATSAPP_NUMBER=15551234567
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Create a production build:**
   ```bash
   npm run build
   ```

## Folder Structure

```text
src/
├─ app/                  # Next.js App Router pages (/, /about, /services, /bridal, /gallery, /team, /contact, /book)
├─ components/
│  ├─ forms/             # Interactive BookingForm
│  ├─ layout/            # AnnouncementBar, Navbar, Footer
│  ├─ sections/          # Hero, About, ServicesGrid, Bridal, Gallery, Team, Testimonials, Offers, Instagram, FinalCTA
│  └─ ui/                # PageHeader, SectionHeading, Reveal, WhatsAppButton, Button
└─ lib/
   ├─ config.ts          # Centralized salon config (demo contact, hours, WhatsApp helper)
   ├─ data/              # Centralized demo data (services, bridal, gallery, team, testimonials, offers)
   └─ validators/        # Zod booking schema & demo time slots
```

---

Crafted with care by **100Solutionz**.
