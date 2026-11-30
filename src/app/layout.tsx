"use client";

import './globals.css';
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Faiza Beauty Salon',
  description: 'Premium beauty salon website demo developed by 100Solutionz',
  openGraph: {
    title: 'Faiza Beauty Salon',
    description: 'Premium beauty salon website demo developed by 100Solutionz',
    images: [{ url: 'https://images.unsplash.com/photo-1519750168275-c9c4b0be1e4e' }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-ivory text-chocolate font-sans">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
