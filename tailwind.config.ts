import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "var(--nb-canvas)",
        foreground: "var(--nb-fg)",
        muted: "var(--nb-fg-muted)",
        soft: "var(--nb-fg-soft)",
        subtle: "var(--nb-fg-subtle)",
        surface: "var(--nb-surface)",
        elevated: "var(--nb-elevated)",
        line: "var(--nb-line)",
        "line-strong": "var(--nb-line-strong)",
      },
      maxWidth: {
        shell: "1120px",
      },
    },
  },
  plugins: [],
} satisfies Config;