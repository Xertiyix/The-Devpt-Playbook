import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // Raphael Mwito / Development Playbook brand system
        paper: "#f4efe3", // warm off-white background
        "paper-bright": "#faf7ee", // lighter surface (cards)
        ink: "#15191f", // deep charcoal text
        "ink-soft": "#2d333d", // secondary ink
        slate: "#4a5364", // muted blue-grey body / captions
        terracotta: "#b84a2d", // primary muted red accent
        "terracotta-soft": "#d87a5f", // lighter accent
        ochre: "#806530", // gold/brass detail (AA-safe on paper)
        line: "#ebe4d2", // soft grid / hairline borders
        field: "#c9bfa6", // visible resting border for form inputs
      },
      fontFamily: {
        serif: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-plex-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-plex-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        prose: "68ch",
        page: "1240px",
      },
      letterSpacing: {
        label: "0.18em",
      },
      boxShadow: {
        card: "0 1px 2px rgba(21,25,31,0.04)",
      },
    },
  },
  plugins: [],
};

export default config;
