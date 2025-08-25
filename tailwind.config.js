// tailwind.config.js
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "aw-gray": "#6B7280",       // custom gray
        "aw-primary": "#2563EB",    // blue
        "aw-secondary": "#9333EA",  // purple
        "aw-bg-light": "#F9FAFB",   // light bg
        "aw-bg-dark": "#111827",    // dark bg
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 4px 10px rgba(0,0,0,0.1)",
      },
    },
  },
  plugins: [],
};
