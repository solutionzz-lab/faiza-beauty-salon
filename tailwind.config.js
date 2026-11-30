/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        blush: "#F4DCE0",
        "blush-deep": "#E3B8C0",
        champagne: "#C8A97E",
        "champagne-light": "#E5D5C5",
        ivory: "#FAF7F2",
        "ivory-dark": "#F1EBE3",
        chocolate: "#3B231E",
        "chocolate-light": "#5C3D36",
        nude: "#E8D9CE",
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
