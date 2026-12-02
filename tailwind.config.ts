import type { Config } from "tailwindcss";

/*
  Tailwind just points at the theme variables — don't put hex codes here.
  Colors live in src/theme/theme.css, fonts in src/theme/fonts.ts.
*/
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        bg: "var(--color-bg)",
        surface: "var(--color-surface)",
        inset: "var(--color-inset)",
        line: "var(--color-line)",
        fg: "var(--color-text)",
        muted: "var(--color-text-muted)",
        tealight: "var(--color-light-teal)",
        primary: "var(--color-primary)",
        "primary-hover": "var(--color-primary-hover)",
        "on-primary": "var(--color-on-primary)",
        danger: "var(--color-danger)",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
