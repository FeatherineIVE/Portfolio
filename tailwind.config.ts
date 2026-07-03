import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#F3EEE2",
        "paper-dim": "#C9C2AF",
        ink: "#12140F",
        "ink-2": "#0B0D08",
        sage: "#AEC1AC",
        moss: "#5C6E52",
        zest: "#D7E26A",
        clay: "#B98A5C",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
        mono: ["var(--font-mono)"],
      },
      borderRadius: {
        DEFAULT: "4px",
      },
    },
  },
  plugins: [],
};

export default config;
