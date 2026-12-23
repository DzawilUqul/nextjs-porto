import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "20px", md: "32px" },
      screens: { xl: "1240px" },
    },
    extend: {
      fontFamily: {
        sans: ["var(--font-text)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Arial Narrow", "sans-serif"],
      },
      colors: {
        ink: "#18181b",
        soft: "#52525b",
        faint: "#71717a",
        line: "#e4e4e7",
        wash: "#f7f6fb",
      },
      borderRadius: { swatch: "2px", control: "6px" },
      maxWidth: { prose: "66ch" },
      keyframes: {
        // The one page-load moment: rows are knitted from the bottom up.
        knit: {
          from: { clipPath: "inset(100% 0 0 0)" },
          to: { clipPath: "inset(0 0 0 0)" },
        },
      },
      animation: { knit: "knit 1.5s steps(34) both" },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
