import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: { ink: "#050505", navy: "#0A192F", paper: "#FFFFFF", mute: "#858585", grid: "#252525", signal: "#0066FF", "signal-soft": "#4D94FF" },
      fontFamily: { sans: ["var(--font-inter)", "system-ui", "sans-serif"], mono: ["var(--font-mono)", "ui-monospace", "monospace"] },
      fontSize: { xs: ["0.8125rem", { lineHeight: "1.25rem" }], sm: ["0.9375rem", { lineHeight: "1.5rem" }] },
      letterSpacing: { wider2: "0.18em" },
    },
  },
  plugins: [],
};
export default config;
