import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        gold: { DEFAULT: "#D4AF37", light: "#F1D98A", deep: "#9C7A1F" },
        champagne: "#F7E7CE",
        soft: "#FAF6EE",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        gold: "0 0 50px -8px rgba(212,175,55,0.35)",
        goldsm: "0 0 24px -4px rgba(212,175,55,0.45)",
      },
    },
  },
  plugins: [],
};
export default config;
