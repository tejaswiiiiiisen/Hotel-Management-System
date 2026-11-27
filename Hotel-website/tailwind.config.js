/** @type {import('tailwindcss').Config} */
export default {
  // Dark styles are opt-in via a `.dark` class, never the OS setting. The site
  // never adds that class, so every `dark:` utility stays dormant and the whole
  // site renders in its light theme regardless of the visitor's OS dark mode.
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Brand gradient endpoints used by the admin dashboard.
        brand: { start: "#667eea", end: "#764ba2" },
        sidebar: "#1f2233",
        canvas: "#f4f5fa",
        // Public hotel website palette:
        navy: "#1f2233",
        steel: "#667eea",
        cream: "#f4f5fa",
        // Ultra-luxury palette
        violet: {
          DEFAULT: "#5B46B6",
          hover: "#4A379B",
          light: "#EDE9FE",
        },
        mist: "#F8F9FA",
      },
      backgroundImage: {
        brand: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Segoe UI"', "sans-serif"],
        jakarta: ['"Plus Jakarta Sans"', '"Segoe UI"', "sans-serif"],
        jost: ['"Plus Jakarta Sans"', '"Segoe UI"', "sans-serif"],
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        cormorant: ['"Cormorant Garamond"', "Georgia", "serif"],
        display: ['"Cormorant Garamond"', '"Italiana"', "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};
