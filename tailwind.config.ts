import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        emerald: { DEFAULT: "var(--color-emerald)", dark: "var(--color-emerald-dark)" },
        forest: "var(--color-forest)",
        amber: { DEFAULT: "var(--color-amber)", dark: "var(--color-amber-dark)" },
        mint: "var(--color-mint)",
        charcoal: "var(--color-charcoal)",
      },
      fontFamily: { sans: ["var(--font-sans)", "system-ui", "sans-serif"] },
      borderRadius: { card: "1.25rem" },
      boxShadow: { card: "0 10px 30px rgba(5,46,43,.08)", lift: "0 18px 40px rgba(5,46,43,.14)" },
      keyframes: { "fade-up": { from: { opacity: "0", transform: "translateY(14px)" }, to: { opacity: "1", transform: "none" } } },
      animation: { "fade-up": "fade-up .6s ease both" },
    },
  },
  plugins: [],
};
export default config;
