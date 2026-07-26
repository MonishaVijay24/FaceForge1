import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./config/**/*.{ts,tsx}",
    "./hooks/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        canvas: "hsl(var(--color-canvas) / <alpha-value>)",
        velvet: "hsl(var(--color-velvet) / <alpha-value>)",
        paper: "hsl(var(--color-paper) / <alpha-value>)",
        ink: "hsl(var(--color-ink) / <alpha-value>)",
        muted: "hsl(var(--color-muted) / <alpha-value>)",
        gold: "hsl(var(--color-gold) / <alpha-value>)",
        champagne: "hsl(var(--color-champagne) / <alpha-value>)",
        emerald: "hsl(var(--color-emerald) / <alpha-value>)",
        blush: "hsl(var(--color-blush) / <alpha-value>)",
        border: "hsl(var(--color-border) / <alpha-value>)",
        input: "hsl(var(--color-input) / <alpha-value>)",
        ring: "hsl(var(--color-gold) / <alpha-value>)",
        background: "hsl(var(--color-canvas) / <alpha-value>)",
        foreground: "hsl(var(--color-paper) / <alpha-value>)"
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "sans-serif"],
        script: ["var(--font-script)", "serif"]
      },
      boxShadow: {
        foil: "0 0 0 1px hsl(var(--color-gold) / 0.34), 0 24px 90px hsl(0 0% 0% / 0.34)"
      },
      backgroundImage: {
        "paper-grain":
          "radial-gradient(circle at 30% 20%, hsl(var(--color-champagne) / 0.08), transparent 36%), radial-gradient(circle at 80% 0%, hsl(var(--color-gold) / 0.08), transparent 34%)"
      }
    }
  },
  plugins: []
};

export default config;
