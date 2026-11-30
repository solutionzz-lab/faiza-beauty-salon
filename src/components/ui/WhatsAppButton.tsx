"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "../../lib/config";

const WhatsAppButton = () => {
  const link = buildWhatsAppUrl();

  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Faiza Beauty Salon on WhatsApp"
      title="Chat on WhatsApp (Demo)"
      className="fixed bottom-6 right-6 z-40 group flex items-center gap-2.5 bg-chocolate text-ivory border border-champagne/50 rounded-full px-4 py-3 shadow-xl hover:bg-champagne hover:text-chocolate transition-all duration-300"
    >
      <MessageCircle size={20} className="shrink-0" />
      <span className="text-xs font-medium tracking-wide hidden sm:inline">
        WhatsApp Us
      </span>
    </a>
  );
};

export default WhatsAppButton;
