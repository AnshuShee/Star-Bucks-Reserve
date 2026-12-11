import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#080808",
        velvet: "#111111",
        elevated: "#161616",
        gold: {
          DEFAULT: "#D4AF37",
          champagne: "#C5A059",
          light: "#FCF6BA",
          deep: "#AA771C",
        },
        ivory: "#F5F2EB",
        warmgray: "#9E9A93",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gold-foil":
          "linear-gradient(135deg, #BF953F 0%, #FCF6BA 25%, #B38728 50%, #FBF5B7 75%, #AA771C 100%)",
        "gold-radial":
          "radial-gradient(circle, rgba(212, 175, 55, 0.22) 0%, rgba(212, 175, 55, 0.04) 45%, transparent 70%)",
      },
      boxShadow: {
        "gold-glow": "0 0 35px rgba(212, 175, 55, 0.25)",
        "gold-soft": "0 10px 40px -10px rgba(212, 175, 55, 0.18)",
      },
    },
  },
  plugins: [],
};

export default config;
