import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

/** Design tokens from the Figma "Portfolio Brand" collection. */
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: { 950: "#06180f", 900: "#0c1a14", 850: "#06120d" },
        forest: { 700: "#063b26", 800: "#113b29" },
        accent: { DEFAULT: "#34d27b", 400: "#34d27b", 500: "#1fc16b", 600: "#1a9d56" },
        mint: { 50: "#dff7e8", 100: "#e5f1e9", 200: "#b5f5ce" },
        line: { DEFAULT: "#d9e3dc", dark: "rgba(255,255,255,0.14)" },
        glass: "rgba(255,255,255,0.06)",
        heading: "#0e1a13",
        body: "#4f5a54",
        muted: "#7a8a80",
        ondark: { DEFAULT: "#f1f7f3", muted: "#b6cbbd" },
        paper: "#f6f8f5",
      },
      fontFamily: {
        sans: ["'Plus Jakarta Sans Variable'", "system-ui", "sans-serif"],
        display: ["Anton", "Impact", "'Arial Narrow'", "sans-serif"],
      },
      maxWidth: { site: "1440px" },
      keyframes: {
        marquee: { to: { transform: "translateX(-50%)" } },
        "marquee-r": { from: { transform: "translateX(-50%)" }, to: { transform: "translateX(0)" } },
        "spin-slow": { to: { transform: "rotate(360deg)" } },
        pulse: { "0%,100%": { boxShadow: "0 0 0 0 rgba(52,210,123,.6)" }, "70%": { boxShadow: "0 0 0 8px rgba(52,210,123,0)" } },
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-10px)" } },
        shimmer: { to: { backgroundPosition: "-200% 0" } },
        "accordion-down": { from: { height: "0" }, to: { height: "var(--radix-accordion-content-height)" } },
        "accordion-up": { from: { height: "var(--radix-accordion-content-height)" }, to: { height: "0" } },
      },
      animation: {
        marquee: "marquee var(--dur,40s) linear infinite",
        "marquee-r": "marquee-r var(--dur,40s) linear infinite",
        "spin-slow": "spin-slow 60s linear infinite",
        "spin-slower": "spin-slow 90s linear infinite reverse",
        pulse: "pulse 2s infinite",
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 1.6s linear infinite",
        "accordion-down": "accordion-down .45s cubic-bezier(.16,1,.3,1)",
        "accordion-up": "accordion-up .35s cubic-bezier(.16,1,.3,1)",
      },
    },
  },
  plugins: [animate],
};
export default config;
