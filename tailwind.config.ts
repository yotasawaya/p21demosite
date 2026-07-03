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
        // Base
        "pharma-cream": "#FAFAF8",
        "pharma-ink": "#1A1A1A",
        "pharma-ink-soft": "#4A4A4A",
        "pharma-line": "#E8E4DF",
        // DAILY CARE — soft rose
        "pharma-pink": "#E8C4C4",
        "pharma-pink-accent": "#D4A5A5",
        "pharma-salmon": "#E8A89C",
        // PREMIUM CARE
        "pharma-burgundy": "#8B2635",
        "pharma-navy": "#1E2D4A",
        // Gold
        "pharma-gold": "#C9A84C",
      },
      fontFamily: {
        // Display (EN)
        cormorant: ['"Cormorant Garamond"', "serif"],
        // Body / label (EN)
        jost: ['"Jost"', "sans-serif"],
        // Headings (JP)
        "serif-jp": ['"Noto Serif JP"', "serif"],
        // Body (JP)
        "sans-jp": ['"Noto Sans JP"', "sans-serif"],
      },
      letterSpacing: {
        brand: "0.2em",
        widest2: "0.32em",
      },
      maxWidth: {
        content: "1240px",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s ease-out both",
        "accordion-down": "accordion-down 0.25s ease-out",
        "accordion-up": "accordion-up 0.25s ease-out",
      },
    },
  },
  plugins: [],
};

export default config;
