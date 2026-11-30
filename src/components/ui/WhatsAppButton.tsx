"use client";

import { useEffect } from "react";

const WhatsAppButton = () => {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "1234567890";
  const message = encodeURIComponent(
    "Hello Faiza Beauty Salon! I would like to know more about your services and book an appointment."
  );
  const link = `https://wa.me/${number}?text=${message}`;

  // Ensure it only renders on client side
  useEffect(() => {}, []);

  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 bg-champagne text-chocolate rounded-full p-4 shadow-lg hover:bg-chocolate hover:text-ivory transition"
      aria-label="WhatsApp"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        fill="currentColor"
        viewBox="0 0 24 24"
      >
        <path d="M20.52 3.48A11.93 11.93 0 0012 0C5.37 0 .01 5.36 0 12c0 2.13.55 4.18 1.6 5.97L0 24l6.21-1.63A11.94 11.94 0 0012 24c6.63 0 12-5.36 12-12 0-3.2-1.25-6.22-3.48-8.52zM12 22c-1.99 0-3.93-.53-5.61-1.53l-.4-.24-3.69.97.99-3.6-.26-.41A9.94 9.94 0 012 12c0-5.52 4.48-10 10-10s10 4.48 10 10-4.48 10-10 10zm5.59-7.66c-.31-.16-1.84-.91-2.13-.99-.29-.08-.5-.12-.71.16-.21.27-.81.99-.99 1.2-.18.21-.36.24-.68.08-.31-.16-1.31-.5-2.5-1.59-.92-.82-1.54-1.84-1.73-2.15-.18-.31-.02-.48.14-.64.14-.14.31-.36.47-.54.15-.18.21-.31.31-.52.1-.21.05-.4-.02-.56-.08-.16-.71-1.71-.97-2.34-.26-.62-.52-.54-.71-.55h-.61c-.21 0-.55.08-.84.4-.29.31-1.12 1.09-1.12 2.65s1.15 3.07 1.31 3.28c.16.21 2.26 3.45 5.48 4.83.77.33 1.37.53 1.84.68.77.24 1.47.21 2.02.13.62-.09 1.84-.75 2.1-1.48.26-.73.26-1.35.18-1.48-.08-.13-.29-.21-.61-.36z" />
      </svg>
    </a>
  );
};

export default WhatsAppButton;
